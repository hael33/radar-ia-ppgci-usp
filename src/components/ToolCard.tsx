'use client';

import Link from 'next/link';
import StarRating from './StarRating';
import { ExternalLink, Layers, Tag, BookOpen, Star } from 'lucide-react';

interface ToolCardProps {
  tool: {
    id: string;
    name: string;
    url: string;
    summary: string;
    pricingType: string;
    priceDetails?: string | null;
    phases: string[];
    overallAvg: number;
    phaseAvg?: number;
    totalRatingsCount: number;
    phaseRatingsCount?: number;
    academicWorks?: any[];
  };
  activePhase?: string;
}

export default function ToolCard({ tool, activePhase }: ToolCardProps) {
  const isPhaseActive = activePhase && tool.phases.includes(activePhase);

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:border-[#002D62] shadow-sm hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Top Banner / Price Badge */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-serif font-bold text-xl text-[#002D62] group-hover:text-[#001A3B] transition-colors flex items-center gap-2">
              {tool.name}
            </h3>
            {tool.priceDetails && (
              <span className="text-xs text-gray-500 font-sans block mt-0.5">
                {tool.priceDetails}
              </span>
            )}
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold font-sans tracking-wide shrink-0 ${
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

        {/* Ratings Section */}
        <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100 flex flex-wrap items-center justify-between gap-2">
          {/* Overall Rating */}
          <div className="flex items-center gap-2">
            <StarRating value={tool.overallAvg} size="sm" />
            <span className="text-xs text-gray-500">
              ({tool.totalRatingsCount} {tool.totalRatingsCount === 1 ? 'avaliação' : 'avaliações'})
            </span>
          </div>

          {/* If Phase Filter is active, highlight the Phase Specific Star Average */}
          {isPhaseActive && tool.phaseAvg !== undefined && (
            <div className="flex items-center gap-1.5 bg-[#002D62] text-white px-2.5 py-1 rounded-md text-xs font-semibold animate-fade-in shadow-sm">
              <Star className="w-3.5 h-[#F2A900] fill-[#F2A900]" />
              <span>Nesta Fase: {tool.phaseAvg > 0 ? `${tool.phaseAvg} ★` : 'Sem nota'}</span>
            </div>
          )}
        </div>

        {/* Summary Description */}
        <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4 font-sans">
          {tool.summary}
        </p>

        {/* Phase Badges */}
        <div className="space-y-1.5 mb-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#002D62]" /> Fases Aplicáveis ({tool.phases.length}):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {tool.phases.map((phaseName) => {
              const isMatch = activePhase === phaseName;
              return (
                <span
                  key={phaseName}
                  className={`text-xs px-2.5 py-1 rounded-md transition-colors ${
                    isMatch
                      ? 'bg-[#F2A900] text-[#001A3B] font-bold ring-1 ring-[#D99700]'
                      : 'bg-blue-50 text-[#002D62] font-medium border border-blue-100'
                  }`}
                >
                  {phaseName}
                </span>
              );
            })}
          </div>
        </div>

        {/* Linked Academic Works Indicator */}
        {tool.academicWorks && tool.academicWorks.length > 0 && (
          <div className="mt-3 pt-2 border-t border-gray-100 flex items-center gap-1.5 text-xs text-indigo-700 font-medium">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{tool.academicWorks.length} trabalho(s) acadêmico(s) vinculado(s)</span>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-600 hover:text-[#002D62] font-medium flex items-center gap-1 transition-colors"
        >
          <span>Site Oficial</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <Link
          href={`/tools/${tool.id}`}
          className="px-4 py-2 bg-[#002D62] hover:bg-[#001A3B] text-white font-semibold text-xs rounded-lg transition-colors shadow-sm flex items-center gap-1.5"
        >
          Ver Detalhes & Avaliar ↗
        </Link>
      </div>
    </div>
  );
}
