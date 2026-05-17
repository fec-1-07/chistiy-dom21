# Create GitHub repo and push branches: main, develop, staging
param(
    [string]$RepoName = "chistiy-dom21",
    [string]$GitHubUser = "",
    [string]$Token = ""
)

$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
Set-Location $PSScriptRoot

if (-not $GitHubUser) {
    $GitHubUser = Read-Host "GitHub username (example: mathc)"
}
if (-not $Token) {
    Write-Host "Token: github.com/settings/tokens -> Generate classic -> scope: repo"
    $secure = Read-Host "Paste token (ghp_...)" -AsSecureString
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

Write-Host "Creating repo $GitHubUser/$RepoName ..." -ForegroundColor Yellow
try {
    Invoke-RestMethod `
        -Uri "https://api.github.com/user/repos" `
        -Method Post `
        -Headers $headers `
        -Body $body `
        -ContentType "application/json; charset=utf-8"
    Write-Host "Repo created." -ForegroundColor Gray
}
catch {
    $msg = $_.Exception.Message
    if ($msg -match "422" -or $msg -match "already exists" -or $msg -match "name already") {
        Write-Host "Repo already exists - pushing branches." -ForegroundColor Gray
    }
    else {
        throw
    }
}

$remote = "https://${Token}@github.com/${GitHubUser}/${RepoName}.git"
git remote remove origin 2>$null | Out-Null
git remote add origin $remote

Write-Host "Pushing branches: main, develop, staging ..." -ForegroundColor Yellow
git push -u origin main
git push -u origin develop
git push -u origin staging

git remote set-url origin "https://github.com/${GitHubUser}/${RepoName}.git"

Write-Host ""
Write-Host "DONE: https://github.com/$GitHubUser/$RepoName" -ForegroundColor Green
Write-Host "Branches: main | develop | staging" -ForegroundColor Green
Write-Host ""
