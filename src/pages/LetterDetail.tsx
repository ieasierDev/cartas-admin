import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import type { Letter } from 'cartas-shared';
import { letterStatusLabel, writingModeLabel, deliveryModeLabel } from '../lib/labels';
import { sentimentLabel, suggestColorForSentiment } from '../lib/shared';

export default function LetterDetail() {
  const { id } = useParams<{ id: string }>();
  // A API de admin inclui o usuário da conta (nome/e-mail) junto com a carta.
  const [letter, setLetter] = useState<(Letter & { user?: { id: string; name: string; email: string } }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLetter = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getLetter(id);
      setLetter(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar carta');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLetter();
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
          onClick={fetchLetter}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!letter) {
    return (
      <div className="p-6 text-center text-gray-600">
        Carta não encontrada.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <Link
          to="/cartas"
          className="text-indigo-600 hover:text-indigo-800 font-medium"
        >
          ← Voltar para cartas
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{letter.title}</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Destinatário</dt>
              <dd className="mt-1 text-gray-900">{letter.recipientName}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Remetente (visível só para a equipe)</dt>
              <dd className="mt-1 text-gray-900">
                {letter.isAnonymous ? (
                  <>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                      Anônima para o destinatário
                    </span>
                    <span className="block mt-1 text-sm text-gray-600">
                      Conta: {letter.user?.name ?? '—'}{letter.user?.email ? ` (${letter.user.email})` : ''}
                    </span>
                  </>
                ) : (
                  letter.senderName ?? letter.user?.name ?? '—'
                )}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Relação</dt>
              <dd className="mt-1 text-gray-900">{letter.recipientRelation}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Tema</dt>
              <dd className="mt-1 text-gray-900">{letter.theme}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Sentimento</dt>
              <dd className="mt-1">
                <span
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: `${suggestColorForSentiment(letter.sentiment)}20`,
                    color: suggestColorForSentiment(letter.sentiment),
                  }}
                >
                  {sentimentLabel(letter.sentiment)}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Tom</dt>
              <dd className="mt-1 text-gray-900">{letter.tone}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Modo de escrita</dt>
              <dd className="mt-1 text-gray-900">{writingModeLabel(letter.writingMode)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Modo de entrega</dt>
              <dd className="mt-1 text-gray-900">{deliveryModeLabel(letter.deliveryMode)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Status</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${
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
              </dd>
            </div>
          </dl>
        </div>

        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Conteúdo</h3>
          <div className="prose prose-gray max-w-none whitespace-pre-wrap text-gray-900">
            {letter.content}
          </div>
        </div>

        <div className="p-6 bg-gray-50">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-medium text-gray-500">ID</dt>
              <dd className="mt-1 font-mono text-gray-900">{shortId(letter.id)}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Criada em</dt>
              <dd className="mt-1 text-gray-900">{formatDate(letter.createdAt)}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Atualizada em</dt>
              <dd className="mt-1 text-gray-900">{formatDate(letter.updatedAt)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
