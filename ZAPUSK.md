# Как получить ссылку (без localhost)

## За 10 минут — одна команда

```powershell
cd e:\1.Dota\chistiy-dom21
npm run deploy
```

| Шаг | Что произойдёт |
|-----|----------------|
| 1 | Скрипт попросит **DATABASE_URL** → [neon.tech](https://console.neon.tech) → New Project → Connection string |
| 2 | Откроется браузер **Vercel** — войдите (Google/GitHub) |
| 3 | Деплой → в консоли ссылка **`https://....vercel.app`** |

Ссылка сохранится в файле **`PUBLIC_URL.txt`**.

Откройте её на телефоне → **«На экран Домой»** — работает как приложение.

---

## Если деплой упал из‑за БД

1. [vercel.com](https://vercel.com) → ваш проект → **Settings** → **Environment Variables**
2. Добавьте `DATABASE_URL` = та же строка из Neon
3. **Deployments** → последний → **Redeploy**

---

## Ваша пригласительная ссылка

`https://ВАШ-ДОМЕН.vercel.app/start?r=ВАШ-SLUG`

Slug — в приложении, блок «Вирус», после регистрации.
