[Setup]
AppId=dev.danielpro.ekumi
AppName=EKUMI
AppVersion=1.0.1
AppVerName=EKUMI 1.0.1
AppPublisher=DanielPro
AppPublisherURL=https://ekumi.danielpro.dev/
AppSupportURL=https://ekumi.danielpro.dev/
VersionInfoVersion=1.0.1.0
VersionInfoTextVersion=1.0.1.0
VersionInfoProductVersion=1.0.1.0
VersionInfoProductTextVersion=1.0.1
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
WizardStyle=classic
WizardResizable=no
DisableWelcomePage=yes
DisableFinishedPage=no
Compression=lzma2/normal
SolidCompression=yes
CloseApplications=yes
RestartApplications=no
AllowNoIcons=no
ShowLanguageDialog=no

[Languages]
Name: "pt"; MessagesFile: "compiler:Languages\Portuguese.isl"
Name: "en"; MessagesFile: "compiler:Default.isl"

[CustomMessages]
pt.Runtime=O jogo precisa do Microsoft Edge WebView2. Queres instalá-lo agora? É necessária uma ligação à Internet.
en.Runtime=EKUMI needs Microsoft Edge WebView2. Install it now? An internet connection is required.
pt.Missing=O WebView2 não foi instalado. Instala o Microsoft Edge WebView2 Runtime e volta a executar o instalador do EKUMI.
en.Missing=WebView2 was not installed. Install Microsoft Edge WebView2 Runtime and run EKUMI Setup again.
pt.Portable=Esta pasta contém a edição portátil. A instalação foi interrompida para proteger as tuas partidas.
en.Portable=This folder contains the portable edition. Setup stopped to protect your saves.

[Files]
Source: "..\package\ekumi-cover.bmp"; Flags: dontcopy
Source: "..\package\EKUMI.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\package\THREE-LICENSE.txt"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\MicrosoftEdgeWebview2Setup.exe"; Flags: dontcopy

[Icons]
Name: "{userprograms}\EKUMI"; Filename: "{app}\EKUMI.exe"; WorkingDir: "{app}"
Name: "{userdesktop}\EKUMI"; Filename: "{app}\EKUMI.exe"; WorkingDir: "{app}"; Check: WantShortcut

[Code]

const
  Sea = $3A3807;
  Gold = $34C0FF;
  Cream = $D0F1FF;
  Jade = $5D6415;
  SeaInk = $373307;

var
  Cover, ForwardArt, CancelArt, Rail, Bar: TBitmapImage;
  SubTitle, Heading, Detail, ChoiceText: TNewStaticText;
  Choice: TNewCheckBox;
  ForwardFace, CancelFace: TPanel;
  MakeShortcut, LaunchGame: Boolean;
  Stage: Integer;

function LocalText(Portuguese, English: String): String;
begin
  if ActiveLanguage = 'en' then Result := English else Result := Portuguese;
end;

function Px(Value: Integer): Integer;
begin
  Result := (Value * WizardForm.ClientWidth + 410) div 820;
end;

function LabelAt(Y, H, Size: Integer; Colour: TColor; Bold: Boolean): TNewStaticText;
begin
  Result := TNewStaticText.Create(WizardForm);
  Result.Parent := WizardForm;
  Result.AutoSize := False;
  Result.WordWrap := True;
  Result.ShowAccelChar := False;
  Result.Color := Sea;
  Result.Font.Name := 'Segoe UI';
  Result.Font.Height := -Px(Size);
  Result.Font.Color := Colour;
  if Bold then Result.Font.Style := [fsBold];
  Result.SetBounds(Px(38), Px(Y), Px(324), Px(H));
end;

function Block(X, Y, W, H: Integer; Bg, Fg: TColor): TPanel;
begin
  Result := TPanel.Create(WizardForm);
  Result.Parent := WizardForm;
  Result.BevelOuter := bvNone;
  Result.Caption := '';
  Result.Color := Bg;
  Result.Font.Name := 'Segoe UI';
  Result.Font.Color := Fg;
  Result.Font.Height := -Px(18);
  Result.Font.Style := [fsBold];
  Result.SetBounds(Px(X),Px(Y),Px(W),Px(H));
end;

function Art(Host: TWinControl; X,Y,W,H: Integer): TBitmapImage;
begin
  Result := TBitmapImage.Create(WizardForm);
  Result.Parent := Host;
  Result.AutoSize := False;
  Result.Stretch := True;
  Result.SetBounds(X,Y,W,H);
end;

procedure PaintFace(Img: TBitmapImage; Bg, Edge, Fg: TColor; S: String);
var
  R: TRect;
  C: TCanvas;
  W,H,K: Integer;
