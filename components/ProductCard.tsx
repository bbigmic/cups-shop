'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { ShoppingCart, Package } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleOrder = async () => {
    if (!session) {
      setMessage('Zaloguj się, aby złożyć zamówienie');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Zamówienie złożone pomyślnie!');
      } else {
        setMessage(`❌ ${data.error || 'Błąd podczas składania zamówienia'}`);
      }
    } catch (error) {
      setMessage('❌ Wystąpił błąd podczas składania zamówienia');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 bg-gradient-to-br from-primary-100 to-primary-200">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {product.name}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-primary-600">
            {product.price.toFixed(2)} zł
          </span>
          
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <Package className="w-4 h-4" />
            <span>Dostępne: {product.stock}</span>
          </div>
        </div>
        
        <button
          onClick={handleOrder}
          disabled={loading || product.stock === 0}
          className={`w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition-all ${
            product.stock === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700 active:scale-95'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>
            {loading ? 'Zamawianie...' : product.stock === 0 ? 'Brak w magazynie' : 'Zamów teraz'}
          </span>
        </button>
        
        {message && (
          <div className={`mt-3 p-2 rounded-lg text-center text-sm ${
            message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

