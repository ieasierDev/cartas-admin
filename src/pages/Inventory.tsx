import { useEffect, useState } from 'react';
import { api, formatBRL } from '../lib/api';
import { productCreateSchema } from '../lib/shared';
import type { Product, ProductCategory } from 'cartas-shared';

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: 'organizador', label: 'Organizador' },
  { value: 'caixa_correio', label: 'Caixa de correio' },
  { value: 'papelaria', label: 'Papelaria' },
  { value: 'album', label: 'Álbum' },
  { value: 'selo', label: 'Selo' },
  { value: 'outros', label: 'Outros' },
];

const CATEGORY_LABEL: Record<ProductCategory, string> = {
  organizador: 'Organizador',
  caixa_correio: 'Caixa de correio',
  papelaria: 'Papelaria',
  album: 'Álbum',
  selo: 'Selo',
  outros: 'Outros',
};

interface ProductForm {
  name: string;
  description: string;
  priceReais: string;
  stock: string;
  minStock: string;
  category: ProductCategory;
  isActive: boolean;
}

const EMPTY_FORM: ProductForm = {
  name: '',
  description: '',
  priceReais: '',
  stock: '',
  minStock: '',
  category: 'organizador',
  isActive: true,
};

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [stockInputs, setStockInputs] = useState<Record<string, string>>({});

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      setProducts(await api.listProducts());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchProducts();
  }, []);

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      priceReais: (product.priceCents / 100).toFixed(2).replace('.', ','),
      stock: String(product.stock),
      minStock: String(product.minStock),
      category: product.category,
      isActive: product.isActive,
    });
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const priceCents = Math.round(Number(form.priceReais.replace(',', '.')) * 100);
    const parsed = productCreateSchema.safeParse({
      name: form.name,
      description: form.description,
      priceCents,
      stock: Number(form.stock),
      minStock: Number(form.minStock),
      category: form.category,
      isActive: form.isActive,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Dados inválidos');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await api.updateProduct(editingId, parsed.data);
      } else {
        await api.createProduct(parsed.data);
      }
      setEditingId(null);
      setForm(EMPTY_FORM);
      await fetchProducts();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erro ao salvar produto');
    } finally {
      setSaving(false);
    }
  };

  const handleAdjustStock = async (id: string) => {
    const value = Number(stockInputs[id]);
    if (!Number.isInteger(value) || value < 0) {
      setError('Informe um estoque válido (número inteiro maior ou igual a zero).');
      return;
    }
    try {
      await api.adjustStock(id, value);
      setStockInputs((prev) => ({ ...prev, [id]: '' }));
      await fetchProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao ajustar estoque');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Excluir o produto "${name}"?`)) return;
    try {
      await api.deleteProduct(id);
      await fetchProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir produto');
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
          onClick={() => void fetchProducts()}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Estoque da loja</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {editingId ? 'Editar produto' : 'Novo produto'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm text-gray-700">
            Nome
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Categoria
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ProductCategory })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2 bg-white"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-gray-700 md:col-span-2">
            Descrição
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              rows={2}
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Preço (R$)
            <input
              value={form.priceReais}
              onChange={(e) => setForm({ ...form, priceReais: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Estoque
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Estoque mínimo
            <input
              type="number"
              min={0}
              value={form.minStock}
              onChange={(e) => setForm({ ...form, minStock: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            Ativo
          </label>
        </div>
        {formError && <p className="text-red-600 text-sm mt-4">{formError}</p>}
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            {editingId ? 'Salvar alterações' : 'Criar produto'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
            >
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      {products.length === 0 ? (
        <p className="text-gray-600">Nenhum produto cadastrado.</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estoque</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mínimo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ativo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ajustar estoque</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => {
                const belowMin = product.stock <= product.minStock;
                return (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 text-gray-900">{CATEGORY_LABEL[product.category]}</td>
                    <td className="px-6 py-4 text-gray-900">{formatBRL(product.priceCents)}</td>
                    <td className={`px-6 py-4 ${belowMin ? 'text-red-600 font-bold' : 'text-gray-900'}`}>
                      {product.stock}
                      {belowMin && (
                        <span className="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                          abaixo do mínimo
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-900">{product.minStock}</td>
                    <td className="px-6 py-4 text-gray-900">{product.isActive ? 'Sim' : 'Não'}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min={0}
                          value={stockInputs[product.id] ?? ''}
                          onChange={(e) =>
                            setStockInputs((prev) => ({ ...prev, [product.id]: e.target.value }))
                          }
                          placeholder={String(product.stock)}
                          className="w-20 border border-gray-300 rounded px-2 py-1"
                        />
                        <button
                          type="button"
                          onClick={() => void handleAdjustStock(product.id)}
                          className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700"
                        >
                          Ajustar
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(product.id, product.name)}
                          className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
