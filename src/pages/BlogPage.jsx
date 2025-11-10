import { useState } from 'react';
import { Search, BookOpen, FileText, Download, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const mockResources = [
  {
    id: '1',
    type: 'article',
    title: 'Guia Completo de Senhas Seguras',
    description: 'Aprenda a criar e gerenciar senhas fortes que protegem suas contas contra ataques.',
    image: 'https://images.unsplash.com/photo-1635237393049-55046279ebb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '05 Nov 2025'
  },
  {
    id: '2',
    type: 'article',
    title: 'Autenticação de Dois Fatores: O Que É e Como Usar',
    description: 'Entenda como a autenticação em duas etapas adiciona uma camada extra de segurança.',
    image: 'https://images.unsplash.com/photo-1654588831193-0285dab84d5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '28 Out 2025'
  },
  {
    id: '3',
    type: 'article',
    title: 'Como Identificar E-mails de Phishing',
    description: 'Aprenda a reconhecer tentativas de phishing e proteger suas informações pessoais.',
    image: 'https://images.unsplash.com/photo-1603985529862-9e12198c9a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '15 Out 2025'
  },
  {
    id: '4',
    type: 'ebook',
    title: 'Segurança Digital para Iniciantes',
    description: 'E-book completo com tudo que você precisa saber para se proteger online.',
    image: 'https://images.unsplash.com/photo-1643913398973-f8e24bf6d1c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '01 Nov 2025',
    size: '2.5 MB'
  },
  {
    id: '5',
    type: 'ebook',
    title: 'Privacidade na Internet: Manual Prático',
    description: 'Guia detalhado sobre como manter sua privacidade em redes sociais e navegação.',
    image: 'https://images.unsplash.com/photo-1643913398973-f8e24bf6d1c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '20 Out 2025',
    size: '3.1 MB'
  },
  {
    id: '6',
    type: 'article',
    title: 'VPN: Para Que Serve e Como Escolher',
    description: 'Descubra como as VPNs protegem sua conexão e quais critérios usar na escolha.',
    image: 'https://images.unsplash.com/photo-1632910110458-435eb54b8d9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    date: '10 Out 2025'
  }
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('article');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = mockResources
    .filter(resource => resource.type === selectedCategory)
    .filter(resource => 
      searchQuery === '' || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-white mb-4">Recursos Educativos</h1>
          <p className="text-white/90 text-lg mb-8">
            Conteúdo gratuito e atualizado sobre segurança digital e proteção de dados
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-secondary)' }} />
              <input
                type="text"
                placeholder="Buscar recursos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-transparent focus:outline-none focus:border-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 px-4 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setSelectedCategory('article')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                selectedCategory === 'article' 
                  ? 'shadow-md' 
                  : 'hover:bg-gray-50'
              }`}
              style={{
                backgroundColor: selectedCategory === 'article' ? 'var(--color-primary)' : 'white',
                color: selectedCategory === 'article' ? 'white' : 'var(--color-primary-dark)',
                border: selectedCategory === 'article' ? 'none' : '2px solid var(--color-bg-light)'
              }}
            >
              <FileText className="w-5 h-5" />
              Artigos
            </button>
            <button
              onClick={() => setSelectedCategory('ebook')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                selectedCategory === 'ebook' 
                  ? 'shadow-md' 
                  : 'hover:bg-gray-50'
              }`}
              style={{
                backgroundColor: selectedCategory === 'ebook' ? 'var(--color-primary)' : 'white',
                color: selectedCategory === 'ebook' ? 'white' : 'var(--color-primary-dark)',
                border: selectedCategory === 'ebook' ? 'none' : '2px solid var(--color-bg-light)'
              }}
            >
              <BookOpen className="w-5 h-5" />
              E-books
            </button>
          </div>
        </div>
      </section>

      {/* Category Banner */}
      <section className="py-12 px-4" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-6xl mx-auto">
          {selectedCategory === 'article' ? (
            <div className="relative rounded-xl overflow-hidden h-48 flex items-center justify-center gradient-primary">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,.05) 49%, rgba(255,255,255,.05) 51%, transparent 52%)',
                  backgroundSize: '20px 20px'
                }}></div>
              </div>
              <div className="relative z-10 text-center">
                <FileText className="w-16 h-16 text-white mx-auto mb-4" />
                <h2 className="text-white mb-2">Artigos</h2>
                <p className="text-white/90">Conteúdo detalhado sobre segurança digital</p>
              </div>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden h-48 flex items-center justify-center gradient-dark">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,.05) 49%, rgba(255,255,255,.05) 51%, transparent 52%)',
                  backgroundSize: '20px 20px'
                }}></div>
              </div>
              <div className="relative z-10 text-center">
                <BookOpen className="w-16 h-16 text-white mx-auto mb-4" />
                <h2 className="text-white mb-2">E-books</h2>
                <p className="text-white/90">Guias completos para download gratuito</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Nenhum recurso encontrado.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="bg-white rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-shadow">
                  <div className="h-48 overflow-hidden">
                    <ImageWithFallback
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-4 h-4" style={{ color: 'var(--color-text-secondary)' }} />
                      <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        {resource.date}
                      </span>
                      {resource.size && (
                        <>
                          <span style={{ color: 'var(--color-text-secondary)' }}>•</span>
                          <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                            {resource.size}
                          </span>
                        </>
                      )}
                    </div>
                    <h4 className="mb-2">{resource.title}</h4>
                    <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                      {resource.description}
                    </p>
                    <button
                      className="w-full px-4 py-2 rounded-lg transition-all hover:opacity-90 flex items-center justify-center gap-2"
                      style={{ 
                        backgroundColor: resource.type === 'article' ? 'var(--color-primary)' : 'var(--color-accent)',
                        color: 'white' 
                      }}
                    >
                      {resource.type === 'article' ? (
                        <>
                          <FileText className="w-4 h-4" />
                          Ler Artigo
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          Baixar E-book
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}