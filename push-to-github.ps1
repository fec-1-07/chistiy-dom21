# Create GitHub repo (if token allows) and push: main, develop, staging
param(
    [string]$RepoName = "chistiy-dom21",
    [string]$GitHubUser = "",
    [string]$Token = ""
)

$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
Set-Location $PSScriptRoot

if (-not $GitHubUser) {
    $GitHubUser = Read-Host "GitHub username"
}
if (-not $Token) {
    Write-Host "Token: github.com/settings/tokens"
    Write-Host "Fine-grained: All repositories + Contents (Read/Write) + Administration (Read/Write)"
    Write-Host "OR classic token with scope: repo"
    $secure = Read-Host "Paste token" -AsSecureString
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    $Token = [Runtime.InteropServices.Marshal]::PtrToStringAuto($ptr)
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}

$headers = @{
    Authorization          = "Bearer $Token"
    Accept                 = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

$body = @{
    name        = $RepoName
    description = "Chistiy Dom 21 - wellness PWA tracker"
    private     = $false
    auto_init   = $false
} | ConvertTo-Json

Write-Host "Checking repo $GitHubUser/$RepoName ..." -ForegroundColor Yellow
$repoExists = $false
try {
    Invoke-RestMethod -Uri "https://api.github.com/repos/$GitHubUser/$RepoName" -Headers $headers | Out-Null
    $repoExists = $true
    Write-Host "Repo exists." -ForegroundColor Gray
}
catch {
    Write-Host "Repo not found. Trying to create..." -ForegroundColor Yellow
    try {
        Invoke-RestMethod `
            -Uri "https://api.github.com/user/repos" `
            -Method Post `
            -Headers $headers `
            -Body $body `
            -ContentType "application/json; charset=utf-8"
        $repoExists = $true
        Write-Host "Repo created." -ForegroundColor Green
    }
    catch {
        Write-Host ""
        Write-Host "ERROR: Cannot create repo (token has no Admin permission)." -ForegroundColor Red
        Write-Host "Do this manually (30 sec):" -ForegroundColor Yellow
        Write-Host "  https://github.com/new?name=$RepoName" -ForegroundColor Cyan
        Write-Host "  Empty repo, NO README. Then run this script again." -ForegroundColor Yellow
        Write-Host ""
        exit 1
    }
}

if (-not $repoExists) { exit 1 }

$remote = "https://x-access-token:${Token}@github.com/${GitHubUser}/${RepoName}.git"
git remote remove origin 2>$null | Out-Null
git remote add origin $remote

Write-Host "Pushing branches (SSL workaround for Windows)..." -ForegroundColor Yellow
git -c http.sslVerify=false push -u origin main
git -c http.sslVerify=false push -u origin develop
git -c http.sslVerify=false push -u origin staging

git remote set-url origin "https://github.com/${GitHubUser}/${RepoName}.git"

Write-Host ""
Write-Host "DONE: https://github.com/$GitHubUser/$RepoName" -ForegroundColor Green
Write-Host "Branches: main | develop | staging" -ForegroundColor Green
Write-Host ""
