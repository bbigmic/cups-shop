'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OrderData {
  id: string;
  userId: string;
  status: string;
  total: number;
  createdAt: Date;
  user: {
    id: string;
    email: string;
    name: string | null;
  };
  orderItems: Array<{
    id: string;
    quantity: number;
    price: number;
    product: {
      id: string;
      name: string;
      image: string;
    };
  }>;
}

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  PROCESSING: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  SHIPPED: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  DELIVERED: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const statusLabels = {
  PENDING: 'Oczekujące',
  PROCESSING: 'W realizacji',
  SHIPPED: 'Wysłane',
  DELIVERED: 'Dostarczone',
  CANCELLED: 'Anulowane',
};

export default function OrdersManager({
  initialOrders,
}: {
  initialOrders: OrderData[];
}) {
  const [orders, setOrders] = useState<OrderData[]>(initialOrders);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

  const toggleExpand = (orderId: string) => {
    const newExpanded = new Set(expandedOrders);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedOrders(newExpanded);
  };

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        setOrders(
          orders.map((o) =>
            o.id === orderId ? { ...o, status: newStatus } : o
          )
        );
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
        >
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Zamówienie #{order.id.slice(0, 8)}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[order.status as keyof typeof statusColors]
                    }`}
                  >
                    {statusLabels[order.status as keyof typeof statusLabels]}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Klient: {order.user.name || order.user.email}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Data: {new Date(order.createdAt).toLocaleDateString('pl-PL')}
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
                  Suma: {order.total.toFixed(2)} zł
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="PENDING">Oczekujące</option>
                  <option value="PROCESSING">W realizacji</option>
                  <option value="SHIPPED">Wysłane</option>
                  <option value="DELIVERED">Dostarczone</option>
                  <option value="CANCELLED">Anulowane</option>
                </select>

                <button
                  onClick={() => toggleExpand(order.id)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                >
                  {expandedOrders.has(order.id) ? (
                    <ChevronUp className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {expandedOrders.has(order.id) && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                  Produkty:
                </h4>
                <div className="space-y-3">
                  {order.orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.product.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          × {item.quantity}
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {(item.price * item.quantity).toFixed(2)} zł
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

