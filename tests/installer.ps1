# Only run on a clean, disposable Windows runner.
$ErrorActionPreference = 'Stop'
if ($env:RUNNER_ENVIRONMENT -ne 'github-hosted' -or $env:RUNNER_OS -ne 'Windows') {throw 'Hosted Windows runner required'}
$env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = '--mute-audio --disable-background-networking --enable-unsafe-swiftshader --use-angle=swiftshader'
$folder = Join-Path $env:LOCALAPPDATA 'Programs\EKUMI'
$exe = Join-Path $folder EKUMI.exe
$desktop = Join-Path ([Environment]::GetFolderPath('DesktopDirectory')) 'EKUMI.lnk'
$start = Join-Path ([Environment]::GetFolderPath('Programs')) 'EKUMI.lnk'
if (Test-Path $exe) {throw 'Expected no previous installation'}
Add-Type -AssemblyName System.Drawing
Add-Type @'
using System;
using System.Text;
using System.Runtime.InteropServices;
using System.Collections.Generic;
public class EkumiWindow {
  [DllImport("user32.dll")] public static extern IntPtr GetLastActivePopup(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetDlgItem(IntPtr h,int id);
  public delegate bool Visit(IntPtr hwnd, IntPtr param);
  [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr h, Visit visitor, IntPtr p);
  [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr h, out Rect r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint opt);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowEnabled(IntPtr h);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h,StringBuilder text,int length);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h,StringBuilder text,int length);
  [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr h,int m,IntPtr a,IntPtr b);
  public struct Rect {public int left,top,right,bottom;}
  public static Dictionary<string,IntPtr> Controls(IntPtr h) {
    var result=new Dictionary<string,IntPtr>();
    EnumChildWindows(h,(child,data)=>{
      if(IsWindowVisible(child)&&IsWindowEnabled(child)){
        var text=new StringBuilder(200);
        var cls=new StringBuilder(75);
        GetWindowText(child,text,200);GetClassName(child,cls,75);
        result[cls.ToString()+":"+text.ToString().Replace("&","")]=child;
      }
      return true;
    },IntPtr.Zero);
    return result;
  }
}
'@
function Find-Wizard {
  for($j=0;$j -lt 120;$j++){
    $wizard = Get-Process -Name 'EKUMI-Setup.tmp' -ErrorAction SilentlyContinue | Where-Object {$_.MainWindowTitle -eq 'EKUMI 1.0 RC3   /   DanielPro'} | Select-Object -First 1
    $h = $wizard.MainWindowHandle
    if($h -and [EkumiWindow]::IsWindowVisible($h)){
      $title=[Text.StringBuilder]::new(160)
      [void][EkumiWindow]::GetWindowText($h,$title,160)
      if ($title.ToString() -like '*EKUMI*') {return $h}
    }
    if ($p.HasExited) {break}
    Start-Sleep -Milliseconds 250
  }
  if(Test-Path 'setup-ui.log') {Get-Content -Tail 9 'setup-ui.log' | Where-Object {$_ -match 'error|exception|wizard|installation|EKUMI|terminat'} | ForEach-Object {Write-Host "DIAG $_"}}
  Get-Process -Name 'EKUMI-Setup*' -ErrorAction SilentlyContinue | ForEach-Object {Write-Host "DIAG process $($_.ProcessName) title $($_.MainWindowTitle)"}
  throw "Wizard did not open. Handle $h exit $($p.ExitCode)"
}
function Save-WindowPreview($h,$name) {
  $r=New-Object 'EkumiWindow+Rect'
  [void][EkumiWindow]::GetClientRect($h,[ref]$r)
  $bmp=[Drawing.Bitmap]::new($r.right,$r.bottom)
  $g=[Drawing.Graphics]::FromImage($bmp)
  $dc=$g.GetHdc()
  try{ $ok=[EkumiWindow]::PrintWindow($h,$dc,1) } finally { $g.ReleaseHdc($dc); $g.Dispose() }
  if(!$ok){throw 'Could not capture wizard'}
  $file=Join-Path $pwd "$name.jpg"
  $bmp.Save($file,[Drawing.Imaging.ImageFormat]::Jpeg)
  $bmp.Dispose()
  if($env:SHOW_WIZARD -eq '1'){
    $image=[Convert]::ToBase64String([IO.File]::ReadAllBytes($file))
    for($i=0;$i -lt $image.Length;$i+=3000){
      Write-Output ("WIZARD-$name " + $image.Substring($i,[Math]::Min(3000,$image.Length-$i)))
    }
  }
}
function Find-Action($h,$caption) {
  for($i=0;$i -lt 100;$i++){
    $items=[EkumiWindow]::Controls($h)
    foreach($key in $items.Keys){if($key -eq "TPanel:$caption"){return $items[$key]}}
    Start-Sleep -Milliseconds 250
  }
  Write-Output ("VIEWS " + (($items.Keys | Where-Object {$_ -match 'TPanel|TNewButton'}) -join ', ')) | Out-Host
  throw "Missing action $caption"
}
function Press-Control($handle){
  if(!$handle){throw 'Control missing'}
  [void][EkumiWindow]::PostMessage($handle,513,1,655370)
  [void][EkumiWindow]::PostMessage($handle,514,0,655370)
}
foreach($lang in @('pt','en')){
  $pt=$lang -eq 'pt'
  $p=Start-Process -FilePath 'out\EKUMI-Setup.exe' -ArgumentList "/LANG=$lang /NORESTART /SP- /LOG=setup-ui.log" -PassThru -WindowStyle Normal
  $h=Find-Wizard
  Start-Sleep -Milliseconds 750
  Save-WindowPreview $h "$lang-start"
  $action=Find-Action $h $(if($pt){'Instalar'}else{'Install'})
  if(!$pt){Press-Control ([EkumiWindow]::Controls($h)['TNewCheckBox:']);Start-Sleep -Milliseconds 250}
  Press-Control $action
  $done=Find-Action $h $(if($pt){'Concluir'}else{'Finish'})
  Start-Sleep -Milliseconds 350
  if($pt){Save-WindowPreview $h 'pt-finish'}
  Press-Control ([EkumiWindow]::Controls($h)['TNewCheckBox:'])
  Start-Sleep -Milliseconds 350
  Press-Control $done
  if(!$p.WaitForExit(20000) -or $p.ExitCode -ne 0){throw 'Finish failed'}
  if(!(Test-Path $start) -or (Test-Path $desktop) -ne $pt){throw 'Shortcut selection failed'}
  if((Get-FileHash $exe).Hash -ne (Get-FileHash package/EKUMI.exe).Hash){throw 'Binary mismatch'}
  if(Get-Process -Name EKUMI -ErrorAction SilentlyContinue){throw 'Unchecked launch ignored'}
  $un=Start-Process -FilePath "$folder\unins000.exe" -ArgumentList '/VERYSILENT /NORESTART /SUPPRESSMSGBOXES' -WindowStyle Hidden -Wait -PassThru
  if ($un.ExitCode -ne 0 -or (Test-Path $exe) -or (Test-Path $start) -or (Test-Path $desktop)) {throw 'Uninstall failed'}
  Write-Output "PASS wizard $lang install, shortcuts, finish and uninstall"
}
