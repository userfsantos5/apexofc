import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import { getCurrentUser, logout } from '../lib/auth';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    // Update user state when auth changes
    const interval = setInterval(() => {
      setUser(getCurrentUser());
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleNavClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const menuItems = [
    { label: 'Início', path: '/' },
    { label: 'Sobre Nós', path: '/sobre' },
    { label: 'Serviços', path: '/servicos' },
    { label: 'Blog', path: '/blog', protected: true },
    { label: 'Ferramentas', path: '/ferramentas', protected: true },
    { label: 'Contato', path: '/contato' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavClick('/')}
          >
            <Shield className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
            <div>
              <div className="tracking-wide" style={{ color: 'var(--color-primary-dark)' }}>
                ápice
              </div>
              <div className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                a apex em segurança
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`transition-colors ${
                  location.pathname === item.path
                    ? 'font-medium'
                    : 'hover:opacity-70'
                }`}
                style={{
                  color: location.pathname === item.path ? 'var(--color-primary)' : 'var(--color-primary-dark)'
                }}
              >
                {item.label}
                {item.protected && !user && (
                  <span className="ml-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>🔒</span>
                )}
              </button>
            ))}
            
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Olá, {user.name}
                </span>
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleNavClick('/admin')}
                    className="px-4 py-2 rounded-lg transition-colors"
                    style={{
                      backgroundColor: location.pathname === '/admin' ? 'var(--color-primary)' : 'transparent',
                      color: location.pathname === '/admin' ? 'white' : 'var(--color-primary)',
                      border: location.pathname === '/admin' ? 'none' : '1px solid var(--color-primary)'
                    }}
                  >
                    Admin
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-lg transition-colors hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--color-error)',
                    color: 'white'
                  }}
                >
                  Sair
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('/login')}
                  className="px-4 py-2 rounded-lg transition-colors"
                  style={{
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary)'
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('/cadastro')}
                  className="px-4 py-2 rounded-lg transition-colors hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white'
                  }}
                >
                  Cadastro
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ color: 'var(--color-primary)' }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === item.path ? 'font-medium' : ''
                }`}
                style={{
                  backgroundColor: location.pathname === item.path ? 'var(--color-bg-light)' : 'transparent',
                  color: 'var(--color-primary-dark)'
                }}
              >
                {item.label}
                {item.protected && !user && (
                  <span className="ml-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>🔒</span>
                )}
              </button>
            ))}
            
            <div className="pt-3 border-t border-gray-200 space-y-2">
              {user ? (
                <>
                  <div className="px-4 py-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    Olá, {user.name}
                  </div>
                  {user.role === 'admin' && (
                    <button
                      onClick={() => handleNavClick('/admin')}
                      className="block w-full text-left px-4 py-2 rounded-lg transition-colors"
                      style={{
                        backgroundColor: location.pathname === '/admin' ? 'var(--color-primary)' : 'var(--color-bg-light)',
                        color: location.pathname === '/admin' ? 'white' : 'var(--color-primary-dark)'
                      }}
                    >
                      Painel Admin
                    </button>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 rounded-lg transition-colors"
                    style={{
                      backgroundColor: 'var(--color-error)',
                      color: 'white'
                    }}
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleNavClick('/login')}
                    className="block w-full text-left px-4 py-2 rounded-lg transition-colors"
                    style={{
                      backgroundColor: 'var(--color-bg-light)',
                      color: 'var(--color-primary-dark)'
                    }}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => handleNavClick('/cadastro')}
                    className="block w-full text-left px-4 py-2 rounded-lg transition-colors"
                    style={{
                      backgroundColor: 'var(--color-primary)',
                      color: 'white'
                    }}
                  >
                    Cadastro
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}