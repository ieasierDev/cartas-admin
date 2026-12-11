import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import type { User, Role, Paginated } from 'cartas-shared';
import { roleLabel } from '../lib/labels';

const ROLE_OPTIONS: { value: '' | Role; label: string }[] = [
  { value: '', label: 'Todos os papéis' },
  { value: 'customer', label: 'Cliente' },
  { value: 'operator', label: 'Operador' },
  { value: 'admin', label: 'Administrador' },
];

const ROLE_BADGE: Record<Role, string> = {
  customer: 'bg-gray-100 text-gray-800',
  operator: 'bg-blue-100 text-blue-800',
  admin: 'bg-indigo-100 text-indigo-800',
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<'' | Role>('');

  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString('pt-BR');

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const params: { role?: Role; page?: number } = { page };
      if (roleFilter) params.role = roleFilter;
      const data: Paginated<User> = await api.listUsers(params);
      setUsers(data.data);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, roleFilter]);

  const handleRoleChange = async (user: User, newRole: Role) => {
    if (newRole === user.role) return;
    if (
      !window.confirm(
        `Alterar o papel de ${user.name} (${user.email}) de "${roleLabel(user.role)}" para "${roleLabel(newRole)}"? A troca é imediata.`,
      )
    ) {
      await fetchUsers();
      return;
    }
    try {
      await api.updateUserRole(user.id, newRole);
      await fetchUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao alterar papel');
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Carregando...</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          type="button"
          onClick={() => void fetchUsers()}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Usuários</h1>
      <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded px-3 py-2 mb-6">
        Apenas administradores acessam este painel. A troca de papel é imediata.
      </p>

      <div className="mb-4 flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          Papel
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value as '' | Role);
              setPage(1);
            }}
            className="border border-gray-300 rounded px-3 py-2 bg-white"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {users.length === 0 ? (
        <p className="text-gray-600">Nenhum usuário encontrado.</p>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">E-mail</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Papel</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criado em</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alterar papel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-gray-900">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${ROLE_BADGE[user.role]}`}>
                        {roleLabel(user.role)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{formatDate(user.createdAt)}</td>
                    <td className="px-6 py-4">
                      <select
                        value={user.role}
                        onChange={(e) => void handleRoleChange(user, e.target.value as Role)}
                        className="border border-gray-300 rounded px-3 py-1 bg-white text-sm"
                      >
                        <option value="customer">Cliente</option>
                        <option value="operator">Operador</option>
                        <option value="admin">Administrador</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-4 mt-4">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Anterior
            </button>
            <span className="text-sm text-gray-700">
              Página {page} de {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Próximo
            </button>
          </div>
        </>
      )}
    </div>
  );
}
