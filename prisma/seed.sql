-- ==========================================
-- CupShop - Seed Data for PostgreSQL
-- ==========================================
-- Ten plik zawiera początkowe dane dla aplikacji
-- Uruchom go PO utworzeniu tabel (migration.sql)
-- ==========================================

-- Najpierw wyczyść istniejące dane (opcjonalnie)
-- TRUNCATE TABLE "OrderItem", "Order", "Product", "User" CASCADE;

-- ==========================================
-- UŻYTKOWNICY
-- ==========================================

-- Administrator
-- Email: admin@cupshop.pl
-- Hasło: admin123
INSERT INTO "User" ("id", "email", "name", "password", "role", "createdAt", "updatedAt")
VALUES (
    'admin_001',
    'admin@cupshop.pl',
    'Administrator',
    '$2a$10$YQnE6YOQVQlY1y6jfxKzKeTCKvH5x5fXxFmXvGqJZy5qKLtLJ8YZO',
    'ADMIN',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- Użytkownik testowy
-- Email: user@test.pl
-- Hasło: user123
INSERT INTO "User" ("id", "email", "name", "password", "role", "createdAt", "updatedAt")
VALUES (
    'user_001',
    'user@test.pl',
    'Jan Kowalski',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'USER',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- Dodatkowy użytkownik testowy
-- Email: anna@test.pl
-- Hasło: anna123
INSERT INTO "User" ("id", "email", "name", "password", "role", "createdAt", "updatedAt")
VALUES (
    'user_002',
    'anna@test.pl',
    'Anna Nowak',
    '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa',
    'USER',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- ==========================================
-- PRODUKTY - 3 napoje
-- ==========================================

-- Produkt 1: Kawa Espresso
INSERT INTO "Product" ("id", "name", "description", "price", "image", "stock", "createdAt", "updatedAt")
VALUES (
    'product_001',
    'Kawa Espresso',
    'Intensywna i aromatyczna kawa espresso z najlepszych ziaren arabiki. Idealna na start dnia! Bogata w smak, z orzechowymi nutami i lekką goryczką.',
    12.99,
    'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800',
    50,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- Produkt 2: Herbata Zielona
INSERT INTO "Product" ("id", "name", "description", "price", "image", "stock", "createdAt", "updatedAt")
VALUES (
    'product_002',
    'Herbata Zielona',
    'Delikatna herbata zielona z nutą jaśminu. Bogata w antyoksydanty, orzeźwiająca i zdrowa. Idealna o każdej porze dnia.',
    9.99,
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800',
    75,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- Produkt 3: Shake Czekoladowy
INSERT INTO "Product" ("id", "name", "description", "price", "image", "stock", "createdAt", "updatedAt")
VALUES (
    'product_003',
    'Shake Czekoladowy',
    'Kremowy shake czekoladowy z belgijskiej czekolady. Rozkosz dla podniebienia! Gęsty, słodki i absolutnie pyszny.',
    15.99,
    'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800',
    30,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
) ON CONFLICT ("id") DO NOTHING;

-- ==========================================
-- OPCJONALNIE: Przykładowe zamówienie
-- ==========================================

-- Zamówienie testowe dla użytkownika Anna
INSERT INTO "Order" ("id", "userId", "status", "total", "createdAt", "updatedAt")
VALUES (
    'order_001',
    'user_002',
    'DELIVERED',
    22.98,
    CURRENT_TIMESTAMP - INTERVAL '2 days',
    CURRENT_TIMESTAMP - INTERVAL '1 day'
) ON CONFLICT ("id") DO NOTHING;

-- Pozycje zamówienia
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity", "price", "createdAt")
VALUES (
    'orderitem_001',
    'order_001',
    'product_001',
    1,
    12.99,
    CURRENT_TIMESTAMP - INTERVAL '2 days'
) ON CONFLICT ("id") DO NOTHING;

INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity", "price", "createdAt")
VALUES (
    'orderitem_002',
    'order_001',
    'product_002',
    1,
    9.99,
    CURRENT_TIMESTAMP - INTERVAL '2 days'
) ON CONFLICT ("id") DO NOTHING;

-- ==========================================
-- WERYFIKACJA
-- ==========================================

-- Sprawdź ile rekordów zostało dodanych
SELECT 'Users' AS table_name, COUNT(*) AS count FROM "User"
UNION ALL
SELECT 'Products', COUNT(*) FROM "Product"
UNION ALL
SELECT 'Orders', COUNT(*) FROM "Order"
UNION ALL
SELECT 'OrderItems', COUNT(*) FROM "OrderItem";

-- ==========================================
-- PODSUMOWANIE
-- ==========================================
-- ✅ 3 użytkowników:
--    - admin@cupshop.pl (hasło: admin123) - ADMIN
--    - user@test.pl (hasło: user123) - USER
--    - anna@test.pl (hasło: anna123) - USER
--
-- ✅ 3 produkty:
--    - Kawa Espresso (12.99 zł)
--    - Herbata Zielona (9.99 zł)
--    - Shake Czekoladowy (15.99 zł)
--
-- ✅ 1 przykładowe zamówienie (opcjonalnie)
-- ==========================================

