# Публикация в интернет → ссылка https://....vercel.app
$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
Set-Location $PSScriptRoot

Write-Host "`n=== ЧИСТЫЙ ДОМ 21 → интернет ===`n" -ForegroundColor Cyan

if (-not $env:DATABASE_URL) {
    Write-Host "1) Откройте https://console.neon.tech (бесплатно)" -ForegroundColor Yellow
    Write-Host "2) New Project → скопируйте Connection string`n" -ForegroundColor Yellow
    $env:DATABASE_URL = (Read-Host "Вставьте DATABASE_URL").Trim().Trim('"')
}

@"
DATABASE_URL=$($env:DATABASE_URL)
"@ | Set-Content .env -Encoding utf8

Write-Host "Установка..." -ForegroundColor Gray
npm install | Out-Null

Write-Host "Таблицы в облачной БД..." -ForegroundColor Gray
npx prisma db push

Write-Host "`nВход в Vercel (браузер, один раз)..." -ForegroundColor Yellow
npx vercel login

Write-Host "Привязка проекта..." -ForegroundColor Gray
npx vercel link --yes

Write-Host "Переменная DATABASE_URL на сервере..." -ForegroundColor Gray
$tmp = New-TemporaryFile
Set-Content -Path $tmp -Value $env:DATABASE_URL -NoNewline
Get-Content $tmp -Raw | npx vercel env add DATABASE_URL production --force 2>$null
Remove-Item $tmp -Force

Write-Host "`nДеплой (2-4 мин)...`n" -ForegroundColor Yellow
$output = npx vercel --prod --yes 2>&1 | Tee-Object -Variable full
$text = $full | Out-String

if ($text -match '(https://[a-z0-9\-]+\.vercel\.app)') {
    $url = $Matches[1]
    $url | Set-Content PUBLIC_URL.txt -Encoding utf8
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "  ССЫЛКА: $url" -ForegroundColor Green
    Write-Host "========================================`n" -ForegroundColor Green
} else {
    Write-Host $text
    Write-Host "`nЕсли ошибка БД: vercel.com → проект → Settings → Environment Variables → DATABASE_URL`n" -ForegroundColor Yellow
}
