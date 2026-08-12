'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, Sparkles, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error || 'Credenciais inválidas. Verifique seu e-mail e senha.');
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (err: any) {
      setError('Erro ao realizar login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-card space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#002D62] to-[#001A3B] text-[#F2A900] flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#002D62]">Acessar o Radar da IA</h1>
          <p className="text-xs text-gray-500 font-sans">
            Entre com suas credenciais para cadastrar e avaliar ferramentas do PPGCI-USP.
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
              E-mail Institucional ou Pessoal *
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
              Senha de Acesso *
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
            <LogIn className="w-4 h-4 text-[#F2A900]" />
            {loading ? 'Autenticando...' : 'Entrar no Sistema'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-600 font-sans">
          Ainda não possui conta?{' '}
          <Link href="/register" className="font-bold text-[#002D62] hover:underline">
            Cadastre-se gratuitamente
          </Link>
        </div>
      </div>
    </div>
  );
}
