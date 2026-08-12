'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Sparkles, PlusCircle, Info, LogIn, LogOut, User as UserIcon, BookOpenCheck } from 'lucide-react';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full bg-[#001A3B] text-white border-b-4 border-[#F2A900] shadow-md">
      {/* Top Bar / Institutional Subtitle */}
      <div className="bg-[#001229] py-2 px-4 text-xs sm:text-sm text-gray-300 border-b border-white/10 text-center font-sans leading-snug">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1">
          <span className="font-semibold text-[#F2A900] tracking-wide flex items-center gap-1.5">
            <BookOpenCheck className="w-4 h-4" /> PPGCI-USP • Universidade de São Paulo
          </span>
          <span className="text-gray-300 text-center md:text-right">
            Disciplina MPI4008 - Informação: da produção ao acesso e uso com recursos de Inteligência Artificial - 2º Semestre 2026 – Sala 293 CBD - Profa. Dra. Cibele
          </span>
        </div>
      </div>

      {/* Main Header / Banner */}
      <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title Brand */}
        <Link href="/" className="group flex items-start gap-3 hover:opacity-95 transition-opacity">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F2A900] to-[#D99700] text-[#001A3B] flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform font-bold text-2xl">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-[#F2A900] transition-colors">
              Radar da IA
            </h1>
            <p className="text-xs sm:text-sm font-sans text-gray-300 tracking-normal font-medium">
              O uso de inteligência artificial na pesquisa acadêmica
            </p>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="flex items-center flex-wrap gap-2 sm:gap-3 text-sm font-medium">
          <Link
            href="/"
            className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white transition-colors flex items-center gap-2 border border-white/10"
          >
            Início
          </Link>

          <Link
            href="/sobre"
            className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white transition-colors flex items-center gap-2 border border-white/10"
          >
            <Info className="w-4 h-4 text-[#F2A900]" />
            Sobre o Programa
          </Link>

          {session ? (
            <>
              <Link
                href="/tools/new"
                className="px-4 py-2 rounded-lg bg-[#F2A900] text-[#001A3B] font-semibold hover:bg-[#FFD700] transition-all flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <PlusCircle className="w-4 h-4" />
                Cadastrar IA
              </Link>

              <div className="flex items-center gap-2 pl-2 border-l border-white/20">
                <span className="hidden lg:inline text-xs text-gray-300 font-normal">
                  Olá, <strong className="text-white font-semibold">{session.user?.name}</strong>
                </span>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="p-2 text-gray-300 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-1.5 text-xs"
                  title="Sair"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 pl-2">
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5 border border-white/20"
              >
                <LogIn className="w-4 h-4 text-[#F2A900]" />
                Entrar
              </Link>
              <Link
                href="/register"
                className="px-3.5 py-2 rounded-lg bg-[#F2A900] text-[#001A3B] font-semibold hover:bg-[#FFD700] transition-colors shadow-sm"
              >
                Cadastrar-se
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
