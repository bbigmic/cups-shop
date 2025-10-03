import { prisma } from '@/lib/prisma';
import ProductsManager from '@/components/ProductsManager';

export const dynamic = 'force-dynamic';

async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Zarządzanie Produktami
      </h1>
      <ProductsManager initialProducts={products} />
    </div>
  );
}

