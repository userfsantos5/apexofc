import { Shield, Heart, Lightbulb, Users, Target, TrendingUp, Globe } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-white mb-4">Sobre Nós</h1>
          <p className="text-white/90 text-lg">
            Conheça a missão, valores e equipe por trás da Apex ONG
          </p>
        </div>
      </section>

      {/* Nossa Origem */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-xl overflow-hidden card-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1633457897190-8c8c23a12c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwdGVhbSUyMG1lZXRpbmd8ZW58MXx8fHwxNzYyNzI1OTgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipe Apex"
                className="w-full h-80 object-cover"
              />
            </div>
            <div>
              <h2 className="mb-6">Nossa Origem</h2>
              <p className="mb-4">
                A Apex surgiu da necessidade identificada por estudantes de Tecnologia da Informação de democratizar o acesso à segurança digital. Em um mundo cada vez mais conectado, percebemos que informações essenciais sobre proteção de dados estavam restritas a especialistas ou disponíveis apenas mediante pagamento.
              </p>
              <p className="mb-4">
                Decidimos mudar isso. Criamos uma plataforma completa, gratuita e acessível, onde qualquer pessoa pode aprender sobre segurança digital, usar ferramentas de proteção e se manter atualizada sobre as melhores práticas.
              </p>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Este projeto começou como um Trabalho de Conclusão de Curso (TCC), mas rapidamente evoluiu para uma iniciativa de utilidade pública real, servindo a comunidade e promovendo a conscientização digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Missão */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="mb-6">Nossa Missão</h2>
              <p className="mb-4">
                Tornar a segurança digital acessível para todos, independente de conhecimento técnico ou poder aquisitivo. Acreditamos que a proteção de dados pessoais é um direito fundamental na era digital.
              </p>
              <p className="mb-6">
                Oferecemos recursos educativos, ferramentas práticas e orientações claras para que qualquer pessoa possa proteger sua privacidade online e navegar com segurança no mundo digital.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1" style={{ color: 'var(--color-success)' }}>✓</div>
                  <p>Educação em segurança digital gratuita e de qualidade</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1" style={{ color: 'var(--color-success)' }}>✓</div>
                  <p>Ferramentas práticas para proteção de dados pessoais</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1" style={{ color: 'var(--color-success)' }}>✓</div>
                  <p>Conteúdo atualizado sobre ameaças e boas práticas</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 bg-white rounded-xl overflow-hidden card-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1632910110458-435eb54b8d9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwc2VjdXJpdHklMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MjcyMzg3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Segurança Digital"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Nossos Valores</h2>
            <p className="max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              Princípios que guiam todas as nossas ações e decisões
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Globe className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Acessibilidade</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Conteúdo claro e ferramentas simples para todos os públicos.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Heart className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Transparência</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Abertura total sobre processos, dados e funcionamento.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Lightbulb className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Educação</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Compartilhar conhecimento é empoderar pessoas.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-bg-light)' }}
              >
                <Users className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 className="mb-2">Comunidade</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Construir juntos um ambiente digital mais seguro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quem Está Por Trás */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Users className="w-10 h-10 text-white" />
            </div>
            <h2 className="mb-4">Quem Está Por Trás</h2>
            <p className="max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              A Apex é mantida por estudantes e profissionais de TI comprometidos com a democratização da segurança digital
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <Target className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--color-primary)' }} />
              <h4 className="mb-3">Projeto TCC</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Iniciado como Trabalho de Conclusão de Curso em Tecnologia da Informação, com foco em impacto social.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <Shield className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--color-primary)' }} />
              <h4 className="mb-3">Projeto Real</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Evoluiu para uma plataforma completa que serve ativamente a comunidade com ferramentas e conteúdo.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 card-shadow text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--color-primary)' }} />
              <h4 className="mb-3">Utilidade Pública</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Mantém-se 100% gratuito e acessível, cumprindo sua missão de servir à sociedade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Compromisso */}
      <section className="gradient-dark py-16 px-4 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-white mb-4">Nosso Compromisso</h2>
            <p className="text-white/90">
              Garantias que fazemos para todos os nossos usuários
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎁</span>
              </div>
              <h4 className="text-white mb-2">Sempre Gratuito</h4>
              <p className="text-white/80 text-sm">
                Todos os recursos e ferramentas permanecerão gratuitos para sempre.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔄</span>
              </div>
              <h4 className="text-white mb-2">Sempre Atualizado</h4>
              <p className="text-white/80 text-sm">
                Conteúdo constantemente revisado e atualizado com as melhores práticas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌟</span>
              </div>
              <h4 className="text-white mb-2">Sempre Para Todos</h4>
              <p className="text-white/80 text-sm">
                Sem barreiras de acesso, idioma ou conhecimento técnico prévio.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}