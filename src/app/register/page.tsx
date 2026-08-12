'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserPlus, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });

      if (res.ok) {
        router.push('/login?registered=1');
      } else {
        const data = await res.json();
        setError(data.error || 'Erro ao realizar cadastro.');
      }
    } catch (err: any) {
      setError('Erro de conexão ao realizar cadastro.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F2A900] to-[#D99700] text-[#001A3B] flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#002D62]">Criar Conta no Radar da IA</h1>
          <p className="text-xs text-gray-500 font-sans">
            Junte-se à comunidade acadêmica do PPGCI-USP para mapear e avaliar IAs na ciência.
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 border-l-4 border-rose-600 p-3 rounded-r-lg text-xs text-rose-800 font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Nome Completo *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Hugo da Silva Carlos"
              className="w-full p-3 rounded-lg border border-gray-300 focus:border-[#002D62] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              E-mail *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@usp.br"
              className="w-full p-3 rounded-lg border border-gray-300 focus:border-[#002D62] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Perfil / Função *
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:border-[#002D62] outline-none"
            >
              <option value="STUDENT">Estudante de Pós-Graduação / Graduação</option>
              <option value="PROFESSOR">Docente / Pesquisador</option>
              <option value="ADMIN">Administrador / Curador</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Crie uma Senha Segura *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 rounded-lg border border-gray-300 focus:border-[#002D62] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#002D62] text-white font-semibold text-xs rounded-xl hover:bg-[#001A3B] transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4 text-[#F2A900]" />
            {loading ? 'Cadastrando...' : 'Concluir Cadastro'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-600 font-sans">
          Já possui conta cadastrada?{' '}
          <Link href="/login" className="font-bold text-[#002D62] hover:underline">
            Faça login aqui
          </Link>
        </div>
      </div>
    </div>
  );
}
