[Setup]
AppId=dev.danielpro.ekumi
AppName=EKUMI
AppVersion=1.0 RC2
AppVerName=EKUMI 1.0 RC2
AppPublisher=DanielPro
AppPublisherURL=https://ekumi.danielpro.dev/
AppSupportURL=https://ekumi.danielpro.dev/
VersionInfoVersion=1.0.0.2
DefaultDirName={localappdata}\Programs\EKUMI
DisableDirPage=yes
DisableProgramGroupPage=yes
DisableReadyPage=no
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
OutputDir=..\out
OutputBaseFilename=EKUMI-Setup
SetupIconFile=icons\icon.ico
UninstallDisplayIcon={app}\EKUMI.exe
WizardStyle=modern
Compression=lzma2/normal
SolidCompression=yes
CloseApplications=yes
RestartApplications=no
AllowNoIcons=no
ShowLanguageDialog=yes

[Languages]
Name: "pt"; MessagesFile: "compiler:Languages\Portuguese.isl"
Name: "en"; MessagesFile: "compiler:Default.isl"

[CustomMessages]
pt.Launch=Abrir o EKUMI
en.Launch=Launch EKUMI
pt.Runtime=O jogo precisa do Microsoft Edge WebView2. Queres instalá-lo agora? É necessária uma ligação à Internet.
en.Runtime=EKUMI needs Microsoft Edge WebView2. Install it now? An internet connection is required.
pt.Missing=O WebView2 não foi instalado. Instala o Microsoft Edge WebView2 Runtime e volta a executar o instalador do EKUMI.
en.Missing=WebView2 was not installed. Install Microsoft Edge WebView2 Runtime and run EKUMI Setup again.
pt.Portable=Esta pasta contém a edição portátil. A instalação foi interrompida para proteger as tuas partidas.
en.Portable=This folder contains the portable edition. Setup stopped to protect your saves.

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "..\package\EKUMI.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\package\THREE-LICENSE.txt"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\MicrosoftEdgeWebview2Setup.exe"; Flags: dontcopy

[Icons]
Name: "{userprograms}\EKUMI"; Filename: "{app}\EKUMI.exe"; WorkingDir: "{app}"
Name: "{userdesktop}\EKUMI"; Filename: "{app}\EKUMI.exe"; WorkingDir: "{app}"; Tasks: desktopicon

[Run]
Filename: "{app}\EKUMI.exe"; Description: "{cm:Launch}"; Flags: postinstall nowait skipifsilent

[Code]
function HasRuntime(Root: Integer): Boolean;
var
  V: String;
begin
  Result := RegQueryStringValue(Root, 'SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', V)
    and (V <> '') and (V <> '0.0.0.0');
end;

function Ready: Boolean;
begin
  Result := HasRuntime(HKLM32) or HasRuntime(HKCU32);
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  Status: Integer;
begin
  Result := '';
  if FileExists(ExpandConstant('{app}\portatil.txt')) then begin
    Result := CustomMessage('Portable');
    exit;
  end;
  if Ready then exit;
  Result := CustomMessage('Missing');
  if SuppressibleMsgBox(CustomMessage('Runtime'), mbConfirmation, MB_YESNO, IDNO) <> IDYES then exit;
  ExtractTemporaryFile('MicrosoftEdgeWebview2Setup.exe');
  if Exec(ExpandConstant('{tmp}\MicrosoftEdgeWebview2Setup.exe'), '/silent /install', '', SW_HIDE, ewWaitUntilTerminated, Status)
    and Ready then Result := '';
end;
