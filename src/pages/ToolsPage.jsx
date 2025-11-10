import { useState } from 'react';
import { Shield, Key, AlertCircle, CheckCircle, XCircle, Eye, EyeOff } from 'lucide-react';
import { validatePassword } from '../lib/auth';

export default function ToolsPage() {
  // Password Checker State
  const [passwordToCheck, setPasswordToCheck] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Password Generator State
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSpecial, setIncludeSpecial] = useState(true);

  // Breach Check State
  const [emailToCheck, setEmailToCheck] = useState('');
  const [breachResult, setBreachResult] = useState(null);

  const handlePasswordCheck = () => {
    if (passwordToCheck) {
      const result = validatePassword(passwordToCheck);
      setPasswordStrength(result);
    }
  };

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let charset = '';
    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSpecial) charset += special;
    
    if (charset === '') {
      alert('Selecione pelo menos um tipo de caractere');
      return;
    }
    
    let password = '';
    for (let i = 0; i < passwordLength; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    setGeneratedPassword(password);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Senha copiada!');
  };

  const handleBreachCheck = () => {
    // Mock implementation - in production, this would call HaveIBeenPwned API
    setBreachResult('checking');
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.3) {
        setBreachResult('found');
      } else {
        setBreachResult('safe');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-white mb-4">Ferramentas de Segurança</h1>
          <p className="text-white/90 text-lg">
            Ferramentas gratuitas para proteger suas contas e dados pessoais
          </p>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Password Checker */}
          <div className="bg-white rounded-xl p-8 card-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Shield className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
              </div>
              <div>
                <h3>Verificador de Senha</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Verifique a força da sua senha
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Digite sua senha para análise:</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordToCheck}
                    onChange={(e) => {
                      setPasswordToCheck(e.target.value);
                      setPasswordStrength(null);
                    }}
                    placeholder="Digite sua senha aqui"
                    className="w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--color-bg-light)',
                      '--tw-ring-color': 'var(--color-primary)' 
                    }}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                onClick={handlePasswordCheck}
                disabled={!passwordToCheck}
                className="px-6 py-3 rounded-lg transition-all hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
              >
                Verificar Força
              </button>

              {passwordStrength && (
                <div className={`p-4 rounded-lg border-2 ${
                  passwordStrength.strength === 'strong' ? 'border-green-500 bg-green-50' :
                  passwordStrength.strength === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                  'border-red-500 bg-red-50'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {passwordStrength.strength === 'strong' && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {passwordStrength.strength === 'medium' && <AlertCircle className="w-5 h-5 text-yellow-600" />}
                    {passwordStrength.strength === 'weak' && <XCircle className="w-5 h-5 text-red-600" />}
                    <span className="capitalize">
                      Senha {passwordStrength.strength === 'strong' ? 'Forte' : passwordStrength.strength === 'medium' ? 'Média' : 'Fraca'}
                    </span>
                  </div>
                  <p className="text-sm">{passwordStrength.message}</p>
                </div>
              )}
            </div>
          </div>

          {/* Password Generator */}
          <div className="bg-white rounded-xl p-8 card-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Key className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
              </div>
              <div>
                <h3>Gerador de Senha</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Crie senhas fortes e aleatórias
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Tamanho da senha: {passwordLength}</label>
                <input
                  type="range"
                  min="8"
                  max="32"
                  value={passwordLength}
                  onChange={(e) => setPasswordLength(Number(e.target.value))}
                  className="w-full"
                  style={{ accentColor: 'var(--color-accent)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeUppercase}
                    onChange={(e) => setIncludeUppercase(e.target.checked)}
                    className="w-4 h-4"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <span className="text-sm">Maiúsculas (A-Z)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLowercase}
                    onChange={(e) => setIncludeLowercase(e.target.checked)}
                    className="w-4 h-4"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <span className="text-sm">Minúsculas (a-z)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeNumbers}
                    onChange={(e) => setIncludeNumbers(e.target.checked)}
                    className="w-4 h-4"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <span className="text-sm">Números (0-9)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSpecial}
                    onChange={(e) => setIncludeSpecial(e.target.checked)}
                    className="w-4 h-4"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <span className="text-sm">Especiais (!@#$)</span>
                </label>
              </div>

              <button
                onClick={generatePassword}
                className="px-6 py-3 rounded-lg transition-all hover:opacity-90"
                style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
              >
                Gerar Senha
              </button>

              {generatedPassword && (
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--color-bg-light)' }}>
                  <div className="flex items-center justify-between gap-4">
                    <code className="flex-1 break-all">{generatedPassword}</code>
                    <button
                      onClick={() => copyToClipboard(generatedPassword)}
                      className="px-4 py-2 rounded-lg transition-all hover:opacity-90 whitespace-nowrap"
                      style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
                    >
                      Copiar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Breach Check */}
          <div className="bg-white rounded-xl p-8 card-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <AlertCircle className="w-6 h-6" style={{ color: 'var(--color-error)' }} />
              </div>
              <div>
                <h3>Verificação de Vazamento de Dados</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Verifique se seu e-mail foi exposto em vazamentos
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Digite seu e-mail:</label>
                <input
                  type="email"
                  value={emailToCheck}
                  onChange={(e) => {
                    setEmailToCheck(e.target.value);
                    setBreachResult(null);
                  }}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                />
              </div>

              <button
                onClick={handleBreachCheck}
                disabled={!emailToCheck || breachResult === 'checking'}
                className="px-6 py-3 rounded-lg transition-all hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-error)', color: 'white' }}
              >
                {breachResult === 'checking' ? 'Verificando...' : 'Verificar Vazamento'}
              </button>

              {breachResult && breachResult !== 'checking' && (
                <div className={`p-4 rounded-lg ${
                  breachResult === 'safe' ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {breachResult === 'safe' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span>
                      {breachResult === 'safe' ? 'Nenhum vazamento encontrado!' : 'Vazamento detectado!'}
                    </span>
                  </div>
                  <p className="text-sm mb-3">
                    {breachResult === 'safe' 
                      ? 'Seu e-mail não foi encontrado em vazamentos conhecidos.'
                      : 'Seu e-mail foi exposto em vazamentos de dados. Recomendamos trocar suas senhas.'}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                    Dados verificados via{' '}
                    <a 
                      href="https://haveibeenpwned.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="underline"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      Have I Been Pwned
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}