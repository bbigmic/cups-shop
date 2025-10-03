# 📋 Instrukcja Konfiguracji Bazy Danych PostgreSQL

## 🎯 Szybki Start

### Krok 1: Utwórz tabele
Uruchom plik: `prisma/migrations/20250101000000_init/migration.sql`

```sql
-- Skopiuj i uruchom całą zawartość tego pliku w swoim PostgreSQL edytorze
```

### Krok 2: Wypełnij danymi
Uruchom plik: `prisma/seed.sql`

```sql
-- Skopiuj i uruchom całą zawartość tego pliku
```

---

## 📦 Co zostanie utworzone:

### 👥 Użytkownicy (3):

| Email | Hasło | Rola | Opis |
|-------|-------|------|------|
| `admin@cupshop.pl` | `admin123` | ADMIN | Administrator - pełny dostęp |
| `user@test.pl` | `user123` | USER | Użytkownik testowy |
| `anna@test.pl` | `anna123` | USER | Dodatkowy użytkownik |

### ☕ Produkty (3):

| Nazwa | Cena | Magazyn | Obrazek |
|-------|------|---------|---------|
| Kawa Espresso | 12.99 zł | 50 szt. | ☕ |
| Herbata Zielona | 9.99 zł | 75 szt. | 🍵 |
| Shake Czekoladowy | 15.99 zł | 30 szt. | 🥤 |

### 📦 Zamówienie przykładowe (1):
- Zamówienie dla użytkownika Anna
- Status: DOSTARCZONE
- 2 produkty (Kawa + Herbata)

---

## 🔧 Kolejność wykonania:

### Opcja A: SQL Editor (ręcznie)

1. **Połącz się z bazą danych PostgreSQL**
   - Użyj pgAdmin, DBeaver, lub web interface (Vercel, Supabase, Neon)

2. **Utwórz tabele:**
   ```sql
   -- Skopiuj zawartość z:
   -- prisma/migrations/20250101000000_init/migration.sql
   ```

3. **Dodaj dane:**
   ```sql
   -- Skopiuj zawartość z:
   -- prisma/seed.sql
   ```

4. **Zweryfikuj:**
   ```sql
   SELECT * FROM "User";
   SELECT * FROM "Product";
   SELECT * FROM "Order";
   ```

### Opcja B: Prisma CLI (automatycznie)

```bash
# 1. Ustaw DATABASE_URL na PostgreSQL
export DATABASE_URL="postgresql://user:pass@host:5432/db"

# 2. Zastosuj migracje
npx prisma migrate deploy

# 3. Wypełnij danymi (wymaga Node.js)
npx prisma db seed
```

---

## 🌐 Dla różnych platform:

### Vercel Postgres
1. Dashboard → Storage → Postgres → Query
2. Wklej SQL z `migration.sql`
3. Wklej SQL z `seed.sql`

### Supabase
1. Dashboard → SQL Editor → New query
2. Wklej SQL z `migration.sql`
3. Wklej SQL z `seed.sql`

### Neon
1. Dashboard → SQL Editor
2. Wklej SQL z `migration.sql`
3. Wklej SQL z `seed.sql`

### Railway
1. Dashboard → Data → Query
2. Wklej SQL z `migration.sql`
3. Wklej SQL z `seed.sql`

---

## ✅ Weryfikacja

Po wykonaniu sprawdź czy wszystko działa:

```sql
-- Sprawdź liczbę rekordów
SELECT 'Users' AS table_name, COUNT(*) AS count FROM "User"
UNION ALL
SELECT 'Products', COUNT(*) FROM "Product"
UNION ALL
SELECT 'Orders', COUNT(*) FROM "Order"
UNION ALL
SELECT 'OrderItems', COUNT(*) FROM "OrderItem";
```

Powinieneś zobaczyć:
- Users: 3
- Products: 3
- Orders: 1
- OrderItems: 2

---

## 🔐 Logowanie po konfiguracji:

### Administrator:
```
Email: admin@cupshop.pl
Hasło: admin123
```
Dostęp do: `/admin` - pełny panel zarządzania

### Użytkownik testowy:
```
Email: user@test.pl
Hasło: user123
```
Możliwość składania zamówień

---

## ⚠️ Ważne uwagi:

1. **Hasła są zahashowane** - użyto bcrypt z 10 rundami
2. **ON CONFLICT DO NOTHING** - bezpieczne przy ponownym uruchomieniu
3. **ID są stałe** - dla łatwiejszego testowania
4. **Obrazki z Unsplash** - darmowe zdjęcia wysokiej jakości
5. **Przykładowe zamówienie** - pokazuje jak działa system

---

## 🚨 Rozwiązywanie problemów:

### Błąd: "relation already exists"
```sql
-- Usuń tabele i zacznij od nowa:
DROP TABLE IF EXISTS "OrderItem" CASCADE;
DROP TABLE IF EXISTS "Order" CASCADE;
DROP TABLE IF EXISTS "Product" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;
```

### Błąd: "duplicate key value"
```sql
-- Wyczyść dane i dodaj ponownie:
TRUNCATE TABLE "OrderItem", "Order", "Product", "User" CASCADE;
```

### Błąd: "type datetime does not exist"
✅ Już naprawione! Używamy `TIMESTAMP(3)` zamiast `DATETIME`

---

## 📚 Następne kroki:

1. ✅ Uruchom migrację
2. ✅ Wypełnij danymi
3. ✅ Zaloguj się jako admin
4. 🚀 Zacznij dodawać własne produkty!

---

**Powodzenia! 🎉**

