# Ветки репозитория

| Ветка | Назначение |
|-------|------------|
| **main** | Стабильная версия в проде (Vercel) |
| **develop** | Текущая разработка, новые фичи |
| **staging** | Проверка перед выкладкой в main |

## Workflow

```
feature/xxx  →  develop  →  staging  →  main
```

## Деплой Vercel

- **Production** ← ветка `main`
- **Preview** ← ветки `develop`, `staging`, PR
