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

## 🔑 Dane testowe

Po wypełnieniu bazy danych możesz się zalogować jako:

### Administrator:
- Email: `admin@cupshop.pl`
- Hasło: `admin123`

### Użytkownik:
- Email: `user@test.pl`
- Hasło: `user123`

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

Aplikacja jest gotowa do wdrożenia na platformie Vercel:

1. Zmień bazę danych z SQLite na PostgreSQL w `schema.prisma`
2. Ustaw zmienne środowiskowe na Vercel
3. Wdroż przez GitHub lub Vercel CLI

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