begin
  W := Img.Width; H := Img.Height;
  Img.Bitmap.Width := W;
  Img.Bitmap.Height := H;
  C := Img.Bitmap.Canvas;
  R.Left := 0; R.Top := 0; R.Right := W; R.Bottom := H;
  C.Brush.Color := Sea;
  C.FillRect(R);
  if S = '' then K := 0 else K := Px(5);
  C.Brush.Color := Edge;
  R.Left := K; R.Right := W-K;
  C.FillRect(R);
  R.Left := 0; R.Right := W; R.Top := K; R.Bottom := H-K;
  C.FillRect(R);
  if S <> '' then begin
    C.Brush.Color := Bg;
    R.Left := K; R.Right := W-K; R.Top := 0;
    C.FillRect(R);
    R.Left := 0; R.Right := W; R.Top := K; R.Bottom := H-2*K;
    C.FillRect(R);
    C.Font.Name := 'Segoe UI';
    C.Font.Style := [fsBold];
    C.Font.Height := -Px(18);
    C.Font.Color := Fg;
    C.TextOut((W-C.TextWidth(S)) div 2, (H-K-C.TextHeight(S)) div 2, S);
  end;
end;

procedure ForwardClick(Sender: TObject);
begin
  if WizardForm.NextButton.Visible and WizardForm.NextButton.Enabled then
    SendMessage(WizardForm.NextButton.Handle, $00F5, 0, 0);
end;

procedure CancelClick(Sender: TObject);
begin
  if WizardForm.CancelButton.Visible and WizardForm.CancelButton.Enabled then
    SendMessage(WizardForm.CancelButton.Handle, $00F5, 0, 0);
end;

procedure OptionClick(Sender: TObject);
begin
  Choice.Checked := not Choice.Checked;
end;

procedure OptionChanged(Sender: TObject);
begin
  if Stage = wpReady then MakeShortcut := Choice.Checked;
  if Stage = wpFinished then LaunchGame := Choice.Checked;
end;

function WantShortcut: Boolean;
begin
  Result := MakeShortcut;
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  ExitCode: Integer;
begin
  if (CurStep = ssDone) and LaunchGame and not WizardSilent then
    if not Exec(ExpandConstant('{app}\EKUMI.exe'), '', ExpandConstant('{app}'), SW_SHOW, ewNoWait, ExitCode) then
      MsgBox(LocalText('Abre o EKUMI no menu Iniciar.', 'Open EKUMI in the Start menu.'), mbInformation, MB_OK);
end;

function GetSystemMetrics(what: Integer): Integer;
  external 'GetSystemMetrics@user32.dll stdcall';

procedure InitializeWizard;
var
  W: Integer;
begin
  MakeShortcut := True;
  LaunchGame := True;
  if WizardSilent then exit;
  ExtractTemporaryFile('ekumi-cover.bmp');
  W := ScaleY(820);
  if W > GetSystemMetrics(0) - 40 then W := GetSystemMetrics(0) - 40;
  if W * 478 div 820 > GetSystemMetrics(1) - 100 then W := (GetSystemMetrics(1) - 100) * 820 div 478;
  WizardForm.ClientWidth := W;
  WizardForm.ClientHeight := Px(478);
  WizardForm.Color := Sea;
  WizardForm.OuterNotebook.Visible := False;
  WizardForm.Bevel.Visible := False;
  WizardForm.BeveledLabel.Visible := False;
  WizardForm.Caption := 'EKUMI 1.0.1   /   DanielPro';
  Cover := TBitmapImage.Create(WizardForm);
  Cover.Parent := WizardForm;
  Cover.Stretch := True;
  Cover.AutoSize := False;
  Cover.Bitmap.LoadFromFile(ExpandConstant('{tmp}\ekumi-cover.bmp'));
  Cover.SetBounds(0,0,WizardForm.ClientWidth,WizardForm.ClientHeight);
  SubTitle := LabelAt(127,26,15,Gold,True);
  SubTitle.Caption := LocalText('A   C A R R U A G E M   Z E R O','C A R R I A G E   Z E R O');
  Heading := LabelAt(193,45,30,Cream,True);
  Detail := LabelAt(244,70,16,Cream,False);
  Choice := TNewCheckBox.Create(WizardForm);
  Choice.Parent := WizardForm;
  Choice.SetBounds(Px(38),Px(318),Px(18),Px(24));
  Choice.Color := Sea;
  Choice.OnClick := @OptionChanged;
  ChoiceText := LabelAt(318,35,15,Cream,True);
  ChoiceText.Left := Px(62);
  ChoiceText.Width := Px(301);
  ChoiceText.FocusControl := Choice;
  ChoiceText.Cursor := crHand;
  ChoiceText.OnClick := @OptionClick;
  Rail := Art(WizardForm,Px(38),Px(325),Px(321),Px(10));
  PaintFace(Rail,Jade,Jade,Jade,'');
  Bar := Art(WizardForm,Px(38),Px(325),Px(321),Px(10));
  PaintFace(Bar,Gold,Gold,Gold,'');
  Bar.Width := 1;
  { The native buttons retain the wizard actions, keyboard handling and language. }
  WizardForm.NextButton.SetBounds(Px(38),Px(364),Px(177),Px(52));
  WizardForm.CancelButton.SetBounds(Px(231),Px(364),Px(128),Px(52));
  ForwardFace := Block(38,364,177,52,Gold,SeaInk);
  ForwardFace.Cursor := crHand;
  ForwardFace.OnClick := @ForwardClick;
  CancelFace := Block(231,364,128,52,Jade,Cream);
  CancelFace.Caption := LocalText('Cancelar','Cancel');
  CancelFace.Cursor := crHand;
  CancelFace.OnClick := @CancelClick;
  ForwardArt := Art(ForwardFace,0,0,ForwardFace.Width,ForwardFace.Height);
  ForwardArt.Cursor := crHand;
  ForwardArt.OnClick := @ForwardClick;
  CancelArt := Art(CancelFace,0,0,CancelFace.Width,CancelFace.Height);
  CancelArt.Cursor := crHand;
  CancelArt.OnClick := @CancelClick;
  PaintFace(CancelArt,Jade,$4C4C0C,Cream,CancelFace.Caption);
