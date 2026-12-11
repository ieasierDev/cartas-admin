import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatBRL, type DashboardStats } from '../lib/api';
import { letterStatusLabel, orderStatusLabel } from '../lib/labels';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getDashboard();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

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
          onClick={fetchDashboard}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-6 text-center text-gray-600">
        Nenhum dado disponível.
      </div>
    );
  }

  const shortId = (id: string) => id.slice(0, 8);

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Cartas enviadas</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{stats.lettersSent}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Receita</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{formatBRL(stats.revenueCents)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Fila de produção</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{stats.productionQueue}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Pedidos pendentes</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{stats.pendingOrders}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Pedidos recentes</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {stats.recentOrders.length === 0 ? (
              <div className="p-6 text-center text-gray-500">Nenhum registro ainda.</div>
            ) : (
              stats.recentOrders.map((order) => (
                <Link
                  key={order.id}
                  to={`/pedidos/${order.id}`}
                  className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">#{shortId(order.id)}</p>
                      <p className="text-sm text-gray-500">{formatBRL(order.totalCents)}</p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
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
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Cartas recentes</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {stats.recentLetters.length === 0 ? (
              <div className="p-6 text-center text-gray-500">Nenhum registro ainda.</div>
            ) : (
              stats.recentLetters.map((letter) => (
                <Link
                  key={letter.id}
                  to={`/cartas/${letter.id}`}
                  className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{letter.title}</p>
                      <p className="text-sm text-gray-500">{letter.recipientName}</p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        letter.status === 'sent' || letter.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : letter.status === 'in_production'
                          ? 'bg-blue-100 text-blue-800'
                          : letter.status === 'paid'
                          ? 'bg-indigo-100 text-indigo-800'
                          : letter.status === 'ready'
                          ? 'bg-yellow-100 text-yellow-800'
                          : letter.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {letterStatusLabel(letter.status)}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
