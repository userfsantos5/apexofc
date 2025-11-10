import { useNavigate } from 'react-router-dom';
import { BookOpen, MessageCircle, CheckSquare, Shield } from 'lucide-react';

export default function ServicesPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-white mb-4">O Que Oferecemos</h1>
          <p className="text-white/90 text-lg">
            Recursos completos e gratuitos para sua segurança digital
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Recursos Educativos */}
          <div className="bg-white rounded-xl p-8 card-shadow hover:card-shadow-hover transition-shadow">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: 'var(--color-bg-light)' }}
            >
              <BookOpen className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
            </div>
            <h3 className="mb-4">Recursos Educativos Gratuitos</h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Conteúdo completo e atualizado sobre segurança digital, proteção de dados e privacidade online. Aprenda no seu ritmo com materiais didáticos de qualidade.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Artigos detalhados sobre temas essenciais de segurança</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>E-books completos para download gratuito</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Guias práticos passo a passo</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Conteúdo atualizado mensalmente</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/blog')}
              className="px-6 py-3 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
            >
              Acessar Recursos
            </button>
          </div>

          {/* Orientação e Dúvidas */}
          <div className="bg-white rounded-xl p-8 card-shadow hover:card-shadow-hover transition-shadow">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: 'var(--color-bg-light)' }}
            >
              <MessageCircle className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
            </div>
            <h3 className="mb-4">Orientação e Dúvidas</h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Entre em contato com nossa equipe para esclarecer dúvidas sobre segurança digital, proteção de dados ou sobre o uso de nossas ferramentas.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Suporte por e-mail e formulário de contato</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Respostas claras e sem jargões técnicos</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Orientações personalizadas para sua situação</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Atendimento humano e acolhedor</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/contato')}
              className="px-6 py-3 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
            >
              Entrar em Contato
            </button>
          </div>

          {/* Ferramentas de Segurança */}
          <div className="bg-white rounded-xl p-8 card-shadow hover:card-shadow-hover transition-shadow">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: 'var(--color-bg-light)' }}
            >
              <CheckSquare className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
            </div>
            <h3 className="mb-4">Checklist de Segurança</h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Ferramentas práticas para verificar e melhorar sua segurança digital. Use nossos recursos para criar senhas fortes, verificar vazamentos e proteger seus dados.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Gerador de senhas seguras</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Verificador de força de senha</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Verificação de vazamento de dados</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span>Todas as ferramentas 100% gratuitas</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/ferramentas')}
              className="px-6 py-3 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary-dark)', color: 'white' }}
            >
              Usar Ferramentas
            </button>
          </div>
        </div>
      </section>

      {/* Why Free Section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h2 className="mb-6">Por Que Tudo é Gratuito?</h2>
          <p className="mb-12 text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            A Apex é um projeto de utilidade pública desenvolvido por estudantes. Nossa missão é democratizar o acesso à segurança digital.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 card-shadow">
              <div className="text-4xl mb-4">🎓</div>
              <h4 className="mb-2">Propósito Educacional</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Projeto acadêmico focado em impacto social e disseminação de conhecimento.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 card-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="mb-2">Sem Fins Lucrativos</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Não comercializamos dados ou serviços. Tudo permanece gratuito para sempre.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 card-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h4 className="mb-2">Direito Universal</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Segurança digital é um direito de todos, não um privilégio de poucos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-white mb-4">Pronto Para Começar?</h2>
          <p className="text-white/90 mb-8 text-lg">
            Crie sua conta gratuita e acesse todos os recursos e ferramentas de proteção.
          </p>
          <button
            onClick={() => navigate('/cadastro')}
            className="px-8 py-3 rounded-lg transition-all hover:opacity-90"
            style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)' }}
          >
            Criar Conta Gratuita
          </button>
        </div>
      </section>
    </div>
  );
}