'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { RESEARCH_PHASES, PRICING_TYPES } from '@/lib/constants';
import { Sparkles, ArrowLeft, Check, PlusCircle, AlertCircle } from 'lucide-react';

export default function NewToolPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [pricingType, setPricingType] = useState('Freemium');
  const [priceDetails, setPriceDetails] = useState('');
  const [usabilityNotes, setUsabilityNotes] = useState('');
  const [selectedPhases, setSelectedPhases] = useState<string[]>([]);

  // Optional Academic Work fields
  const [includeWork, setIncludeWork] = useState(false);
  const [workTitle, setWorkTitle] = useState('');
  const [workDoi, setWorkDoi] = useState('');
  const [workDesc, setWorkDesc] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (status === 'loading') {
    return <div className="py-20 text-center text-gray-500 font-sans">Carregando sessão...</div>;
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#002D62]">Acesso Restrito</h3>
        <p className="text-sm text-gray-600 font-sans">
          Você precisa estar autenticado para cadastrar novas ferramentas no repositório.
        </p>
        <button
          onClick={() => router.push('/login')}
          className="px-5 py-2.5 bg-[#002D62] text-white rounded-xl text-xs font-semibold hover:bg-[#001A3B]"
        >
          Ir para Login
        </button>
      </div>
    );
  }

  const togglePhase = (phaseName: string) => {
    if (selectedPhases.includes(phaseName)) {
      setSelectedPhases(selectedPhases.filter((p) => p !== phaseName));
    } else {
      setSelectedPhases([...selectedPhases, phaseName]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedPhases.length === 0) {
      setError('Por favor, selecione pelo menos uma fase da pesquisa em que esta IA se aplica.');
      return;
    }

    setLoading(true);

    try {
      const payload: any = {
        name,
        url,
        summary,
        description,
        pricingType,
        priceDetails,
        usabilityNotes,
        phases: selectedPhases,
      };

      if (includeWork && workTitle) {
        payload.academicWork = {
          title: workTitle,
          publicationUrlOrDoi: workDoi,
          description: workDesc,
        };
      }

      const res = await fetch('/api/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const toolData = await res.json();
        router.push(`/tools/${toolData.id}`);
      } else {
        const data = await res.json();
        setError(data.error || 'Erro ao cadastrar ferramenta de IA.');
      }
    } catch (err: any) {
      setError('Erro de rede ao salvar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <button
        onClick={() => router.push('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002D62] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Cancelar e Voltar
      </button>

      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-card space-y-6">
        <div className="border-b border-gray-100 pb-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2A900] bg-[#001A3B] px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> PPGCI-USP • Repositório Participativo
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#002D62]">
            Cadastrar Nova Ferramenta de IA
          </h1>
          <p className="text-xs text-gray-500 font-sans">
            Contribua catalogando uma nova solução de Inteligência Artificial e indicando em quais etapas do processo científico ela se aplica.
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 border-l-4 border-rose-600 p-4 rounded-r-xl text-xs text-rose-800 font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 font-sans">
          {/* Main Info */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#002D62] border-b border-gray-100 pb-1">
              1. Informações Básicas
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Nome da IA / Ferramenta *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Consensus, Perplexity Academic, Elicit..."
                className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Link Oficial de Acesso (URL) *
              </label>
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Tipo de Licença / Preço *
                </label>
                <select
                  value={pricingType}
                  onChange={(e) => setPricingType(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
                >
                  {PRICING_TYPES.filter((t) => t !== 'Todos').map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Detalhes do Custo / Limites
                </label>
                <input
                  type="text"
                  value={priceDetails}
                  onChange={(e) => setPriceDetails(e.target.value)}
                  placeholder="Ex: Gratuito até 5.000 tokens / $20/mês Pro"
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Resumo Curto (1 a 2 frases) *
              </label>
              <input
                type="text"
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Descrição concisa da proposta principal da ferramenta..."
                className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Descrição Detalhada e Funcionalidades *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explique como a ferramenta funciona no contexto acadêmico..."
                className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
              />
            </div>
          </div>

          {/* Research Phase Multi-Select */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#002D62] mb-1">
                2. Fases do Processo Científico Aplicáveis *
              </h3>
              <p className="text-xs text-gray-500">
                Selecione todas as etapas em que esta ferramenta agrega valor:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {RESEARCH_PHASES.map((phase) => {
                const isChecked = selectedPhases.includes(phase.name);
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => togglePhase(phase.name)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all ${
                      isChecked
                        ? 'bg-[#002D62] text-white border-[#F2A900] shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span>
                      Fase {phase.id}: {phase.name}
                    </span>
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center ${
                        isChecked ? 'bg-[#F2A900] border-[#F2A900] text-[#001A3B]' : 'border-gray-400'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Usability & Hallucination Notes */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <h3 className="font-serif font-bold text-lg text-[#002D62]">
              3. Notas de Usabilidade, Limitações e Integridade
            </h3>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Facilidade de uso, limitações conhecidas, alucinação ou viés
              </label>
              <textarea
                rows={3}
                value={usabilityNotes}
                onChange={(e) => setUsabilityNotes(e.target.value)}
                placeholder="Alertas para os pesquisadores: riscos de referências falsas, facilidade de uso, idioma..."
                className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
              />
            </div>
          </div>

          {/* Optional Academic Work */}
          <div className="space-y-3 pt-4 border-t border-gray-100 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-bold text-[#002D62] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeWork}
                  onChange={(e) => setIncludeWork(e.target.checked)}
                  className="w-4 h-4 text-[#002D62] rounded"
                />
                Incluir um trabalho acadêmico próprio desenvolvido com esta IA
              </label>
            </div>

            {includeWork && (
              <div className="space-y-3 pt-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Título do Artigo / Relato *
                  </label>
                  <input
                    type="text"
                    value={workTitle}
                    onChange={(e) => setWorkTitle(e.target.value)}
                    placeholder="Título da sua pesquisa..."
                    className="w-full p-2.5 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    DOI ou Link do Trabalho
                  </label>
                  <input
                    type="url"
                    value={workDoi}
                    onChange={(e) => setWorkDoi(e.target.value)}
                    placeholder="https://doi.org/..."
                    className="w-full p-2.5 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Relato Metodológico
                  </label>
                  <textarea
                    rows={2}
                    value={workDesc}
                    onChange={(e) => setWorkDesc(e.target.value)}
                    placeholder="Breve nota de como esta IA foi aplicada..."
                    className="w-full p-2.5 rounded-lg border border-gray-300 text-sm focus:border-[#002D62]"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="px-5 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#002D62] text-white font-semibold text-xs rounded-xl hover:bg-[#001A3B] transition-all shadow-md flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-[#F2A900]" />
              {loading ? 'Salvando...' : 'Cadastrar Ferramenta de IA'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
