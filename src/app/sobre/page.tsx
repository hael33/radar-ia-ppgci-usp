'use client';

import React, { useState } from 'react';
import {
  GraduationCap,
  ShieldCheck,
  Cpu,
  BookOpen,
  CheckCircle2,
  FileCode2,
  Database,
  Layers,
  Sparkles,
  Search,
  Star,
  PlusCircle,
  Link2,
} from 'lucide-react';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<'project' | 'architecture' | 'manual'>('project');

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner Header */}
      <section className="bg-gradient-to-r from-[#001A3B] to-[#002D62] rounded-2xl p-6 sm:p-10 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2A900] text-[#001A3B] text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" /> PPGCI-USP • Documentação Oficial
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Sobre o Radar da IA & Diretrizes Acadêmicas
        </h1>

        <p className="text-gray-200 text-sm sm:text-base font-sans max-w-3xl leading-relaxed">
          Portal participativo desenvolvido no âmbito do Programa de Pós-Graduação em Ciência da Informação da USP para subsidiar o uso ético, metodológico e crítico de Inteligência Artificial na produção do conhecimento científico.
        </p>
      </section>

      {/* Interactive Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('project')}
          className={`px-6 py-3 font-serif font-bold text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'project'
              ? 'border-[#002D62] text-[#002D62] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <GraduationCap className="w-4 h-4 text-[#F2A900]" />
          1. O Projeto & A Disciplina
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-6 py-3 font-serif font-bold text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'architecture'
              ? 'border-[#002D62] text-[#002D62] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Cpu className="w-4 h-4 text-[#F2A900]" />
          2. Arquitetura Técnica & Execução
        </button>

        <button
          onClick={() => setActiveTab('manual')}
          className={`px-6 py-3 font-serif font-bold text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'manual'
              ? 'border-[#002D62] text-[#002D62] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[#F2A900]" />
          3. Manual de Uso do Usuário
        </button>
      </div>

      {/* TAB 1: O Projeto e a Disciplina */}
      {activeTab === 'project' && (
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-card space-y-8 font-sans">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2 border-b border-gray-100 pb-2">
              <BookOpen className="w-6 h-6 text-[#F2A900]" /> Contexto da Disciplina MPI4008 (PPGCI-USP)
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              A disciplina <strong>MPI4008 - Informação: da produção ao acesso e uso com recursos de Inteligência Artificial</strong> é ministrada no 2º Semestre de 2026 na Sala 293 CBD do PPGCI-ECA-USP sob responsabilidade da <strong>Profa. Dra. Cibele</strong>.
            </p>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              O projeto <strong>"Radar da IA"</strong> foi concebido e desenvolvido por <strong>Hugo da Silva Carlos</strong> como síntese metodológica e aplicada das reflexões do curso, mapeando como ferramentas generativas e preditivas impactam diretamente cada microetapa da jornada de pesquisa.
            </p>
          </div>

          <div className="bg-amber-50/80 p-6 rounded-2xl border border-amber-200 space-y-4">
            <h3 className="font-serif text-lg font-bold text-amber-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-700" /> Integridade Científica e Diretrizes do CNPq
            </h3>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
              O uso de Inteligência Artificial na produção científica é encorajado para prospecção, auxílio na síntese e automação de tarefas repetitivas, porém obedece a limites éticos inegociáveis:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-900 list-disc pl-5">
              <li>
                <strong>Atribuição de Autoria:</strong> Ferramentas de IA não possuem personalidade jurídica nem responsabilidade ética, portanto <u>não podem figurar como coautoras</u> em artigos ou trabalhos científicos.
              </li>
              <li>
                <strong>Transparência Metodológica:</strong> O pesquisador é obrigado a explicitar na seção de Metodologia quais IAs utilizou, os prompts principais e a finalidade exata (revisão de estilo, tradução, extração de metadados).
              </li>
              <li>
                <strong>Responsabilidade Epistêmica:</strong> Todas as citações, dados e interpretações geradas por IA devem ser checadas manualmente na fonte primária para evitar a propagação de alucinações acadêmicas.
              </li>
              <li>
                <strong>Privacidade e Dados Sensíveis:</strong> É vedado o envio de dados não publicados, patentes ou informações confidenciais a plataformas de IA sem garantia de sigilo.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 2: Plano de Execução e Arquitetura Técnica */}
      {activeTab === 'architecture' && (
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-card space-y-8 font-sans">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2 border-b border-gray-100 pb-2">
              <Cpu className="w-6 h-6 text-[#F2A900]" /> Arquitetura Full-Stack & Tecnologias
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              O sistema foi construído de ponta a ponta com padrões modernos de desenvolvimento web para garantir alta performance, resiliência e deploy contínuo via Vercel e Supabase PostgreSQL:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <FileCode2 className="w-6 h-6 text-[#002D62] mb-2" />
                <h4 className="font-bold text-sm text-[#002D62]">Next.js 15 (App Router)</h4>
                <p className="text-xs text-gray-600 mt-1">
                  React 19 Server Components, suporte a API Routes e renderização híbrida otimizada para SEO.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <Database className="w-6 h-6 text-[#002D62] mb-2" />
                <h4 className="font-bold text-sm text-[#002D62]">Prisma ORM</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Mapeamento relacional com suporte dual-connection (<code className="text-[11px] bg-gray-200 px-1 rounded">url</code> e <code className="text-[11px] bg-gray-200 px-1 rounded">directUrl</code>) via PgBouncer.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <Layers className="w-6 h-6 text-[#002D62] mb-2" />
                <h4 className="font-bold text-sm text-[#002D62]">Supabase PostgreSQL</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Banco de dados relacional gerenciado na nuvem (AWS sa-east-1), com SSL ativo e connection pooling.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <Sparkles className="w-6 h-6 text-[#F2A900] mb-2" />
                <h4 className="font-bold text-sm text-[#002D62]">Gemini 2.0 Pro & Antigravity</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Modelagem assistida por IA avançada e pair programming para engenharia de software automatizada.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#002D62]">
              Configuração de Conexão Resiliente no Prisma (<code className="text-sm">schema.prisma</code>)
            </h3>
            <pre className="bg-[#001A3B] text-gray-200 p-4 rounded-xl text-xs overflow-x-auto font-mono">
{`datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")  // AWS sa-east-1 pooler (pgbouncer:6543)
  directUrl = env("DIRECT_URL")    // Conexão direta para migrações (port:5432)
}

generator client {
  provider = "prisma-client-js"
}`}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: Manual de Uso do Usuário */}
      {activeTab === 'manual' && (
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-card space-y-8 font-sans">
          <h2 className="font-serif text-2xl font-bold text-[#002D62] flex items-center gap-2 border-b border-gray-100 pb-2">
            <BookOpen className="w-6 h-6 text-[#F2A900]" /> Guia Passo a Passo do Usuário
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#002D62] text-white flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#002D62] flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-[#F2A900]" /> Buscar e Filtrar Ferramentas
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Na página inicial, utilize a barra central para pesquisar por palavras-chave (ex: "PDF", "citações", "Zotero"). Use o filtro de licença para visualizar apenas ferramentas Gratuitas, Freemium ou Pagas.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#002D62] text-white flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#002D62] flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#F2A900]" /> Navegar pelas 11 Fases Científicas e Ordenação
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Clique em qualquer um dos 11 cards das etapas de pesquisa. O sistema aplicará um filtro estrito exibindo apenas as IAs atreladas àquela fase, <strong>ordenando-as pela maior média de estrelas atribuída pelos pesquisadores especificamente para aquela etapa</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#002D62] text-white flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#002D62] flex items-center gap-1.5">
                  <PlusCircle className="w-4 h-4 text-[#F2A900]" /> Cadastrar Novas IAs no Repositório
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Após realizar login, clique no botão "Cadastrar IA". Preencha o nome, URL oficial, tipo de licença, resumo e selecione em quais das 11 fases ela se aplica. Adicione alertas de usabilidade e alucinação.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#002D62] text-white flex items-center justify-center font-bold shrink-0">
                4
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#002D62] flex items-center gap-1.5">
                  <Link2 className="w-4 h-4 text-[#F2A900]" /> Atribuir Estrelas e Vincular Artigos Próprios
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Na página de detalhes de qualquer IA, clique em "Avaliar Ferramenta" para selecionar uma fase, dar de 1 a 5 estrelas e registrar seu parecer metodológico. Clique em "Vincular Meu Trabalho" para anexar o DOI ou link do seu artigo produzido com aquela IA.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
