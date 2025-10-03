import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cupshop.pl' },
    update: {},
    create: {
      email: 'admin@cupshop.pl',
      name: 'Administrator',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Stworzono administratora:', admin.email);

  // Create sample products - 3 drinks
  const products = [
    {
      name: 'Kawa Espresso',
      description: 'Intensywna i aromatyczna kawa espresso z najlepszych ziaren arabiki. Idealna na start dnia!',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800',
      stock: 50,
    },
    {
      name: 'Herbata Zielona',
      description: 'Delikatna herbata zielona z nutą jaśminu. Bogata w antyoksydanty, orzeźwiająca i zdrowa.',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800',
      stock: 75,
    },
    {
      name: 'Shake Czekoladowy',
      description: 'Kremowy shake czekoladowy z belgijskiej czekolady. Rozkosz dla podniebienia!',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800',
      stock: 30,
    },
  ];

  // Check if products already exist
  const existingProducts = await prisma.product.count();
  
  if (existingProducts === 0) {
    await prisma.product.createMany({
      data: products,
    });
    console.log('✅ Stworzono 3 produkty napojów');
  } else {
    console.log('ℹ️  Produkty już istnieją w bazie danych');
  }

  // Create sample user
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@test.pl' },
    update: {},
    create: {
      email: 'user@test.pl',
      name: 'Jan Kowalski',
      password: userPassword,
      role: 'USER',
    },
  });

  console.log('✅ Stworzono użytkownika testowego:', user.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

