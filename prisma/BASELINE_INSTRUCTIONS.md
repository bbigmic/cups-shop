# 🔧 Baseline istniejącej bazy danych

## Problem:
Dostałeś błąd: "P3005: The database schema is not empty"

To oznacza, że tabele już istnieją w bazie (utworzone ręcznie przez SQL), ale Prisma Migrate nie wie o tym.

## Rozwiązanie: Baseline

Baseline mówi Prisma: "Ta migracja jest już zastosowana, pomiń ją".

### Krok 1: Połącz się z bazą produkcyjną lokalnie

Ustaw `DATABASE_URL` na swoją produkcyjną bazę PostgreSQL:

```bash
# Linux/Mac
export DATABASE_URL="postgresql://user:pass@host:5432/db"

# Windows
set DATABASE_URL=postgresql://user:pass@host:5432/db
```

### Krok 2: Uruchom baseline

```bash
npx prisma migrate resolve --applied 20250101000000_init
```

To oznacza migrację `20250101000000_init` jako już zastosowaną.

### Krok 3: Zweryfikuj

```bash
npx prisma migrate status
```

Powinno pokazać: "Database schema is up to date!"

### Krok 4: Przywróć build script (opcjonalnie)

W `package.json` zmień z powrotem:

```json
"build": "prisma generate && prisma migrate deploy && next build"
```

### Krok 5: Redeploy na Vercel

```bash
git push
```

---

## 📋 Kiedy używać którego podejścia?

### Bez automatycznych migracji (aktualne rozwiązanie):
✅ Prostsze - mniej punktów awarii  
✅ Masz pełną kontrolę  
✅ Migracje uruchamiasz ręcznie  
❌ Musisz pamiętać o ręcznym uruchomieniu SQL przy zmianach

### Z automatycznymi migracjami (baseline):
✅ Automatyczne przy każdym deploy  
✅ Lepsze dla teamów  
✅ Historia zmian w Git  
❌ Wymaga baseline przy pierwszym deploy

---

## 💡 Rekomendacja:

Dla małych projektów (jak CupShop): **Bez automatycznych migracji**  
Dla większych projektów/teamów: **Z migracjami + baseline**

---

## 🆘 Jeśli coś pójdzie nie tak:

### Opcja nuklearna - zacznij od nowa:

1. **Usuń wszystkie tabele:**
```sql
DROP TABLE IF EXISTS "OrderItem" CASCADE;
DROP TABLE IF EXISTS "Order" CASCADE;
DROP TABLE IF EXISTS "Product" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;
```

2. **Uruchom ponownie:**
```bash
npx prisma migrate deploy
```

3. **Wypełnij danymi:**
Uruchom `seed.sql` w SQL editorze.

---

**Wybierz rozwiązanie, które jest dla Ciebie wygodniejsze!** 🎯

