import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import type { Letter, Paginated } from 'cartas-shared';
import {
  letterStatusLabel,
  writingModeLabel,
  deliveryModeLabel,
  kindLabel,
} from '../lib/labels';
import { sentimentLabel, suggestColorForSentiment, colorHex, colorLabel } from '../lib/shared';

type LetterStatus = Letter['status'];
type WritingMode = Letter['writingMode'];
type DeliveryMode = Letter['deliveryMode'];
type LetterKind = Letter['kind'];

const KIND_OPTIONS: { value: '' | LetterKind; label: string }[] = [
  { value: '', label: 'Todas' },
  { value: 'letter', label: 'Cartas' },
  { value: 'invitation', label: 'Convites' },
];

const STATUS_OPTIONS: { value: '' | LetterStatus; label: string }[] = [
  { value: '', label: 'Todos os status' },
  { value: 'draft', label: 'Rascunho' },
  { value: 'ready', label: 'Pronta' },
  { value: 'paid', label: 'Paga' },
  { value: 'in_production', label: 'Em produção' },
  { value: 'sent', label: 'Enviada' },
  { value: 'delivered', label: 'Entregue' },
  { value: 'cancelled', label: 'Cancelada' },
];

const WRITING_MODE_OPTIONS: { value: '' | WritingMode; label: string }[] = [
  { value: '', label: 'Todos os modos' },
  { value: 'ai', label: 'Totalmente por IA' },
  { value: 'hybrid', label: 'Híbrida (IA + texto próprio)' },
  { value: 'authorial', label: 'Autoral' },
];

const DELIVERY_MODE_OPTIONS: { value: '' | DeliveryMode; label: string }[] = [
  { value: '', label: 'Todos os modos' },
  { value: 'manual', label: 'Escrita à mão' },
  { value: 'digital', label: 'Digital' },
  { value: 'printed', label: 'Impressa + envelope' },
];

export default function Letters() {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [kindFilter, setKindFilter] = useState<'' | LetterKind>('');
  const [statusFilter, setStatusFilter] = useState<'' | LetterStatus>('');
  const [writingModeFilter, setWritingModeFilter] = useState<'' | WritingMode>('');
  const [deliveryModeFilter, setDeliveryModeFilter] = useState<'' | DeliveryMode>('');

  const fetchLetters = async () => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, string | number> = { page };
      if (kindFilter) params.kind = kindFilter;
      if (statusFilter) params.status = statusFilter;
      if (writingModeFilter) params.writingMode = writingModeFilter;
      if (deliveryModeFilter) params.deliveryMode = deliveryModeFilter;

      const data: Paginated<Letter> = await api.listLetters(params);
      setLetters(data.data);
      setTotal(data.total);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar correspondências');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLetters();
  }, [page, kindFilter, statusFilter, writingModeFilter, deliveryModeFilter]);

  const handleFilterChange = () => {
    setPage(1);
  };

  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString('pt-BR');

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
          onClick={fetchLetters}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Cartas e convites</h1>

      <div className="bg-white rounded-lg shadow p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-4 w-full sm:w-auto">
          <select
            value={kindFilter}
            onChange={(e) => {
              setKindFilter(e.target.value as '' | LetterKind);
              handleFilterChange();
            }}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Tipo de correspondência"
          >
            {KIND_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as '' | LetterStatus);
              handleFilterChange();
            }}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={writingModeFilter}
            onChange={(e) => {
              setWritingModeFilter(e.target.value as '' | WritingMode);
              handleFilterChange();
            }}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {WRITING_MODE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={deliveryModeFilter}
            onChange={(e) => {
              setDeliveryModeFilter(e.target.value as '' | DeliveryMode);
              handleFilterChange();
            }}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {DELIVERY_MODE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <span className="text-sm text-gray-500">
          {total} correspondência{total !== 1 ? 's' : ''} encontrada{total !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Título
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Destinatário
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Remetente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sentimento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cores (cartão/envelope)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Modo de escrita
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Modo de entrega
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                RSVPs
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Criada em
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {letters.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-6 py-12 text-center text-gray-500">
                  Nenhuma correspondência encontrada.
                </td>
              </tr>
            ) : (
              letters.map((letter) => (
                <tr key={letter.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Link
                      to={`/cartas/${letter.id}`}
                      className="font-medium text-gray-900 hover:text-indigo-600"
                    >
                      {letter.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${letter.kind === 'invitation' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'}`}>
                      {kindLabel(letter.kind)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{letter.recipientName}</td>
                  <td className="px-6 py-4 text-gray-900">
                    {letter.isAnonymous ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        Anônima
                      </span>
                    ) : (
                      letter.senderName ?? '—'
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${suggestColorForSentiment(letter.sentiment)}20`,
                        color: suggestColorForSentiment(letter.sentiment),
                      }}
                    >
                      {sentimentLabel(letter.sentiment)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    <div className="flex flex-col gap-1 text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="inline-block h-3.5 w-3.5 rounded-full border border-gray-300" style={{ backgroundColor: colorHex(letter.cardColor) }} />
                        Cartão: {letter.cardColor ? colorLabel(letter.cardColor) : '—'}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="inline-block h-3.5 w-3.5 rounded-full border border-gray-300" style={{ backgroundColor: colorHex(letter.envelopeColor) }} />
                        Envelope: {letter.envelopeColor ? colorLabel(letter.envelopeColor) : '—'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {writingModeLabel(letter.writingMode)}
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {deliveryModeLabel(letter.deliveryMode)}
                  </td>
                  <td className="px-6 py-4">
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
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {letter.kind === 'invitation' ? (letter.rsvpCount ?? 0) : '—'}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {formatDate(letter.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <span className="text-sm text-gray-700">
              Página {page} de {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Anterior
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Próximo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
