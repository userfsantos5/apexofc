import { useNavigate } from 'react-router-dom';
import { Target, Users, BookOpen, GraduationCap } from 'lucide-react';
import MissionCard from '../components/MissionCard';

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32 px-4 relative overflow-hidden">
        {/* Circuit pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }}>
            <p className="text-white text-sm">Projeto de Utilidade Pública</p>
          </div>
          
          <h1 className="text-white mb-6">
            O Ápice em Segurança de Dados
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Defendemos seus direitos digitais oferecendo ferramentas, informações e conhecimento gratuito para todos.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/blog')}
              className="px-8 py-3 rounded-lg transition-all hover:opacity-90 w-full sm:w-auto"
              style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)' }}
            >
              Explorar Recursos
            </button>
            <button
              onClick={() => navigate('/sobre')}
              className="px-8 py-3 rounded-lg transition-all hover:bg-white/10 w-full sm:w-auto"
              style={{
                border: '2px solid white',
                color: 'white'
              }}
            >
              Conheça o Ápice
            </button>
          </div>
        </div>
      </section>

      {/* Mission Cards Section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MissionCard
              icon={Target}
              title="Nossa Missão"
              description="Tornar a segurança digital acessível para todos os trabalhadores de educação e ferramenta gratuita."
            />
            <MissionCard
              icon={Users}
              title="Utilidade Pública"
              description="Projeto desenvolvido para servir à sociedade, sem fins lucrativos por estudantes de TI."
            />
            <MissionCard
              icon={BookOpen}
              title="Conhecimento Livre"
              description="Compartilhamos informações que todos têm direito de conhecer e usar."
            />
            <MissionCard
              icon={GraduationCap}
              title="Educação Contínua"
              description="Conteúdo sempre atualizado sobre as melhores práticas de proteção de dados."
            />
          </div>
        </div>
      </section>

      {/* Why Free Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">Por Que Tudo é Gratuito?</h2>
          <p className="mb-12 text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            A Apex é um projeto de utilidade pública desenvolvido por estudantes. Nossa missão é democratizar o acesso à segurança digital.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-success)', opacity: 0.2 }}
              >
                <span className="text-3xl">🎓</span>
              </div>
              <h4 className="mb-2">Projeto Acadêmico</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Desenvolvido como TCC por estudantes comprometidos com o impacto social.
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-primary)', opacity: 0.2 }}
              >
                <span className="text-3xl">🤝</span>
              </div>
              <h4 className="mb-2">Sem Fins Lucrativos</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Não comercializamos dados ou cobramos por serviços essenciais de segurança.
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-accent)', opacity: 0.2 }}
              >
                <span className="text-3xl">🌍</span>
              </div>
              <h4 className="mb-2">Acesso Universal</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Segurança digital é um direito, não um privilégio. Todos merecem proteção.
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
            Crie sua conta gratuita e acesse todos os recursos educativos e ferramentas de proteção.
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