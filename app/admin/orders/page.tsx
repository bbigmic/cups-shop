import { prisma } from '@/lib/prisma';
import OrdersManager from '@/components/OrdersManager';

export const dynamic = 'force-dynamic';

async function getOrders() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        orderItems: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return orders;
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Zarządzanie Zamówieniami
      </h1>
      <OrdersManager initialOrders={orders} />
    </div>
  );
}

