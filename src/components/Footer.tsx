import Link from 'next/link';
import { ExternalLink, GraduationCap, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#001A3B] text-white border-t-4 border-[#F2A900] mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Column 1: Institutional Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-6 h-6 text-[#F2A900]" />
              <h3 className="font-serif font-bold text-lg text-white">PPGCI-USP</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              Programa de Pós-Graduação em Ciência da Informação da Escola de Comunicações e Artes da Universidade de São Paulo (ECA-USP).
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Disciplina MPI4008 - Informação: da produção ao acesso e uso com recursos de Inteligência Artificial | 2º Semestre 2026 | Sala 293 CBD | Profa. Dra. Cibele
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#F2A900] mb-3">Navegação e Recursos</h4>
            <ul className="space-y-2 text-sm text-gray-300 font-sans">
              <li>
                <Link href="/" className="hover:text-[#F2A900] transition-colors flex items-center gap-1.5">
                  • Início / Buscador de IAs
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-[#F2A900] transition-colors flex items-center gap-1.5">
                  • Sobre o Programa & Diretrizes CNPq
                </Link>
              </li>
              <li>
                <Link href="/tools/new" className="hover:text-[#F2A900] transition-colors flex items-center gap-1.5">
                  • Cadastrar Nova Ferramenta
                </Link>
              </li>
              <li>
                <a
                  href="https://www.eca.usp.br/ppgci"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2A900] transition-colors flex items-center gap-1 text-xs text-gray-400"
                >
                  • Portal Oficial PPGCI-USP <ExternalLink className="w-3 h-3 inline" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Scientific Integrity */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-[#F2A900]" />
              <h4 className="font-serif font-bold text-base text-white">Integridade Científica</h4>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              O uso de ferramentas de Inteligência Artificial na pesquisa acadêmica deve pautar-se pelo rigor metodológico, transparência na citação de fontes, atribuição autoral e estrito respeito às diretrizes do CNPq e da USP.
            </p>
          </div>
        </div>

        {/* Mandatory Footer Text */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-gray-300">
          <p className="font-medium">
            Desenvolvido por <strong className="text-white font-semibold">Hugo da Silva Carlos</strong> com Gemini 2.0 Pro e Antigravity
          </p>
          <p className="text-gray-400">
            © 2026 PPGCI-USP. Direitos acadêmicos e pedagógicos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
