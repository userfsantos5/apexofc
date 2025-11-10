import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { isAuthenticated } from '../lib/auth';

export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-md w-full text-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Lock className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="mb-4">Conteúdo Protegido</h2>
          <p className="mb-8" style={{ color: 'var(--color-text-secondary)' }}>
            Você precisa criar uma account gratuita para acessar este conteúdo.
          </p>
          
          <div className="bg-white rounded-xl p-6 card-shadow mb-6">
            <h4 className="mb-4">Por que criar uma conta?</h4>
            <ul className="space-y-3 text-left text-sm">
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Acesso completo a todos os recursos educativos</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Ferramentas de segurança ilimitadas</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>E-books e artigos exclusivos</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>100% gratuito para sempre</span>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/cadastro')}
              className="flex-1 px-6 py-3 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
            >
              Criar Conta Gratuita
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex-1 px-6 py-3 rounded-lg transition-all hover:bg-gray-50"
              style={{ 
                border: '2px solid var(--color-primary)',
                color: 'var(--color-primary)'
              }}
            >
              Já Tenho Conta
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}