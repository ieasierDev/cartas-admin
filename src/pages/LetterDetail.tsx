import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import type { Letter, Rsvp, InvitationGuest } from 'cartas-shared';
import { letterStatusLabel, writingModeLabel, deliveryModeLabel, kindLabel, guestStatusLabel } from '../lib/labels';
import { sentimentLabel, suggestColorForSentiment, colorHex, colorLabel, fontByKey, fontLabel } from '../lib/shared';

export default function LetterDetail() {
  const { id } = useParams<{ id: string }>();
  // A API de admin inclui o usuário da conta (nome/e-mail) junto com a carta.
  const [letter, setLetter] = useState<(Letter & { user?: { id: string; name: string; email: string }; rsvps?: Rsvp[]; guests?: InvitationGuest[]; guestCount?: number }) | null>(null);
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
      setError(err instanceof Error ? err.message : 'Erro ao carregar correspondência');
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
        Correspondência não encontrada.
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
          ← Voltar para cartas e convites
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{letter.title}</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Tipo</dt>
              <dd className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${letter.kind === 'invitation' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'}`}>
                  {kindLabel(letter.kind)}
                </span>
              </dd>
            </div>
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
            <div>
              <dt className="text-sm font-medium text-gray-500">Cor do cartão</dt>
              <dd className="mt-1 inline-flex items-center gap-2 text-gray-900">
                <span className="inline-block h-5 w-5 rounded-full border border-gray-300" style={{ backgroundColor: colorHex(letter.cardColor) }} />
                {letter.cardColor ? colorLabel(letter.cardColor) : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Cor do envelope</dt>
              <dd className="mt-1 inline-flex items-center gap-2 text-gray-900">
                <span className="inline-block h-5 w-5 rounded-full border border-gray-300" style={{ backgroundColor: colorHex(letter.envelopeColor) }} />
                {letter.envelopeColor ? colorLabel(letter.envelopeColor) : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Fonte</dt>
              <dd className="mt-1 text-gray-900">
                {letter.fontFamily ? (
                  <span style={{ fontFamily: fontByKey(letter.fontFamily)?.cssFamily }}>
                    {fontLabel(letter.fontFamily)}
                  </span>
                ) : '—'}
              </dd>
            </div>
          </dl>
        </div>


        {letter.kind === 'invitation' && (
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Evento</h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Título do evento</dt>
                <dd className="mt-1 text-gray-900">{letter.eventTitle ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Data e hora</dt>
                <dd className="mt-1 text-gray-900">{letter.eventDate ? formatDate(letter.eventDate) : '—'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Local</dt>
                <dd className="mt-1 text-gray-900">{letter.eventLocation ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Anfitriões</dt>
                <dd className="mt-1 text-gray-900">{letter.eventHosts ?? '—'}</dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-sm font-medium text-gray-500">Link público de confirmação (RSVP)</dt>
                <dd className="mt-1 font-mono text-sm text-gray-900 break-all">
                  {letter.rsvpToken ? `/convite/${letter.rsvpToken}` : '—'}
                </dd>
              </div>
            </dl>
          </div>
        )}

        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Conteúdo</h3>
          <div className="prose prose-gray max-w-none whitespace-pre-wrap text-gray-900">
            {letter.content}
          </div>
        </div>


        {letter.kind === 'invitation' && (() => {
          const rsvps = letter.rsvps ?? [];
          const confirmed = rsvps.filter((r) => r.attending);
          const declined = rsvps.filter((r) => !r.attending);
          const totalPeople = confirmed.reduce((sum, r) => sum + 1 + (r.companions ?? 0), 0);
          return (
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Confirmações de presença</h3>
              <p className="text-sm text-gray-700 mb-4">
                {confirmed.length} confirmado{confirmed.length !== 1 ? 's' : ''} · {declined.length} não {declined.length === 1 ? 'vai' : 'vão'} · {totalPeople} pessoa{totalPeople !== 1 ? 's' : ''} no total (incluindo acompanhantes)
              </p>
              {rsvps.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhuma confirmação recebida ainda.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {rsvps.map((rsvp) => (
                    <li key={rsvp.id} className="py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-gray-900">{rsvp.guestName}</span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${rsvp.attending ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {rsvp.attending ? 'Sim, vai' : 'Não vai'}
                        </span>
                        <span className="text-sm text-gray-600">
                          {rsvp.companions ?? 0} acompanhante{(rsvp.companions ?? 0) !== 1 ? 's' : ''}
                        </span>
                        <span className="text-sm text-gray-500">{formatDate(rsvp.createdAt)}</span>
                      </div>
                      {rsvp.message && <p className="mt-1 text-sm text-gray-700">{rsvp.message}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })()}

        {letter.kind === 'invitation' && (() => {
          const guests = letter.guests ?? [];
          const confirmed = guests.filter((g) => g.status === 'confirmed');
          const declined = guests.filter((g) => g.status === 'declined');
          const pending = guests.filter((g) => g.status === 'pending');
          return (
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Lista de convidados</h3>
              <p className="text-sm text-gray-700 mb-4">
                {guests.length} convidado{guests.length !== 1 ? 's' : ''} · {confirmed.length} confirmado{confirmed.length !== 1 ? 's' : ''} · {declined.length} não {declined.length === 1 ? 'vai' : 'vão'} · {pending.length} pendente{pending.length !== 1 ? 's' : ''}
              </p>
              {guests.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhum convidado importado ainda.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {guests.map((guest) => (
                    <li key={guest.id} className="py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-gray-900">{guest.name}</span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${guest.status === 'confirmed' ? 'bg-green-100 text-green-800' : guest.status === 'declined' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                          {guestStatusLabel(guest.status)}
                        </span>
                        <span className="text-sm text-gray-600">
                          {guest.status === 'confirmed'
                            ? `${guest.companions} acompanhante${guest.companions !== 1 ? 's' : ''}`
                            : `pode levar ${guest.companionsAllowed}`}
                        </span>
                        {guest.respondedAt && (
                          <span className="text-sm text-gray-500">{formatDate(guest.respondedAt)}</span>
                        )}
                      </div>
                      {(guest.email || guest.phone) && (
                        <p className="mt-1 text-sm text-gray-600">
                          {[guest.email, guest.phone].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {guest.message && <p className="mt-1 text-sm text-gray-700">{guest.message}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })()}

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
