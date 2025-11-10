import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { validateEmail } from '../lib/auth';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    
    if (!validateEmail(formData.email)) {
      alert('Por favor, digite um e-mail válido.');
      return;
    }
    
    // Mock submission
    setFormStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => {
      setFormStatus('idle');
    }, 5000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-white mb-4">Entre em Contato</h1>
          <p className="text-white/90 text-lg">
            Estamos aqui para ajudar com suas dúvidas sobre segurança digital
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Mail className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">E-mail</h4>
              <a 
                href="mailto:contato@apex.org" 
                className="text-sm hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-primary)' }}
              >
                contato@apex.org
              </a>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Phone className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Telefone</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                +55 (11) 1234-5678
              </p>
            </div>

            {/* Address */}
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <MapPin className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Endereço</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                São Paulo, SP<br />Brasil
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto bg-white rounded-xl p-8 card-shadow">
            <h3 className="mb-6 text-center">Envie sua Mensagem</h3>
            
            {formStatus === 'success' && (
              <div 
                className="mb-6 p-4 rounded-lg"
                style={{ backgroundColor: '#d4edda', border: '1px solid #c3e6cb', color: '#155724' }}
              >
                ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm mb-2">Nome Completo *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Digite seu nome"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">E-mail *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Assunto *</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Sobre o que você quer falar?"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Mensagem *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Digite sua mensagem aqui..."
                  rows={6}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 resize-none"
                  style={{ 
                    borderColor: 'var(--color-bg-light)',
                    '--tw-ring-color': 'var(--color-primary)' 
                  }}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg transition-all hover:opacity-90 flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--color-primary-dark)', color: 'white' }}
              >
                <Send className="w-5 h-5" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Perguntas Frequentes</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6">
              <h4 className="mb-2">Quanto tempo leva para receber uma resposta?</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Respondemos todas as mensagens em até 48 horas úteis.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h4 className="mb-2">A Apex oferece consultoria paga?</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Não. Todos os nossos serviços são gratuitos e sempre serão. Nossa missão é democratizar a segurança digital.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h4 className="mb-2">Posso sugerir temas para novos conteúdos?</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Sim! Adoramos receber sugestões da comunidade. Entre em contato e compartilhe suas ideias.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}