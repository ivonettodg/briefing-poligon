import React, { useState } from 'react';
import { PoligonLogo } from './PoligonLogo';
import { Lock, Mail, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Success is handled by the onAuthStateChanged in App.tsx or callback
      onLoginSuccess();
    } catch (err: any) {
      console.error(err);
      let msg = 'Erro ao realizar login.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        msg = 'E-mail ou senha incorretos.';
      } else if (err.code === 'auth/too-many-requests') {
        msg = 'Muitas tentativas falhas. Tente novamente mais tarde.';
      }
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E0E5EC] flex items-center justify-center p-6 animate-fade-in">
      <div className="neu-flat p-8 md:p-10 w-full max-w-md flex flex-col items-center relative">
        
        {/* Back Button */}
        <button 
          onClick={onCancel}
          className="absolute top-6 left-6 text-gray-400 hover:text-[#0b1380] transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="mb-8 mt-2">
          <PoligonLogo className="h-8 w-auto" />
        </div>

        <h2 className="text-xl font-bold text-[#0b1380] mb-6 tracking-wide">Acesso Restrito</h2>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 neu-input text-gray-700"
                placeholder="nome@exemplo.com"
                autoFocus
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 neu-input text-gray-700"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100 animate-pulse">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full neu-btn neu-btn-primary py-4 mt-4 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Verificando...
              </>
            ) : (
              'Entrar no Dashboard'
            )}
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-200/50 w-full text-center">
            <p className="text-[10px] text-gray-400 font-mono">
                SECURE ACCESS • FIREBASE AUTH
            </p>
        </div>
      </div>
    </div>
  );
};
