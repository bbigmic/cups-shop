import { prisma } from '@/lib/prisma';
import UsersManager from '@/components/UsersManager';

export const dynamic = 'force-dynamic';

async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: {
          select: { orders: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Zarządzanie Użytkownikami
      </h1>
      <UsersManager initialUsers={users} />
    </div>
  );
}

