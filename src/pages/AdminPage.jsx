import { useState, useEffect } from 'react';
import { Shield, Plus, Edit, Trash2, Users, FileText, BookOpen } from 'lucide-react';
import { getCurrentUser, isAdmin } from '../lib/auth';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('resources');
  const [showAddModal, setShowAddModal] = useState(false);
  const currentUser = getCurrentUser();

  // Mock data
  const [resources, setResources] = useState([
    { id: '1', type: 'article', title: 'Guia Completo de Senhas Seguras', description: 'Aprenda a criar senhas fortes...', date: '05 Nov 2025' },
    { id: '2', type: 'ebook', title: 'Segurança Digital para Iniciantes', description: 'E-book completo...', date: '01 Nov 2025' },
  ]);

  const [users, setUsers] = useState([
    { id: 'admin-1', name: 'Administrador', email: 'admin@apex.org', role: 'admin' },
  ]);

  // Check if user is admin
  useEffect(() => {
    if (!isAdmin()) {
      alert('Acesso negado. Apenas administradores podem acessar esta página.');
      window.location.href = '/';
    }
  }, []);

  const handleDeleteResource = (id) => {
    if (confirm('Tem certeza que deseja excluir este recurso?')) {
      setResources(resources.filter(r => r.id !== id));
    }
  };

  const handleDeleteUser = (id) => {
    if (id === currentUser?.id) {
      alert('Você não pode excluir sua própria conta.');
      return;
    }
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  if (!isAdmin()) {
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="gradient-dark py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-white" />
            <div>
              <h2 className="text-white">Painel Administrativo</h2>
              <p className="text-white/80 text-sm">Gerencie recursos e usuários da plataforma</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-b border-gray-200" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-6 py-4 transition-all ${
                activeTab === 'resources' 
                  ? 'border-b-2'
                  : 'opacity-60'
              }`}
              style={{ 
                borderColor: activeTab === 'resources' ? 'var(--color-primary)' : 'transparent',
                color: 'var(--color-primary-dark)'
              }}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Recursos
              </div>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-4 transition-all ${
                activeTab === 'users' 
                  ? 'border-b-2'
                  : 'opacity-60'
              }`}
              style={{ 
                borderColor: activeTab === 'users' ? 'var(--color-primary)' : 'transparent',
                color: 'var(--color-primary-dark)'
              }}
            >
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Usuários
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'resources' ? (
            <div>
              {/* Resources Header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="mb-1">Recursos Educativos</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    Gerencie artigos e e-books da plataforma
                  </p>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 rounded-lg transition-all hover:opacity-90 flex items-center gap-2"
                  style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
                >
                  <Plus className="w-5 h-5" />
                  Adicionar Recurso
                </button>
              </div>

              {/* Resources Table */}
              <div className="bg-white rounded-xl overflow-hidden card-shadow">
                <table className="w-full">
                  <thead style={{ backgroundColor: 'var(--color-bg-light)' }}>
                    <tr>
                      <th className="px-6 py-4 text-left text-sm">Tipo</th>
                      <th className="px-6 py-4 text-left text-sm">Título</th>
                      <th className="px-6 py-4 text-left text-sm">Data</th>
                      <th className="px-6 py-4 text-right text-sm">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resources.map((resource) => (
                      <tr key={resource.id} className="border-t border-gray-100">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {resource.type === 'article' ? (
                              <FileText className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
                            ) : (
                              <BookOpen className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                            )}
                            <span className="text-sm capitalize">{resource.type === 'article' ? 'Artigo' : 'E-book'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm">{resource.title}</p>
                            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                              {resource.description.substring(0, 50)}...
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                            {resource.date}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              className="p-2 rounded-lg transition-all hover:bg-gray-100"
                              style={{ color: 'var(--color-primary)' }}
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteResource(resource.id)}
                              className="p-2 rounded-lg transition-all hover:bg-red-50"
                              style={{ color: 'var(--color-error)' }}
                              title="Excluir"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div>
              {/* Users Header */}
              <div className="mb-6">
                <h3 className="mb-1">Usuários Cadastrados</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Visualize e gerencie usuários da plataforma
                </p>
              </div>

              {/* Users Table */}
              <div className="bg-white rounded-xl overflow-hidden card-shadow">
                <table className="w-full">
                  <thead style={{ backgroundColor: 'var(--color-bg-light)' }}>
                    <tr>
                      <th className="px-6 py-4 text-left text-sm">Nome</th>
                      <th className="px-6 py-4 text-left text-sm">E-mail</th>
                      <th className="px-6 py-4 text-left text-sm">Função</th>
                      <th className="px-6 py-4 text-right text-sm">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-t border-gray-100">
                        <td className="px-6 py-4">
                          <span className="text-sm">{user.name}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                            {user.email}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span 
                            className="inline-block px-3 py-1 rounded-full text-xs"
                            style={{ 
                              backgroundColor: user.role === 'admin' ? 'var(--color-primary)' : 'var(--color-bg-light)',
                              color: user.role === 'admin' ? 'white' : 'var(--color-primary-dark)'
                            }}
                          >
                            {user.role === 'admin' ? 'Administrador' : 'Usuário'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              className="p-2 rounded-lg transition-all hover:bg-gray-100"
                              style={{ color: 'var(--color-primary)' }}
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            {user.id !== currentUser?.id && (
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="p-2 rounded-lg transition-all hover:bg-red-50"
                                style={{ color: 'var(--color-error)' }}
                                title="Excluir"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Add Modal (Simplified) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full">
            <h3 className="mb-4">Adicionar Novo Recurso</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Funcionalidade em desenvolvimento. Em produção, este formulário permitirá adicionar novos artigos e e-books.
            </p>
            <button
              onClick={() => setShowAddModal(false)}
              className="w-full px-4 py-2 rounded-lg transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}