end;

procedure CurPageChanged(CurPageID: Integer);
begin
  Stage := CurPageID;
  if WizardSilent then exit;
  WizardForm.BackButton.Visible := False;
  WizardForm.OuterNotebook.Visible := False;
  Choice.Visible := (Stage = wpReady) or (Stage = wpFinished);
  ChoiceText.Visible := Choice.Visible;
  ForwardFace.Visible := Choice.Visible;
  CancelFace.Visible := (Stage <> wpFinished) and WizardForm.CancelButton.Visible;
  Rail.Visible := (Stage = wpPreparing) or (Stage = wpInstalling);
  Bar.Visible := Rail.Visible;
  if Stage = wpReady then begin
    Heading.Caption := LocalText('Instalar o jogo','Install the game');
    Detail.Caption := LocalText('O EKUMI ficará disponível no menu Iniciar desta conta do Windows.','EKUMI will be available in the Start menu for this Windows account.');
    Choice.Checked := MakeShortcut;
    ChoiceText.Caption := LocalText('Criar atalho no ambiente de trabalho','Create a desktop shortcut');
    ForwardFace.Caption := LocalText('Instalar','Install');
  end else if Stage = wpFinished then begin
    Heading.Caption := LocalText('Tudo pronto!','Ready to play!');
    Detail.Caption := LocalText('O EKUMI está instalado. Encontras o jogo no menu Iniciar.','EKUMI is installed. Find the game in the Start menu.');
    Choice.Checked := LaunchGame;
    ChoiceText.Caption := LocalText('Abrir o EKUMI agora','Launch EKUMI now');
    ForwardFace.Caption := LocalText('Concluir','Finish');
  end else if Rail.Visible then begin
    Heading.Caption := LocalText('A instalar…','Installing…');
    Detail.Caption := LocalText('A preparar o jogo neste computador.','Setting up the game on this computer.');
  end else begin
    { Preserve any native diagnostics if Windows reports a prerequisite or restart issue. }
    WizardForm.OuterNotebook.Visible := True;
    WizardForm.OuterNotebook.BringToFront;
  end;
  if ForwardFace.Visible then PaintFace(ForwardArt,Gold,$1D7BE8,SeaInk,ForwardFace.Caption);
  ForwardFace.BringToFront;
  CancelFace.BringToFront;
end;

procedure CurInstallProgressChanged(CurProgress, MaxProgress: Integer);
begin
  if WizardSilent or (MaxProgress <= 0) then exit;
  Bar.Width := 1 + Round((Rail.Width - 1) * (CurProgress / MaxProgress));
end;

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

function Problem: String;
begin
  Result := '';
  if FileExists(ExpandConstant('{app}\portatil.txt')) then
    Result := CustomMessage('Portable')
  else if not Ready then
    Result := CustomMessage('Missing');
end;

function NextButtonClick(CurPageID: Integer): Boolean;
var
  Status: Integer;
begin
  Result := True;
  if WizardSilent or (CurPageID <> wpReady) then exit;
  if FileExists(ExpandConstant('{app}\portatil.txt')) then begin
    Result := False;
    MsgBox(CustomMessage('Portable'), mbInformation, MB_OK);
    exit;
  end;
  if Ready then exit;
  Result := False;
  if MsgBox(CustomMessage('Runtime'), mbConfirmation, MB_YESNO) <> IDYES then exit;
  Heading.Caption := LocalText('A preparar…','Preparing…');
  Detail.Caption := LocalText('A instalar o Microsoft Edge WebView2.','Installing Microsoft Edge WebView2.');
  WizardForm.NextButton.Enabled := False;
  ForwardFace.Enabled := False;
  try
    ExtractTemporaryFile('MicrosoftEdgeWebview2Setup.exe');
    if Exec(ExpandConstant('{tmp}\MicrosoftEdgeWebview2Setup.exe'), '/silent /install', '', SW_HIDE, ewWaitUntilTerminated, Status) then
      Result := Ready;
  finally
    WizardForm.NextButton.Enabled := True;
    ForwardFace.Enabled := True;
  end;
  if not Result then begin
    Heading.Caption := LocalText('Instalar o jogo','Install the game');
    Detail.Caption := LocalText('É necessário o WebView2. Verifica a ligação à Internet e tenta novamente.','WebView2 is required. Check your internet connection and try again.');
    MsgBox(CustomMessage('Missing'), mbInformation, MB_OK);
  end;
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
begin
  Result := Problem;
end;
