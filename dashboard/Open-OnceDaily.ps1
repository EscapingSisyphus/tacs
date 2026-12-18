$ErrorActionPreference = 'Stop'
$page = Get-Item -LiteralPath (Join-Path $PSScriptRoot 'index.html')
$workspaceBytes = [Text.Encoding]::UTF8.GetBytes($PSScriptRoot.ToLowerInvariant())
$hasher = [Security.Cryptography.SHA256]::Create()
try { $workspaceId = [BitConverter]::ToString($hasher.ComputeHash($workspaceBytes)).Replace('-', '') }
finally { $hasher.Dispose() }
$stateDir = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FileBasedAIWorkspace'
$marker = Join-Path $stateDir "$workspaceId.txt"
$today = Get-Date -Format 'yyyy-MM-dd'
$mutex = [Threading.Mutex]::new($false, "Local\FileBasedAIWorkspace-$workspaceId")
$ownsMutex = $false
try {
    try { $ownsMutex = $mutex.WaitOne(0) }
    catch [Threading.AbandonedMutexException] { $ownsMutex = $true }
    if (!$ownsMutex) { return }
    if ((Test-Path -LiteralPath $marker) -and (Get-Content -Raw -LiteralPath $marker).Trim() -eq $today) { return }
    [void][IO.Directory]::CreateDirectory($stateDir)
    Start-Process -FilePath $page.FullName
    [IO.File]::WriteAllText($marker, $today)
} finally {
    if ($ownsMutex) { $mutex.ReleaseMutex() }
    $mutex.Dispose()
}
