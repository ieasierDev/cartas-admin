import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { blogPostCreateSchema } from '../lib/shared';
import type { BlogPost } from 'cartas-shared';

interface BlogForm {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  published: boolean;
}

const EMPTY_FORM: BlogForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImageUrl: '',
  published: false,
};

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState<BlogForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString('pt-BR');

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      setPosts(await api.listBlogPosts());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar artigos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPosts();
  }, []);

  const handleEdit = (post: BlogPost) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImageUrl: post.coverImageUrl ?? '',
      published: post.published,
    });
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const parsed = blogPostCreateSchema.safeParse({
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      content: form.content,
      coverImageUrl: form.coverImageUrl || undefined,
      published: form.published,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Dados inválidos');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await api.updateBlogPost(editingId, parsed.data);
      } else {
        await api.createBlogPost(parsed.data);
      }
      setEditingId(null);
      setForm(EMPTY_FORM);
      await fetchPosts();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erro ao salvar artigo');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Excluir o artigo "${title}"?`)) return;
    try {
      await api.deleteBlogPost(id);
      await fetchPosts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir artigo');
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
          onClick={() => void fetchPosts()}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Blog</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {editingId ? 'Editar artigo' : 'Novo artigo'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm text-gray-700">
            Título
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Slug (URL amigável)
            <input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="como-escrever-uma-carta"
              required
            />
          </label>
          <label className="block text-sm text-gray-700 md:col-span-2">
            Resumo
            <input
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700 md:col-span-2">
            Conteúdo
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              rows={8}
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            URL da imagem de capa (opcional)
            <input
              value={form.coverImageUrl}
              onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="https://..."
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
            />
            Publicado
          </label>
        </div>
        {formError && <p className="text-red-600 text-sm mt-4">{formError}</p>}
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            {editingId ? 'Salvar alterações' : 'Criar artigo'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleNew}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
            >
              Novo artigo
            </button>
          )}
        </div>
      </form>

      {posts.length === 0 ? (
        <p className="text-gray-600">Nenhum artigo publicado ainda.</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Publicado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criado em</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{post.title}</td>
                  <td className="px-6 py-4 font-mono text-gray-900">{post.slug}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        post.published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {post.published ? 'Sim' : 'Não'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{formatDate(post.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(post)}
                        className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(post.id, post.title)}
                        className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
