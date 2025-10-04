import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-preto text-cinza py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-dourado text-xl font-heading mb-4">
              Lizzie Oliver
            </h3>
            <p className="text-sm font-body leading-relaxed">
              Escritora de Fantasia – Semifinalista do Prêmio Jabuti
            </p>
          </div>

          <div>
            <h4 className="text-dourado font-body font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <a href="#" className="hover:text-dourado transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-dourado transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-dourado transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-dourado font-body font-semibold mb-4">Redes Sociais</h4>
            <a
              href="https://instagram.com/lizzieolivervs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-sm font-body hover:text-dourado transition-colors"
            >
              <Instagram size={20} />
              <span>@lizzieolivervs</span>
            </a>
          </div>
        </div>

        <div className="border-t border-cinza/20 pt-8 text-center text-sm font-body">
          <p>© 2025 Lizzie Oliver – Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
}
