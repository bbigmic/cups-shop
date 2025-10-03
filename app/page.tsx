import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { prisma } from '@/lib/prisma';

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

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Witaj w CupShop! ☕
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Odkryj nasze wyjątkowe napoje. Każda filiżanka to nowe doświadczenie smakowe.
          </p>
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Nasze Produkty
          </h2>
          
          {products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                Brak produktów w ofercie
              </p>
              <p className="text-gray-500 dark:text-gray-500">
                Sprawdź ponownie wkrótce lub skontaktuj się z administratorem.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition animate-slide-up">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Najwyższa Jakość
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tylko najlepsze składniki w naszych produktach
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Szybka Dostawa
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Twoje zamówienie dotrze błyskawicznie
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl mb-4">💯</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              100% Satysfakcja
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Gwarancja zwrotu pieniędzy jeśli nie jesteś zadowolony
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

