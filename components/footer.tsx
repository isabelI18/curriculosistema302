
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-gray-600">
            <span>© 2024 Sistema de Currículos. Todos os direitos reservados.</span>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
              Sobre
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
              Contato
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
              Privacidade
            </a>
            <div className="flex items-center space-x-1 text-gray-500 text-sm">
              <span>Feito com</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>para profissionais</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}