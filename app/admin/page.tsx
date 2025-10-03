import { prisma } from '@/lib/prisma';
import { Package, Users, ShoppingBag, DollarSign } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getStats() {
  try {
    const [productsCount, usersCount, ordersCount, totalRevenue] = await Promise.all([
      prisma.product.count(),
      prisma.user.count(),
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: { total: true },
      }),
    ]);

    return {
      productsCount,
      usersCount,
      ordersCount,
      totalRevenue: totalRevenue._sum.total || 0,
    };
  } catch (error) {
    console.error('Error fetching stats:', error);
    return {
      productsCount: 0,
      usersCount: 0,
      ordersCount: 0,
      totalRevenue: 0,
    };
  }
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      title: 'Produkty',
      value: stats.productsCount,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Użytkownicy',
      value: stats.usersCount,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      title: 'Zamówienia',
      value: stats.ordersCount,
      icon: ShoppingBag,
      color: 'bg-purple-500',
    },
    {
      title: 'Przychód',
      value: `${stats.totalRevenue.toFixed(2)} zł`,
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Panel Administracyjny
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                  {card.title}
                </h3>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Witaj w panelu administracyjnym! 👋
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Tutaj możesz zarządzać produktami, użytkownikami i zamówieniami. Użyj nawigacji powyżej, aby przejść do odpowiedniej sekcji.
        </p>
      </div>
    </div>
  );
}

