# A disposable runner may already contain Microsoft's shared runtime.
# This fixture is never invoked by setup itself or on self-hosted PCs.
$ErrorActionPreference = 'Stop'
if ($env:RUNNER_ENVIRONMENT -ne 'github-hosted' -or $env:RUNNER_OS -ne 'Windows' -or $env:CI -ne 'true' -or $env:EKUMI_DISPOSABLE -ne 'yes' -or $env:GITHUB_REPOSITORY -ne 'danielcodemoz/ekumi') {throw 'Requires an isolated GitHub-hosted runner'}
$runtimePath = Join-Path ([Environment]::GetFolderPath('ProgramFilesX86')) 'Microsoft\EdgeWebView\Application'
function Test-RuntimePresent {
  $locations = @('HKCU:\Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'HKLM:\Software\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}')
  foreach ($key in $locations) {
    $pv = (Get-ItemProperty -LiteralPath $key -ErrorAction SilentlyContinue).pv
    if ($pv -and $pv -ne '0.0.0.0') {return $true}
  }
  return $false
}
if (Test-RuntimePresent) {
  $runtimeSetup = Get-ChildItem "$runtimePath\*\Installer\setup.exe" -ErrorAction Stop | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  $cert = Get-AuthenticodeSignature -FilePath $runtimeSetup.FullName
  if ($cert.Status -ne 'Valid' -or $cert.SignerCertificate.Subject -notmatch 'CN=Microsoft Corporation,') {throw 'Expected Microsoft runtime installer'}
  $proc = Start-Process -FilePath $runtimeSetup.FullName -ArgumentList '--uninstall','--msedgewebview','--system-level','--force-uninstall' -Wait -WindowStyle Hidden -PassThru
  Write-Output "Disposable runtime fixture exit $($proc.ExitCode)"
}
if ((Test-RuntimePresent) -or (Test-Path "$runtimePath\*\msedgewebview2.exe") -or (Test-Path "$env:LOCALAPPDATA\Microsoft\EdgeWebView\Application\*\msedgewebview2.exe")) {throw 'WebView2 still installed. Clean startup not verified.'}
Write-Output 'PASS no WebView2 registered, no runtime binary'
$env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = '--mute-audio --disable-background-networking'
$exe=Join-Path $env:LOCALAPPDATA 'Programs\EKUMI\EKUMI.exe'
$declined=Start-Process -FilePath 'out\EKUMI-Setup.exe' -ArgumentList '/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /LANG=pt' -WindowStyle Hidden -PassThru -Wait
if ($declined.ExitCode -eq 0 -or (Test-Path $exe) -or (Test-RuntimePresent)) {throw 'Silent installer must not add a prerequisite without consent'}
Write-Output 'PASS no changes without consent'

# The temporary wizard window alone is targeted. First decline, then accept.
function Reply-WebViewPrompt([int]$answer){
  for($i=0;$i -lt 100;$i++){
    $popup=[EkumiWindow]::GetLastActivePopup($h)
    if($popup -ne $h -and $popup -ne [IntPtr]::Zero){
      $prompt=[EkumiWindow]::Controls($popup)
      $button=[EkumiWindow]::GetDlgItem($popup,$answer)
      if(($prompt.Keys -match 'WebView2') -and $button -ne [IntPtr]::Zero){
        [void][EkumiWindow]::PostMessage($button,245,0,0)
        return
      }
    }
    Start-Sleep -Milliseconds 150
  }
  throw 'Expected WebView2 prerequisite question'
}
$p=Start-Process -FilePath 'out\EKUMI-Setup.exe' -ArgumentList '/LANG=en /NORESTART /SP- /LOG=setup-ui.log' -PassThru -WindowStyle Normal
$h=Find-Wizard
$action=Find-Action $h 'Install'
Press-Control $action
Reply-WebViewPrompt 7
Start-Sleep -Milliseconds 700
if((Test-Path $exe) -or (Test-RuntimePresent)) {throw 'Declining did not cancel installation'}
$action=Find-Action $h 'Install'
Write-Output 'PASS webview declined, setup still available'
Press-Control $action
Reply-WebViewPrompt 6
for($n=0;$n -lt 120 -and !(Test-RuntimePresent);$n++){Start-Sleep -Seconds 1}
if (!(Test-RuntimePresent)) {throw 'WebView2 was not detected after setup'}
$done=Find-Action $h 'Finish'
Press-Control ([EkumiWindow]::Controls($h)['TNewCheckBox:'])
Start-Sleep -Milliseconds 250
Press-Control $done
if(!$p.WaitForExit(20000) -or $p.ExitCode -ne 0 -or !(Test-Path $exe)){throw 'Missing installed game'}
$un=Start-Process -FilePath "$folder\unins000.exe" -ArgumentList '/VERYSILENT /NORESTART /SUPPRESSMSGBOXES' -WindowStyle Hidden -Wait -PassThru
if ($un.ExitCode -ne 0 -or (Test-Path $exe)) {throw 'Cleanup failed'}
Write-Output 'PASS WebView2 bootstrapped with consent and game installed'
