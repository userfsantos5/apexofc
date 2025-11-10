import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="gradient-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8" />
              <div>
                <div className="tracking-wide">ápice</div>
                <div className="text-xs opacity-80">a apex em segurança</div>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Defendemos seus direitos digitais oferecendo ferramentas, informações e conhecimento gratuito para todos.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/sobre')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Sobre Nós
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/servicos')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Serviços
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/blog')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/ferramentas')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Ferramentas
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contato')} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Contato
                </button>
              </li>
              <li>
                <a href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:contato@apex.org" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  contato@apex.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm opacity-80">+55 (11) 1234-5678</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span className="text-sm opacity-80">São Paulo, SP<br />Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-80">
              © 2025 Apex ONG. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}