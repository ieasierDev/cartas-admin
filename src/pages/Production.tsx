import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import type { ProductionJob } from 'cartas-shared';
import { productionStatusLabel, deliveryModeLabel } from '../lib/labels';

type JobStatus = ProductionJob['status'];

const STATUS_OPTIONS: { value: '' | JobStatus; label: string }[] = [
  { value: '', label: 'Todos os status' },
  { value: 'queued', label: 'Na fila' },
  { value: 'processing', label: 'Em produção' },
  { value: 'done', label: 'Concluída' },
  { value: 'failed', label: 'Falhou' },
];

const STATUS_BADGE: Record<JobStatus, string> = {
  queued: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  done: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
};

export default function Production() {
  const [jobs, setJobs] = useState<ProductionJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'' | JobStatus>('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const shortId = (id: string) => id.slice(0, 8);
  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString('pt-BR');

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.listProductionJobs(statusFilter || undefined);
      setJobs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar a fila de produção');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleAdvance = async (id: string) => {
    setBusyId(id);
    try {
      await api.advanceProductionJob(id);
      await fetchJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao avançar o job');
    } finally {
      setBusyId(null);
    }
  };

  const handleRetry = async (id: string) => {
    setBusyId(id);
    try {
      await api.retryProductionJob(id);
      await fetchJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao retentar o job');
    } finally {
      setBusyId(null);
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
          onClick={() => void fetchJobs()}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Produção e expedição</h1>

      <div className="mb-4 flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          Status
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as '' | JobStatus)}
            className="border border-gray-300 rounded px-3 py-2 bg-white"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {jobs.length === 0 ? (
        <p className="text-gray-600">Nenhum job na fila.</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tentativas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Erro</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criada em</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-gray-900">#{shortId(job.id)}</td>
                  <td className="px-6 py-4">
                    <Link to={`/cartas/${job.letterId}`} className="text-indigo-600 hover:underline font-mono">
                      #{shortId(job.letterId)}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{deliveryModeLabel(job.mode)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${STATUS_BADGE[job.status]}`}>
                      {productionStatusLabel(job.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{job.attempts}</td>
                  <td className="px-6 py-4 text-gray-900">{job.error ?? '—'}</td>
                  <td className="px-6 py-4 text-gray-900">{formatDate(job.createdAt)}</td>
                  <td className="px-6 py-4">
                    {(job.status === 'queued' || job.status === 'processing') && (
                      <button
                        type="button"
                        disabled={busyId === job.id}
                        onClick={() => void handleAdvance(job.id)}
                        className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                      >
                        Avançar
                      </button>
                    )}
                    {job.status === 'failed' && (
                      <button
                        type="button"
                        disabled={busyId === job.id}
                        onClick={() => void handleRetry(job.id)}
                        className="px-3 py-1 text-sm bg-amber-600 text-white rounded hover:bg-amber-700 disabled:opacity-50"
                      >
                        Retentar
                      </button>
                    )}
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
