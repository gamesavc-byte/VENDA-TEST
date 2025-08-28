import React from 'react';
import { Car, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t-2 border-red-600">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-red-600 p-2 rounded-lg">
                <img 
                  src="/Imagem_do_WhatsApp_de_2025-08-14_as_07.00.32_2a567331.jpg" 
                  alt="Auto Center Guaianases" 
                  className="h-6 w-6 object-cover rounded"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">Auto Center Guaianases</h3>
                <p className="text-sm text-red-400">Encontre seu carro ideal</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Mais de 10 anos conectando pessoas aos seus carros dos sonhos. 
              Qualidade, confiança e atendimento personalizado.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Navegação</h4>
            <ul className="space-y-3">
              <li><a href="#inicio" className="text-gray-300 hover:text-red-400 transition-colors">Início</a></li>
              <li><a href="#carros" className="text-gray-300 hover:text-red-400 transition-colors">Carros</a></li>
              <li><a href="#sobre" className="text-gray-300 hover:text-red-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#contato" className="text-gray-300 hover:text-red-400 transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Serviços</h4>
            <ul className="space-y-3 text-gray-300">
              <li>Financiamento</li>
              <li>Seguro Auto</li>
              <li>Garantia Estendida</li>
              <li>Test Drive</li>
              <li>Avaliação</li>
              <li>Manutenção</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>contato@automax.com</span>
              </div>
              <div className="flex items-start space-x-2 text-gray-300">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Av. Paulista, 1000<br />Bela Vista - São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-red-600">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-300 text-sm">
              © 2024 Auto Center Guaianases. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-red-400 text-sm transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 text-sm transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;