import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Mail, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { signup, validateEmail, validatePassword } from '../lib/auth';

export default function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(null);

  const handlePasswordChange = (password) => {
    setFormData({ ...formData, password });
    if (password) {
      setPasswordStrength(validatePassword(password));
    } else {
      setPasswordStrength(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Por favor, digite um e-mail válido.');
      return;
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.valid) {
      setError(passwordValidation.message);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    if (!acceptedTerms) {
      setError('Você precisa aceitar os termos de uso para continuar.');
      return;
    }

    // Attempt signup
    const result = signup(formData.name, formData.email, formData.password);
    
    if (result.success) {
      setSuccess(true);
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      setAcceptedTerms(false);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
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
          <h2 className="mb-2">Criar Conta Gratuita</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Acesse recursos educativos e ferramentas de segurança
          </p>
        </div>

        {/* Signup Form */}
        <div className="bg-white rounded-xl p-8 card-shadow">
          {success ? (
            <div 
              className="p-6 rounded-lg text-center"
              style={{ backgroundColor: '#d4edda', border: '1px solid #c3e6cb', color: '#155724' }}
            >
              <CheckCircle className="w-12 h-12 mx-auto mb-4" />
              <h4 className="mb-2">Cadastro realizado com sucesso!</h4>
              <p className="text-sm">Redirecionando para o login...</p>
            </div>
          ) : (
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
                <label className="block text-sm mb-2">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Digite seu nome"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--color-bg-light)',
                      '--tw-ring-color': 'var(--color-primary)' 
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                    value={formData.password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--color-bg-light)',
                      '--tw-ring-color': 'var(--color-primary)' 
                    }}
                  />
                </div>
                {passwordStrength && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      <div 
                        className="h-1 flex-1 rounded"
                        style={{ 
                          backgroundColor: passwordStrength.strength === 'weak' ? '#D32F2F' : 
                                         passwordStrength.strength === 'medium' ? '#FFA500' : '#06D246'
                        }}
                      />
                      <div 
                        className="h-1 flex-1 rounded"
                        style={{ 
                          backgroundColor: passwordStrength.strength === 'medium' || passwordStrength.strength === 'strong' ? 
                                         (passwordStrength.strength === 'medium' ? '#FFA500' : '#06D246') : '#E0E0E0'
                        }}
                      />
                      <div 
                        className="h-1 flex-1 rounded"
                        style={{ 
                          backgroundColor: passwordStrength.strength === 'strong' ? '#06D246' : '#E0E0E0'
                        }}
                      />
                    </div>
                    <p className="text-xs" style={{ 
                      color: passwordStrength.strength === 'weak' ? '#D32F2F' : 
                             passwordStrength.strength === 'medium' ? '#FFA500' : '#06D246'
                    }}>
                      {passwordStrength.message}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2">Confirmar Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Digite a senha novamente"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--color-bg-light)',
                      '--tw-ring-color': 'var(--color-primary)' 
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="w-4 h-4 mt-1"
                    style={{ accentColor: 'var(--color-primary)' }}
                  />
                  <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    Eu aceito os{' '}
                    <a href="#" className="hover:opacity-70" style={{ color: 'var(--color-primary)' }}>
                      termos de uso
                    </a>
                    {' '}e a{' '}
                    <a href="#" className="hover:opacity-70" style={{ color: 'var(--color-primary)' }}>
                      política de privacidade
                    </a>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg transition-all hover:opacity-90"
                style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
              >
                Criar Conta
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Já tem uma conta?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-primary)' }}
              >
                Faça login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}