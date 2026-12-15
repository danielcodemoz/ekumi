// Offline companion for EKUMI.html. Does not touch the Tauri database.
#include <windows.h>
#include <shellapi.h>
#include <shlwapi.h>
#include <strsafe.h>

static BOOL open_app(const WCHAR *folder, const WCHAR *parameters) {
    WCHAR edge[MAX_PATH];
    DWORD n = GetEnvironmentVariableW(folder, edge, ARRAYSIZE(edge));
    if (!n || n >= ARRAYSIZE(edge) ||
        !PathAppendW(edge, L"Microsoft\\Edge\\Application\\msedge.exe") ||
        !PathFileExistsW(edge)) return FALSE;
    return (INT_PTR)ShellExecuteW(NULL, L"open", edge, parameters, NULL, SW_SHOWNORMAL) > 32;
}

int WINAPI wWinMain(HINSTANCE h, HINSTANCE previous, PWSTR command, int display) {
    WCHAR html[MAX_PATH], url[4096], args[4200];
    DWORD length = ARRAYSIZE(url);
    DWORD n = GetModuleFileNameW(NULL, html, ARRAYSIZE(html));
    if (n && n < ARRAYSIZE(html) && PathRemoveFileSpecW(html) &&
        PathAppendW(html, L"EKUMI.html") && PathFileExistsW(html)) {
        if (SUCCEEDED(UrlCreateFromPathW(html, url, &length, 0)) &&
            SUCCEEDED(StringCchPrintfW(args, ARRAYSIZE(args), L"--app=\"%ls\" --window-size=1280,760",url)) &&
            (open_app(L"ProgramFiles(x86)",args) || open_app(L"ProgramFiles",args))) return 0;
        if ((INT_PTR)ShellExecuteW(NULL,L"open",html,NULL,NULL,SW_SHOWNORMAL)>32) return 0;
    }
    MessageBoxW(NULL,L"Extrai todos os ficheiros para a mesma pasta e abre EKUMI.html no Edge ou Chrome.",
                L"EKUMI",MB_OK|MB_ICONINFORMATION);
    return 1;
}
