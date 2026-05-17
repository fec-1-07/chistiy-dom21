# Создаёт репозиторий на GitHub и пушит все ветки
param(
    [string]$RepoName = "chistiy-dom21",
    [string]$GitHubUser = "",
    [string]$Token = ""
)

$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
Set-Location $PSScriptRoot

if (-not $GitHubUser) {
    $GitHubUser = Read-Host "Ваш логин GitHub (например: mathc)"
}
if (-not $Token) {
    Write-Host "Токен: GitHub -> Settings -> Developer settings -> Personal access tokens -> Generate (scope: repo)"
    $Token = Read-Host "Вставьте токен (ghp_...)" -AsSecureString
    $Token = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
        [Runtime.InteropServices.Marshal]::SecureStringToBSTR($Token))
}

$headers = @{
    Authorization = "Bearer $Token"
    Accept        = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

$body = @{
    name        = $RepoName
    description = "Чистый Дом 21 — PWA трек привычек (doTERRA wellness)"
    private     = $false
    auto_init   = $false
} | ConvertTo-Json

Write-Host "Создаю репозиторий $GitHubUser/$RepoName ..." -ForegroundColor Yellow
try {
    Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
} catch {
    if ($_.Exception.Message -notmatch "already exists") { throw }
    Write-Host "Репозиторий уже существует — пушим ветки." -ForegroundColor Gray
}

$remote = "https://${Token}@github.com/${GitHubUser}/${RepoName}.git"
git remote remove origin 2>$null
git remote add origin $remote

Write-Host "Пуш веток main, develop, staging ..." -ForegroundColor Yellow
git push -u origin main
git push -u origin develop
git push -u origin staging

Write-Host ""
Write-Host "ГОТОВО: https://github.com/$GitHubUser/$RepoName" -ForegroundColor Green
Write-Host "Ветки: main | develop | staging" -ForegroundColor Green

# Убрать токен из remote URL (безопаснее)
git remote set-url origin "https://github.com/${GitHubUser}/${RepoName}.git"
