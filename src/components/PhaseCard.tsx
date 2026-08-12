'use client';

import React from 'react';
import { ResearchPhase } from '@/lib/constants';
import {
  Compass,
  Target,
  Search,
  Sparkles,
  Filter,
  GitFork,
  BookOpen,
  FileText,
  Database,
  PenTool,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Target,
  Search,
  Sparkles,
  Filter,
  GitFork,
  BookOpen,
  FileText,
  Database,
  PenTool,
  CheckCircle,
};

interface PhaseCardProps {
  phase: ResearchPhase;
  isSelected: boolean;
  onSelect: (phaseName: string) => void;
}

export default function PhaseCard({ phase, isSelected, onSelect }: PhaseCardProps) {
  const IconComponent = iconMap[phase.iconName] || Compass;

  return (
    <button
      onClick={() => onSelect(isSelected ? '' : phase.name)}
      className={`text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between h-full group ${
        isSelected
          ? 'bg-[#002D62] text-white border-[#F2A900] ring-2 ring-[#F2A900] shadow-lg transform -translate-y-1'
          : 'bg-white text-[#212529] border-gray-200 hover:border-[#002D62] hover:shadow-md hover:-translate-y-0.5'
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              isSelected ? 'bg-[#F2A900] text-[#001A3B]' : 'bg-gray-100 text-[#002D62]'
            }`}
          >
            Fase {phase.id}
          </span>
          <div
            className={`p-2 rounded-lg ${
              isSelected ? 'bg-white/10 text-[#F2A900]' : 'bg-blue-50 text-[#002D62] group-hover:bg-[#002D62] group-hover:text-[#F2A900]'
            } transition-colors`}
          >
            <IconComponent className="w-5 h-5" />
          </div>
        </div>

        <h3
          className={`font-serif font-bold text-base leading-snug mb-1.5 ${
            isSelected ? 'text-white' : 'text-[#002D62] group-hover:text-[#002D62]'
          }`}
        >
          {phase.name}
        </h3>

        <p
          className={`text-xs line-clamp-2 leading-relaxed ${
            isSelected ? 'text-gray-200' : 'text-gray-600'
          }`}
        >
          {phase.shortDesc}
        </p>
      </div>

      <div className="mt-3 pt-2 border-t border-current/10 flex items-center justify-between text-xs font-semibold">
        <span className={isSelected ? 'text-[#F2A900]' : 'text-[#002D62]'}>
          {isSelected ? 'Filtro Ativo' : 'Filtrar por Estrelas'}
        </span>
        <ArrowRight
          className={`w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform ${
            isSelected ? 'text-[#F2A900]' : 'text-gray-400 group-hover:text-[#002D62]'
          }`}
        />
      </div>
    </button>
  );
}
