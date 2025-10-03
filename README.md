# CupShop - Platforma Sprzedaży Napojów 🥤☕

Nowoczesna platforma e-commerce do sprzedaży napojów zbudowana w Next.js 14 z wykorzystaniem najlepszych praktyk UX/UI 2025.

## 🚀 Funkcje

- **Strona główna** - Piękna prezentacja produktów z animacjami
- **System autoryzacji** - Logowanie i rejestracja użytkowników z NextAuth.js
- **Panel administracyjny** - Kompleksowe zarządzanie:
  - Produktami (dodawanie, edycja, usuwanie)
  - Użytkownikami (zarządzanie rolami, usuwanie)
  - Zamówieniami (zmiana statusów, podgląd szczegółów)
- **System zamówień** - Możliwość składania zamówień przez zalogowanych użytkowników
- **Responsywny design** - Działa perfekcyjnie na wszystkich urządzeniach
- **Dark mode** - Wsparcie dla trybu ciemnego

## 🛠️ Technologie

- **Next.js 14** - React framework z App Router
- **TypeScript** - Typowanie statyczne
- **Tailwind CSS** - Nowoczesne stylowanie
- **Prisma** - ORM do zarządzania bazą danych
- **SQLite** - Baza danych (łatwa do zmiany na PostgreSQL/MySQL)
- **NextAuth.js** - Autoryzacja i sesje
- **Bcrypt** - Haszowanie haseł
- **Zod** - Walidacja danych
- **Lucide React** - Nowoczesne ikony

## 📦 Instalacja

### Development (SQLite - lokalne testy)

1. Zainstaluj zależności:
\`\`\`bash
npm install
\`\`\`

2. Skonfiguruj bazę danych:
\`\`\`bash
npx prisma generate
npx prisma db push
\`\`\`

3. Wypełnij bazę danymi testowymi:
\`\`\`bash
npx prisma db seed
\`\`\`

4. Uruchom serwer deweloperski:
\`\`\`bash
npm run dev
\`\`\`

5. Otwórz [http://localhost:3000](http://localhost:3000) w przeglądarce

### Production (PostgreSQL - wdrożenie)

1. **Utwórz bazę danych PostgreSQL** (Vercel, Neon, Supabase, Railway)

2. **W SQL editorze uruchom po kolei:**
   - `prisma/migrations/20250101000000_init/migration.sql` - tworzy tabele
   - `prisma/seed.sql` - dodaje użytkowników i produkty

3. **Pełna instrukcja:** Zobacz `prisma/SETUP_INSTRUCTIONS.md`

## 🔑 Dane testowe

Po wypełnieniu bazy danych (`seed.sql`) będziesz mieć:

### 👥 Użytkownicy (3):

**Administrator (pełny dostęp do /admin):**
- Email: `admin@cupshop.pl`
- Hasło: `admin123`

**Użytkownik testowy:**
- Email: `user@test.pl`
- Hasło: `user123`

**Dodatkowy użytkownik:**
- Email: `anna@test.pl`
- Hasło: `anna123`

### ☕ Produkty (3):
- Kawa Espresso - 12.99 zł (50 szt.)
- Herbata Zielona - 9.99 zł (75 szt.)
- Shake Czekoladowy - 15.99 zł (30 szt.)

### 📦 Zamówienia:
- 1 przykładowe zamówienie (status: DOSTARCZONE)

## 📁 Struktura projektu

\`\`\`
new-shop/
├── app/                    # Next.js App Router
│   ├── admin/             # Panel administracyjny
│   ├── api/               # API routes
│   ├── login/             # Strona logowania
│   ├── register/          # Strona rejestracji
│   └── page.tsx           # Strona główna
├── components/            # Komponenty React
├── lib/                   # Biblioteki pomocnicze
├── prisma/               # Schema i migracje bazy danych
└── types/                # Definicje typów TypeScript
\`\`\`

## 🎨 Funkcje UX/UI

- **Płynne animacje** - fade-in, slide-up
- **Hover effects** - Interaktywne elementy
- **Responsywny layout** - Mobile-first design
- **Czytelne kolory** - Wysoki kontrast
- **Intuicyjna nawigacja** - Łatwe poruszanie się po stronie
- **Feedback wizualny** - Potwierdzenia akcji użytkownika
- **Custom scrollbar** - Dopasowany scrollbar
- **Loading states** - Wskaźniki ładowania

## 🔒 Bezpieczeństwo

- Haszowanie haseł z bcrypt
- Weryfikacja sesji po stronie serwera
- Walidacja danych z Zod
- Middleware dla chronionych tras
- Role-based access control (RBAC)

## 🚀 Deployment

Aplikacja jest gotowa do wdrożenia! **Zobacz szczegółową instrukcję w pliku [DEPLOYMENT.md](./DEPLOYMENT.md)**

### Szybki start:

1. **Zmień bazę danych** z SQLite na PostgreSQL w `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. **Utwórz bazę danych** (Vercel Postgres / Neon / Supabase)

3. **Ustaw zmienne środowiskowe**:
   - `DATABASE_URL` - connection string do bazy
   - `NEXTAUTH_SECRET` - wygeneruj: `openssl rand -base64 32`
   - `NEXTAUTH_URL` - URL twojej aplikacji

4. **Deploy na Vercel**:
   ```bash
   git push origin main
   ```

5. **Zastosuj migracje** (automatycznie przy build) i wypełnij bazę seedem

📖 **Pełna instrukcja:** [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📝 Licencja

MIT - możesz swobodnie używać tego projektu

## 👨‍💻 Rozwój

Aby dodać nowe funkcje:

1. Zaktualizuj schema Prisma jeśli potrzebne
2. Stwórz API routes w `app/api`
3. Dodaj komponenty w `components/`
4. Stwórz strony w `app/`

---

Stworzono z ❤️ używając Next.js i najlepszych praktyk 2025

