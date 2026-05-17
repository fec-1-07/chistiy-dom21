# Чистый Дом 21

PWA: 21 день, чек-ин, streak, пара, share-карточка.

## Запуск по ссылке в интернете (без localhost)

**Один раз** выполните в PowerShell:

```powershell
cd e:\1.Dota\chistiy-dom21
npm run deploy
```

Или: `powershell -ExecutionPolicy Bypass -File .\deploy.ps1`

Скрипт попросит строку подключения к БД (Neon) и опубликует на Vercel.  
В конце — ссылка **`https://....vercel.app`** (сохранится в `PUBLIC_URL.txt`).

Подробно: [ZAPUSK.md](./ZAPUSK.md)
