# 🚀 Instrukcja Wdrożenia (Deployment)

## 📦 Przygotowanie do wdrożenia

### 1. Migracje bazy danych

Projekt używa **Prisma Migrate** do zarządzania schematem bazy danych.

#### Development (lokalne zmiany)
```bash
# Gdy zmienisz schema.prisma, stwórz nową migrację:
npm run prisma:migrate

# Otwórz Prisma Studio (GUI do bazy danych):
npm run prisma:studio
```

#### Production (wdrożenie)
```bash
# Zastosuj migracje (automatycznie uruchamia się przy build):
npm run prisma:deploy
```

---

## 🌐 Wdrożenie na Vercel

### Krok 1: Przygotuj repozytorium Git
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <twoje-repo-url>
git push -u origin main
```

### Krok 2: Zmień bazę danych na PostgreSQL

W `prisma/schema.prisma` zmień:
```prisma
datasource db {
  provider = "postgresql"  // zamiast "sqlite"
  url      = env("DATABASE_URL")
}
```

**WAŻNE:** Build script jest już skonfigurowany bez automatycznych migracji.  
Migracje uruchamiasz **ręcznie** przez SQL editor (migration.sql + seed.sql).  
Jeśli chcesz automatyczne migracje, zobacz `prisma/BASELINE_INSTRUCTIONS.md`

### Krok 3: Utwórz bazę danych

**Opcja A: Vercel Postgres**
1. W dashboard Vercel → Storage → Create Database → Postgres
2. Skopiuj `DATABASE_URL` z zakładki `.env.local`

**Opcja B: Neon (darmowy PostgreSQL)**
1. Załóż konto na [neon.tech](https://neon.tech)
2. Utwórz nowy projekt
3. Skopiuj connection string

**Opcja C: Supabase**
1. Załóż konto na [supabase.com](https://supabase.com)
2. Utwórz nowy projekt
3. Settings → Database → Connection string → Kopiuj URI

### Krok 4: Skonfiguruj zmienne środowiskowe w Vercel

W dashboard Vercel → Settings → Environment Variables dodaj:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
NEXTAUTH_SECRET="wygeneruj-losowy-string-min-32-znaki"
NEXTAUTH_URL="https://twoja-domena.vercel.app"
```

Wygeneruj `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

### Krok 5: Deploy

1. Połącz repo z Vercel
2. Vercel automatycznie wykryje Next.js
3. Deploy! 🎉

### Krok 6: Wypełnij bazę danych

**Opcja A: SQL Editor (ZALECANE - prostsze)**

1. W panelu bazy danych (Vercel/Neon/Supabase) otwórz SQL Editor
2. Uruchom `prisma/migrations/20250101000000_init/migration.sql`
3. Uruchom `prisma/seed.sql`
4. Gotowe! ✅

**Opcja B: Przez Prisma CLI**

```bash
# Ustaw DATABASE_URL na produkcję
export DATABASE_URL="<production-url>"

# Zastosuj migracje
npx prisma migrate deploy

# Wypełnij danymi (wymaga Node.js seed script)
npx prisma db seed
```

**Uwaga o błędzie P3005:** Jeśli dostaniesz błąd "database schema is not empty",  
zobacz `prisma/BASELINE_INSTRUCTIONS.md` dla rozwiązania.

---

## 🚂 Wdrożenie na Railway

### Krok 1: Zainstaluj Railway CLI
```bash
npm install -g @railway/cli
railway login
```

### Krok 2: Inicjalizuj projekt
```bash
railway init
railway add # Wybierz PostgreSQL
```

### Krok 3: Ustaw zmienne środowiskowe
```bash
railway variables set NEXTAUTH_SECRET="<your-secret>"
railway variables set NEXTAUTH_URL="https://<your-app>.railway.app"
```

### Krok 4: Deploy
```bash
railway up
```

---

## 🐳 Wdrożenie Docker (własny serwer)

### Stwórz Dockerfile:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci
RUN npx prisma generate

COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app

COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000
CMD ["npm", "start"]
```

### Zbuduj i uruchom:
```bash
docker build -t cupshop .
docker run -p 3000:3000 -e DATABASE_URL="<url>" cupshop
```

---

## 📝 Checklist przed wdrożeniem

- [ ] Zmiana SQLite na PostgreSQL w schema.prisma
- [ ] Ustawienie zmiennych środowiskowych (DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL)
- [ ] Wygenerowanie silnego NEXTAUTH_SECRET
- [ ] Zastosowanie migracji bazy danych
- [ ] Wypełnienie bazy początkowymi danymi (seed)
- [ ] Test logowania jako admin
- [ ] Dodanie pierwszych produktów
- [ ] Test zamówień

---

## 🔧 Rozwiązywanie problemów

### Problem: "prisma generate" nie działa
```bash
# Usuń node_modules i reinstaluj
rm -rf node_modules
npm install
npx prisma generate
```

### Problem: Migracje się nie aplikują
```bash
# Reset bazy (UWAGA: usuwa wszystkie dane!)
npx prisma migrate reset

# Lub zastosuj ręcznie:
npx prisma db push
```

### Problem: Błąd połączenia z bazą danych
- Sprawdź czy `DATABASE_URL` jest poprawnie ustawiony
- Sprawdź czy IP jest dodany do whitelisty (Neon, MongoDB Atlas, etc.)
- Sprawdź format connection stringa

---

## 📚 Dodatkowe zasoby

- [Prisma Deployment Docs](https://www.prisma.io/docs/guides/deployment)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)

---

**Autor:** CupShop Team  
**Data:** 2025  
**Wersja:** 1.0.0

