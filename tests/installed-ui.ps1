param([ValidateSet('create','resume','reopen')][string]$Stage)
$ErrorActionPreference='Stop'
if ($env:RUNNER_ENVIRONMENT -ne 'github-hosted' -or $env:RUNNER_OS -ne 'Windows') {throw 'Requires disposable Windows VM'}
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Windows.Forms
$env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS='--mute-audio --disable-background-networking --enable-unsafe-swiftshader --use-angle=swiftshader --force-renderer-accessibility'
$env:WEBVIEW2_USER_DATA_FOLDER=Join-Path $env:RUNNER_TEMP ('ekumi-web-'+$Stage)
$folder=Join-Path $env:LOCALAPPDATA 'Programs\EKUMI'
$game=Start-Process -FilePath (Join-Path $folder 'EKUMI.exe') -WorkingDirectory $folder -PassThru -WindowStyle Hidden
try {
  for ($n=0;$n -lt 100;$n++){
    $game.Refresh()
    if ($game.HasExited) {throw 'Game stopped'}
    if ($game.MainWindowHandle -ne [IntPtr]::Zero) {break}
    Start-Sleep -Milliseconds 300
  }
  $shell=New-Object -ComObject WScript.Shell
  $null=$shell.AppActivate($game.Id)
  $root=[Windows.Automation.AutomationElement]::FromHandle($game.MainWindowHandle)
  $button=[Windows.Automation.PropertyCondition]::new([Windows.Automation.AutomationElement]::ControlTypeProperty,[Windows.Automation.ControlType]::Button)
  function Invoke-GameButton([string]$Label,[switch]$CheckOnly) {
    $deadline=[DateTime]::UtcNow.AddSeconds(30)
    do {
      $controls=$root.FindAll([Windows.Automation.TreeScope]::Descendants,$button)
      foreach ($control in $controls) {
        if ($control.Current.Name -match $Label) {
          if (!$CheckOnly) {
            $control.SetFocus()
            Start-Sleep -Milliseconds 450
            $focused=[Windows.Automation.AutomationElement]::FocusedElement
            if ($focused.Current.Name -match $Label) {
              [System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
            } else {
              $control.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
            }
            Start-Sleep -Milliseconds 1600
          }
          Write-Output "PASS game button $Label"
          return
        }
      }
      Start-Sleep -Milliseconds 350
    } while ([DateTime]::UtcNow -lt $deadline)
    Write-Output ('Game controls '+(($controls | ForEach-Object {$_.Current.Name} | Select-Object -First 40) -join ', '))
    throw "Missing $Label"
  }
  if ($Stage -eq 'create') {
    Invoke-GameButton 'Novo jogo|New game'
    Invoke-GameButton 'Rapariga|Female'
    Invoke-GameButton 'Come.ar a aventura|Start adventure'
    Invoke-GameButton 'Investigar|Investigate'
  } else {
    Invoke-GameButton 'Continuar|Continue'
  }
  if ($Stage -eq 'resume') {
    Invoke-GameButton 'V *1P'
    Invoke-GameButton 'V *3P' -CheckOnly
  } elseif ($Stage -eq 'reopen') {
    Invoke-GameButton 'V *3P' -CheckOnly
  }
  Invoke-GameButton '^Pausa$|^Pause  Invoke-GameButton 'Guardar e ir ao menu|Save and quit to menu'
  Invoke-GameButton 'Continuar|Continue' -CheckOnly
  Start-Sleep -Seconds 1
} finally {
  if (!$game.HasExited) {
    $null=$game.CloseMainWindow()
    if (!$game.WaitForExit(5000)) {$game.Kill(); $game.WaitForExit()}
  }
}

  Invoke-GameButton 'Guardar e ir ao menu|Save and quit to menu'
  Invoke-GameButton 'Continuar|Continue' -CheckOnly
  Start-Sleep -Seconds 1
} finally {
  if (!$game.HasExited) {
    $null=$game.CloseMainWindow()
    if (!$game.WaitForExit(5000)) {$game.Kill(); $game.WaitForExit()}
  }
}
