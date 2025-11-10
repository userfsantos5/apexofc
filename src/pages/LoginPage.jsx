import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, AlertCircle } from 'lucide-react';
import { login, validateEmail } from '../lib/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Por favor, digite um e-mail válido.');
      return;
    }

    // Attempt login
    const result = login(email, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="mb-2">Bem-vindo de Volta</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Entre com sua conta para acessar todos os recursos
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl p-8 card-shadow">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div 
                className="p-4 rounded-lg flex items-start gap-3"
                style={{ backgroundColor: '#f8d7da', border: '1px solid #f5c6cb', color: '#721c24' }}
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div>
              <label className="block text-sm mb-2">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4"
                  style={{ accentColor: 'var(--color-primary)' }}
                />
                <span style={{ color: 'var(--color-text-secondary)' }}>Lembrar de mim</span>
              </label>
              <button 
                type="button"
                className="hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-primary)' }}
              >
                Esqueci a senha
              </button>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
            >
              Entrar
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Ainda não tem uma conta?{' '}
              <button 
                onClick={() => navigate('/cadastro')}
                className="hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-primary)' }}
              >
                Cadastre-se gratuitamente
              </button>
            </p>
          </div>

          {/* Demo Info */}
          <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--color-bg-light)' }}>
            <p className="text-xs mb-2" style={{ color: 'var(--color-text-secondary)' }}>
              <strong>Demo:</strong> Use as credenciais abaixo para testar:
            </p>
            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              Admin: admin@apex.org / admin123<br />
              Ou crie sua própria conta
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}