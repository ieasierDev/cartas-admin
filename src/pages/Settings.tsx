import { useEffect, useState } from 'react';
import { api, formatBRL } from '../lib/api';
import { LETTER_PRICES, INVITATION_PRICES } from '../lib/shared';
import type { AdminSettings } from '../lib/api';

export default function Settings() {
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [priceDigital, setPriceDigital] = useState('');
  const [pricePrinted, setPricePrinted] = useState('');
  const [priceManual, setPriceManual] = useState('');
  const [invPriceDigital, setInvPriceDigital] = useState('');
  const [invPricePrinted, setInvPricePrinted] = useState('');
  const [invPriceManual, setInvPriceManual] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getSettings();
      setSettings(data);
      setCompanyName(data.companyName);
      setContactEmail(data.contactEmail);
      setPriceDigital((data.letterPrices.digital / 100).toFixed(2).replace('.', ','));
      setPricePrinted((data.letterPrices.printed / 100).toFixed(2).replace('.', ','));
      setPriceManual((data.letterPrices.manual / 100).toFixed(2).replace('.', ','));
      const invitationPrices = data.invitationPrices ?? INVITATION_PRICES;
      setInvPriceDigital((invitationPrices.digital / 100).toFixed(2).replace('.', ','));
      setInvPricePrinted((invitationPrices.printed / 100).toFixed(2).replace('.', ','));
      setInvPriceManual((invitationPrices.manual / 100).toFixed(2).replace('.', ','));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar configurações');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const toCents = (value: string) => Math.round(Number(value.replace(',', '.')) * 100);
    const letterPrices = {
      digital: toCents(priceDigital),
      printed: toCents(pricePrinted),
      manual: toCents(priceManual),
    };
    const invitationPrices = {
      digital: toCents(invPriceDigital),
      printed: toCents(invPricePrinted),
      manual: toCents(invPriceManual),
    };
    if ([...Object.values(letterPrices), ...Object.values(invitationPrices)].some((v) => !Number.isFinite(v) || v < 0)) {
      setError('Informe preços válidos (números maiores ou iguais a zero).');
      return;
    }
    setSaving(true);
    try {
      const data = await api.updateSettings({ companyName, contactEmail, letterPrices, invitationPrices });
      setSettings(data);
      setSuccess('Configurações salvas.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar configurações');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Carregando...</div>;
  }

  if (error && !settings) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          type="button"
          onClick={() => void fetchSettings()}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Configurações</h1>

      {settings && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Empresa (tenant)</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Nome</dt>
              <dd className="mt-1 text-gray-900">{settings.tenant.name}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Slug</dt>
              <dd className="mt-1 font-mono text-gray-900">{settings.tenant.slug}</dd>
            </div>
          </dl>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Dados da empresa e preços</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm text-gray-700">
            Nome da empresa
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            E-mail de contato
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </label>
          <label className="block text-sm text-gray-700">
            Preço da carta digital (R$)
            <input
              value={priceDigital}
              onChange={(e) => setPriceDigital(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(LETTER_PRICES.digital)}
            </span>
          </label>
          <label className="block text-sm text-gray-700">
            Preço da carta impressa (R$)
            <input
              value={pricePrinted}
              onChange={(e) => setPricePrinted(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(LETTER_PRICES.printed)}
            </span>
          </label>
          <label className="block text-sm text-gray-700">
            Preço da carta escrita à mão (R$)
            <input
              value={priceManual}
              onChange={(e) => setPriceManual(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(LETTER_PRICES.manual)}
            </span>
          </label>
          <label className="block text-sm text-gray-700">
            Preço do convite digital (R$)
            <input
              value={invPriceDigital}
              onChange={(e) => setInvPriceDigital(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(INVITATION_PRICES.digital)}
            </span>
          </label>
          <label className="block text-sm text-gray-700">
            Preço do convite impresso (R$)
            <input
              value={invPricePrinted}
              onChange={(e) => setInvPricePrinted(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(INVITATION_PRICES.printed)}
            </span>
          </label>
          <label className="block text-sm text-gray-700">
            Preço do convite escrito à mão (R$)
            <input
              value={invPriceManual}
              onChange={(e) => setInvPriceManual(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              placeholder="0,00"
              required
            />
            <span className="text-xs text-gray-500">
              Preço de referência do plano: {formatBRL(INVITATION_PRICES.manual)}
            </span>
          </label>
        </div>
        {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
        {success && <p className="text-green-600 text-sm mt-4">{success}</p>}
        <button
          type="submit"
          disabled={saving}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          Salvar configurações
        </button>
      </form>
    </div>
  );
}
