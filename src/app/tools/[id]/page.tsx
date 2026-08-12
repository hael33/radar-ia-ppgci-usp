'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import StarRating from '@/components/StarRating';
import { RESEARCH_PHASES } from '@/lib/constants';
import {
  ExternalLink,
  Star,
  BookOpen,
  MessageSquare,
  PlusCircle,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Send,
  Link2,
  UserCheck,
} from 'lucide-react';

export default function ToolDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const id = params?.id as string;

  const [tool, setTool] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Rating Modal / Form state
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState(RESEARCH_PHASES[0].name);
  const [ratingStars, setRatingStars] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);

  // Academic Work Modal / Form state
  const [showWorkModal, setShowWorkModal] = useState(false);
  const [workTitle, setWorkTitle] = useState('');
  const [workDoi, setWorkDoi] = useState('');
  const [workDesc, setWorkDesc] = useState('');
  const [submittingWork, setSubmittingWork] = useState(false);

  const fetchToolDetails = async () => {
    try {
      const res = await fetch(`/api/tools/${id}`);
      if (res.ok) {
        const data = await res.json();
        setTool(data);
      }
    } catch (err) {
      console.error('Erro ao buscar detalhes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchToolDetails();
    }
  }, [id]);

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      alert('Você precisa estar logado para enviar uma avaliação.');
      return;
    }
    setSubmittingRating(true);
    try {
      const res = await fetch('/api/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolId: id,
          phaseName: selectedPhase,
          ratingStars,
          comment,
        }),
      });

      if (res.ok) {
        setShowRatingModal(false);
        setComment('');
        fetchToolDetails();
      } else {
        const errData = await res.json();
        alert(errData.error || 'Erro ao salvar avaliação.');
      }
    } catch (err) {
      console.error('Erro:', err);
    } finally {
      setSubmittingRating(false);
    }
  };

  const handleWorkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      alert('Você precisa estar logado para adicionar um trabalho acadêmico.');
      return;
    }
    setSubmittingWork(true);
    try {
      const res = await fetch('/api/works', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolId: id,
          title: workTitle,
          publicationUrlOrDoi: workDoi,
          description: workDesc,
        }),
      });

      if (res.ok) {
        setShowWorkModal(false);
        setWorkTitle('');
        setWorkDoi('');
        setWorkDesc('');
        fetchToolDetails();
      } else {
        const errData = await res.json();
        alert(errData.error || 'Erro ao adicionar trabalho.');
      }
    } catch (err) {
      console.error('Erro:', err);
    } finally {
      setSubmittingWork(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-8 h-8 border-4 border-[#002D62] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-sm font-medium text-gray-600 font-sans">Carregando detalhes da IA...</p>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="py-16 text-center space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#002D62]">Ferramenta não encontrada</h3>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-[#002D62] text-white rounded-lg text-sm font-semibold"
        >
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Navigation Back */}
      <button
        onClick={() => router.push('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002D62] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao Catálogo de IAs
      </button>

      {/* Main Header Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002D62]">
                {tool.name}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold font-sans tracking-wide ${
                  tool.pricingType === 'Gratuito'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : tool.pricingType === 'Freemium'
                    ? 'bg-amber-100 text-amber-900 border border-amber-200'
                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                }`}
              >
                {tool.pricingType}
              </span>
            </div>

            <p className="text-sm text-gray-500 font-sans">{tool.priceDetails}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#002D62] hover:bg-[#001A3B] text-white font-semibold text-sm rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <span>Acessar Ferramenta</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            {session ? (
              <button
                onClick={() => setShowRatingModal(true)}
                className="px-5 py-2.5 bg-[#F2A900] hover:bg-[#FFD700] text-[#001A3B] font-semibold text-sm rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <Star className="w-4 h-4 fill-[#001A3B]" />
                <span>Avaliar Ferramenta</span>
              </button>
            ) : (
              <button
                onClick={() => router.push('/login')}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl transition-colors border border-gray-300"
              >
                Faça login para avaliar
              </button>
            )}
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
            <div className="p-3 bg-[#002D62] text-[#F2A900] rounded-xl font-bold text-xl">
              ★ {tool.overallAvg}
            </div>
            <div>
              <div className="text-xs text-gray-500 font-semibold uppercase">Média Geral</div>
              <div className="text-xs text-gray-700">
                {tool.totalRatingsCount} {tool.totalRatingsCount === 1 ? 'avaliação' : 'avaliações'} no total
              </div>
            </div>
          </div>

          <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
            <div className="p-3 bg-[#F2A900] text-[#001A3B] rounded-xl font-bold text-lg">
              {tool.phases.length}
            </div>
            <div>
              <div className="text-xs text-gray-500 font-semibold uppercase">Fases da Pesquisa</div>
              <div className="text-xs text-gray-700">Mapeadas no processo científico</div>
            </div>
          </div>

          <div className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-100 flex items-center gap-3">
            <div className="p-3 bg-indigo-700 text-white rounded-xl font-bold text-lg">
              {tool.academicWorks ? tool.academicWorks.length : 0}
            </div>
            <div>
              <div className="text-xs text-gray-500 font-semibold uppercase">Trabalhos Produzidos</div>
              <div className="text-xs text-gray-700">Exemplos acadêmicos vinculados</div>
            </div>
          </div>
        </div>

        {/* Detailed Descriptions */}
        <div className="space-y-4 pt-2">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#002D62] mb-1">Resumo Executivo</h3>
            <p className="text-sm text-gray-700 leading-relaxed font-sans">{tool.summary}</p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg text-[#002D62] mb-1">Descrição Completa</h3>
            <p className="text-sm text-gray-700 leading-relaxed font-sans whitespace-pre-line">
              {tool.description}
            </p>
          </div>

          {tool.usabilityNotes && (
            <div className="bg-amber-50 border-l-4 border-[#F2A900] p-4 rounded-r-xl">
              <h4 className="font-serif font-bold text-sm text-amber-900 flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Notas de Usabilidade, Limitações e Alucinação
              </h4>
              <p className="text-xs text-amber-800 leading-relaxed font-sans">{tool.usabilityNotes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Phase Star Rating Breakdown Table */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#002D62]">
          Detalhamento de Notas por Fase da Pesquisa (1 a 5 Estrelas)
        </h3>
        <p className="text-xs text-gray-500 font-sans">
          Média das notas de utilidade técnica atribuídas para cada uma das fases em que esta IA se aplica.
        </p>

        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left text-sm font-sans border-collapse">
            <thead>
              <tr className="bg-[#002D62] text-white text-xs uppercase tracking-wider">
                <th className="p-3 rounded-tl-lg">Fase da Pesquisa Científica</th>
                <th className="p-3">Média de Estrelas</th>
                <th className="p-3">Qtd. Avaliações</th>
                <th className="p-3 rounded-tr-lg">Classificação de Utilidade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tool.phases.map((phaseName: string) => {
                const b = tool.phaseBreakdown ? tool.phaseBreakdown[phaseName] : null;
                const avg = b ? b.average : 0;
                const count = b ? b.count : 0;

                return (
                  <tr key={phaseName} className="hover:bg-blue-50/50 transition-colors">
                    <td className="p-3 font-semibold text-[#002D62]">{phaseName}</td>
                    <td className="p-3">
                      <StarRating value={avg} size="sm" />
                    </td>
                    <td className="p-3 text-xs text-gray-600">
                      {count} {count === 1 ? 'voto' : 'votos'}
                    </td>
                    <td className="p-3">
                      {avg >= 4.5 ? (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                          Altamente Recomendado
                        </span>
                      ) : avg >= 3.5 ? (
                        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                          Muito Útil
                        </span>
                      ) : avg > 0 ? (
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                          Útil com Restrições
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400 font-normal">Ainda não avaliado</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Academic Works Section */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-gray-100">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#F2A900]" />
              Trabalhos Acadêmicos Produzidos com esta IA
            </h3>
            <p className="text-xs text-gray-500 font-sans">
              Exemplos de artigos, dissertações ou relatórios metodológicos desenvolvidos com auxílio desta ferramenta.
            </p>
          </div>

          {session && (
            <button
              onClick={() => setShowWorkModal(true)}
              className="px-4 py-2 bg-[#002D62] hover:bg-[#001A3B] text-white text-xs font-semibold rounded-lg transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
            >
              <PlusCircle className="w-4 h-4" /> Vincular Meu Trabalho
            </button>
          )}
        </div>

        {tool.academicWorks && tool.academicWorks.length > 0 ? (
          <div className="space-y-4 pt-2">
            {tool.academicWorks.map((work: any) => (
              <div
                key={work.id}
                className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2 hover:border-[#002D62] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-serif font-bold text-base text-[#002D62]">{work.title}</h4>
                  {work.publicationUrlOrDoi && (
                    <a
                      href={work.publicationUrlOrDoi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-700 hover:underline font-medium inline-flex items-center gap-1 shrink-0"
                    >
                      <Link2 className="w-3.5 h-3.5" /> Ver Artigo / DOI ↗
                    </a>
                  )}
                </div>

                {work.description && (
                  <p className="text-xs text-gray-600 font-sans leading-relaxed">{work.description}</p>
                )}

                <div className="text-[11px] text-gray-400 font-sans flex items-center gap-1 pt-1">
                  <UserCheck className="w-3 h-3 text-[#F2A900]" /> Vinculado por{' '}
                  <strong className="text-gray-600">{work.user?.name || 'Autor Anônimo'}</strong> em{' '}
                  {new Date(work.createdAt).toLocaleDateString('pt-BR')}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500 italic py-4">
            Nenhum trabalho acadêmico vinculado ainda. Seja o primeiro a vincular um artigo ou relato!
          </p>
        )}
      </div>

      {/* Community Comments & Reviews Section */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-[#F2A900]" />
          Pareceres e Comentários da Comunidade PPGCI-USP
        </h3>

        {tool.ratings && tool.ratings.filter((r: any) => r.comment).length > 0 ? (
          <div className="space-y-4 pt-2">
            {tool.ratings
              .filter((r: any) => r.comment)
              .map((rating: any) => (
                <div key={rating.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#002D62] bg-blue-100 px-2 py-0.5 rounded">
                        {rating.phaseName}
                      </span>
                      <StarRating value={rating.ratingStars} size="sm" />
                    </div>
                    <span className="text-xs text-gray-400 font-sans">
                      {new Date(rating.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 font-sans leading-relaxed italic">
                    "{rating.comment}"
                  </p>

                  <div className="text-[11px] text-gray-500 font-sans">
                    — Avaliado por <strong>{rating.user?.name || 'Pesquisador'}</strong> ({rating.user?.role || 'Comunidade USP'})
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500 italic py-4">Nenhum comentário registrado até o momento.</p>
        )}
      </div>

      {/* RATING MODAL */}
      {showRatingModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-fade-in border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-serif font-bold text-xl text-[#002D62]">
                Avaliar Ferramenta: {tool.name}
              </h3>
              <button
                onClick={() => setShowRatingModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRatingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Selecione a Fase da Pesquisa:
                </label>
                <select
                  value={selectedPhase}
                  onChange={(e) => setSelectedPhase(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm font-sans focus:border-[#002D62]"
                >
                  {tool.phases.map((p: string) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Sua Nota (1 a 5 Estrelas):
                </label>
                <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-center">
                  <StarRating
                    value={ratingStars}
                    interactive
                    onChange={(v) => setRatingStars(v)}
                    size="lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Parecer / Comentário Metodológico (Opcional):
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Relate sua experiência técnica com esta IA nesta fase da pesquisa..."
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm font-sans focus:border-[#002D62]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRatingModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submittingRating}
                  className="px-5 py-2 bg-[#002D62] text-white text-xs font-semibold rounded-lg hover:bg-[#001A3B] transition-colors shadow-sm"
                >
                  {submittingRating ? 'Enviando...' : 'Salvar Avaliação'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ACADEMIC WORK MODAL */}
      {showWorkModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-fade-in border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-serif font-bold text-xl text-[#002D62]">
                Vincular Trabalho Acadêmico
              </h3>
              <button
                onClick={() => setShowWorkModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleWorkSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Título do Artigo / Trabalho *
                </label>
                <input
                  type="text"
                  required
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  placeholder="Ex: O uso do ChatGPT na busca bibliográfica..."
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm font-sans focus:border-[#002D62]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  DOI ou Link de Acesso / Publicação
                </label>
                <input
                  type="url"
                  value={workDoi}
                  onChange={(e) => setWorkDoi(e.target.value)}
                  placeholder="https://doi.org/10.11606/..."
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm font-sans focus:border-[#002D62]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Relato Metodológico / Descrição do Uso
                </label>
                <textarea
                  rows={3}
                  value={workDesc}
                  onChange={(e) => setWorkDesc(e.target.value)}
                  placeholder="Descreva brevemente como esta IA foi aplicada no seu artigo..."
                  className="w-full p-3 rounded-lg border border-gray-300 text-sm font-sans focus:border-[#002D62]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWorkModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submittingWork}
                  className="px-5 py-2 bg-[#002D62] text-white text-xs font-semibold rounded-lg hover:bg-[#001A3B] transition-colors shadow-sm"
                >
                  {submittingWork ? 'Salvando...' : 'Vincular Trabalho'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
