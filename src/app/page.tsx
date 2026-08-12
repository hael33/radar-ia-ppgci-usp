'use client';

import React, { useState, useEffect } from 'react';
import PhaseCard from '@/components/PhaseCard';
import ToolCard from '@/components/ToolCard';
import { RESEARCH_PHASES, PRICING_TYPES } from '@/lib/constants';
import { Search, Filter, Sparkles, X, Star, RefreshCw } from 'lucide-react';

export default function HomePage() {
  const [tools, setTools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activePhase, setActivePhase] = useState('');
  const [activePricing, setActivePricing] = useState('Todos');

  const fetchTools = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (activePhase) params.append('phase', activePhase);
      if (activePricing && activePricing !== 'Todos') params.append('pricing', activePricing);

      const res = await fetch(`/api/tools?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setTools(data);
      }
    } catch (err) {
      console.error('Erro ao carregar ferramentas:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTools();
  }, [search, activePhase, activePricing]);

  const clearFilters = () => {
    setSearch('');
    setActivePhase('');
    setActivePricing('Todos');
  };

  return (
    <div className="space-[#212529] space-y-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#001A3B] via-[#002D62] to-[#004085] rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F2A900]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2A900] text-[#001A3B] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-4 h-4" /> Radar da Ciência & IA • PPGCI-USP
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Mapeamento Inteligente de IAs na Pesquisa Acadêmica
          </h2>

          <p className="text-gray-200 font-sans text-sm sm:text-base leading-relaxed">
            Explore, compare e avalie ferramentas de Inteligência Artificial organizadas pelas{' '}
            <strong className="text-[#F2A900]">11 fases do processo científico</strong>. Descubra quais soluções possuem as maiores notas atribuídas por pós-graduandos e docentes do PPGCI-USP.
          </p>

          {/* Quick Stats Banner */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-gray-300 font-medium">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-[#F2A900] font-bold text-base">11</span> Fases Científicas Mapeadas
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-[#F2A900] font-bold text-base">10+</span> IAs da Ementa Catalogadas
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-[#F2A900] font-bold text-base">★</span> Avaliações por Estrelas por Fase
            </div>
          </div>
        </div>
      </section>

      {/* Central Search & Filter Section */}
      <section className="bg-white rounded-xl p-5 sm:p-6 shadow-card border border-gray-200 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Text Search Bar */}
          <div className="relative w-full md:w-2/3">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pesquisar por nome da IA, resumo, palavras-chave ou fase (ex: NotebookLM, busca semântica, Zotero)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-300 focus:border-[#002D62] focus:ring-2 focus:ring-[#002D62]/20 font-sans text-sm outline-none transition-all shadow-inner"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Pricing License Filter */}
          <div className="w-full md:w-1/3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#002D62] shrink-0" />
            <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">Licença:</span>
            <div className="flex items-center gap-1 w-full overflow-x-auto pb-1 md:pb-0">
              {PRICING_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setActivePricing(type)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    activePricing === type
                      ? 'bg-[#002D62] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11 Scientific Research Phases Facet Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2">
              <span>As 11 Fases da Pesquisa Científica</span>
            </h3>
            <p className="text-sm text-gray-600 font-sans">
              Clique em uma fase para filtrar as IAs atreladas a ela, ordenadas pela <strong>maior média de estrelas</strong>.
            </p>
          </div>

          {activePhase && (
            <button
              onClick={() => setActivePhase('')}
              className="text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 flex items-center gap-1.5 transition-colors"
            >
              <X className="w-4 h-4" /> Limpar filtro de fase ({activePhase})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {RESEARCH_PHASES.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              isSelected={activePhase === phase.name}
              onSelect={(pName) => setActivePhase(pName)}
            />
          ))}
        </div>
      </section>

      {/* Results Header & Active Filters Bar */}
      <section className="space-y-6 pt-4 border-t border-gray-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#002D62] flex items-center gap-2">
              <span>Ferramentas de IA Catalogadas</span>
              <span className="text-xs bg-[#002D62] text-white px-2.5 py-0.5 rounded-full font-sans">
                {tools.length} {tools.length === 1 ? 'ferramenta' : 'ferramentas'}
              </span>
            </h3>

            {activePhase ? (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md mt-1 font-medium inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                Exibindo IAs aplicáveis a <strong className="underline">{activePhase}</strong> ordenadas obrigatoriamente pela <strong>MAIOR MÉDIA DE ESTRELAS</strong> nesta fase.
              </p>
            ) : (
              <p className="text-xs text-gray-500 font-sans mt-0.5">
                Exibindo catálogo completo ordenado por média geral de estrelas da comunidade.
              </p>
            )}
          </div>

          {(search || activePhase || activePricing !== 'Todos') && (
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-gray-600 hover:text-[#002D62] underline flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Limpar Todos os Filtros
            </button>
          )}
        </div>

        {/* AI Tools Cards Grid */}
        {loading ? (
          <div className="py-16 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#002D62] animate-spin mx-auto" />
            <p className="text-sm font-medium text-gray-600 font-sans">
              Carregando catálogo de Inteligência Artificial do PPGCI-USP...
            </p>
          </div>
        ) : tools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} activePhase={activePhase} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-10 text-center border border-dashed border-gray-300 space-y-3">
            <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#002D62]">Nenhuma IA encontrada</h4>
            <p className="text-sm text-gray-500 max-w-md mx-auto font-sans">
              Não encontramos nenhuma ferramenta correspondente aos critérios de busca selecionados. Tente ajustar as palavras-chave ou limpar os filtros.
            </p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-[#002D62] text-white text-xs font-semibold rounded-lg hover:bg-[#001A3B] transition-colors"
            >
              Restaurar Catálogo Completo
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
