# Deploy to Vercel -> public https://....vercel.app URL
$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
Set-Location $PSScriptRoot

Write-Host "`n=== CHISTIY DOM 21 - deploy ===`n" -ForegroundColor Cyan

if (-not $env:DATABASE_URL) {
    Write-Host "1) Open https://console.neon.tech (free)" -ForegroundColor Yellow
    Write-Host "2) New Project -> copy Connection string`n" -ForegroundColor Yellow
    $env:DATABASE_URL = (Read-Host "Paste DATABASE_URL").Trim().Trim('"')
}

@"
DATABASE_URL=$($env:DATABASE_URL)
"@ | Set-Content .env -Encoding utf8

Write-Host "Installing packages..." -ForegroundColor Gray
npm install | Out-Null

Write-Host "Creating DB tables..." -ForegroundColor Gray
npx prisma db push

Write-Host "`nVercel login (browser, once)..." -ForegroundColor Yellow
npx vercel login

Write-Host "Linking project..." -ForegroundColor Gray
npx vercel link --yes

Write-Host "Setting DATABASE_URL on server..." -ForegroundColor Gray
$tmp = New-TemporaryFile
Set-Content -Path $tmp -Value $env:DATABASE_URL -NoNewline
Get-Content $tmp -Raw | npx vercel env add DATABASE_URL production --force 2>$null
Remove-Item $tmp -Force

Write-Host "`nDeploying (2-4 min)...`n" -ForegroundColor Yellow
$output = npx vercel --prod --yes 2>&1 | Tee-Object -Variable full
$text = $full | Out-String

if ($text -match '(https://[a-z0-9\-]+\.vercel\.app)') {
    $url = $Matches[1]
    $url | Set-Content PUBLIC_URL.txt -Encoding utf8
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "  URL: $url" -ForegroundColor Green
    Write-Host "========================================`n" -ForegroundColor Green
} else {
    Write-Host $text
    Write-Host "`nIf DB error: vercel.com -> project -> Settings -> Environment Variables -> DATABASE_URL`n" -ForegroundColor Yellow
}
