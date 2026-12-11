import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, formatBRL } from '../lib/api';
import type { Order } from 'cartas-shared';
import { orderStatusLabel } from '../lib/labels';

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getOrder(id);
      setOrder(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar pedido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const shortId = (id: string) => id.slice(0, 8);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Carregando...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={fetchOrder}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6 text-center text-gray-600">
        Pedido não encontrado.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <Link
          to="/pedidos"
          className="text-indigo-600 hover:text-indigo-800 font-medium"
        >
          ← Voltar para pedidos
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Pedido #{shortId(order.id)}</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <dl className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">ID</dt>
              <dd className="mt-1 font-mono text-gray-900">{shortId(order.id)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Status</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${
                    order.status === 'paid'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : order.status === 'failed'
                      ? 'bg-red-100 text-red-800'
                      : order.status === 'refunded'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {orderStatusLabel(order.status)}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Total</dt>
              <dd className="mt-1 text-gray-900 font-semibold">{formatBRL(order.totalCents)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Data</dt>
              <dd className="mt-1 text-gray-900">{formatDate(order.createdAt)}</dd>
            </div>
          </dl>
        </div>

        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Itens do pedido</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nome
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantidade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preço unitário
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subtotal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {order.items.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 text-gray-900 capitalize">{item.type}</td>
                    <td className="px-6 py-4 text-gray-900">{item.quantity}</td>
                    <td className="px-6 py-4 text-gray-900">{formatBRL(item.unitPriceCents)}</td>
                    <td className="px-6 py-4 text-gray-900 font-medium">
                      {formatBRL(item.unitPriceCents * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {(order.stripeSessionId || order.stripePaymentIntentId) && (
          <div className="p-6 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações de pagamento (Stripe)</h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {order.stripeSessionId && (
                <>
                  <dt className="font-medium text-gray-500">Session ID</dt>
                  <dd className="font-mono text-gray-900 break-all">{order.stripeSessionId}</dd>
                </>
              )}
              {order.stripePaymentIntentId && (
                <>
                  <dt className="font-medium text-gray-500">Payment Intent ID</dt>
                  <dd className="font-mono text-gray-900 break-all">{order.stripePaymentIntentId}</dd>
                </>
              )}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
