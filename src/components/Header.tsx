import React from 'react';
import { Car, Phone, Mail, LogIn, LogOut, Shield, Bell, Plus } from 'lucide-react';

interface HeaderProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  onLoginClick: () => void;
  onLogout: () => void;
  username?: string;
  unreadCount?: number;
  onNotificationClick?: () => void;
  onAddCarClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isAuthenticated, 
  isAdmin, 
  onLoginClick, 
  onLogout, 
  username,
  unreadCount = 0,
  onNotificationClick,
  onAddCarClick
}) => {
  return (
    <header className="bg-black shadow-lg sticky top-0 z-50 border-b-2 border-red-600">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 p-2 rounded-lg">
              <img 
                src="/Imagem_do_WhatsApp_de_2025-08-14_as_07.00.32_2a567331.jpg" 
                alt="Auto Center Guaianases" 
                className="h-6 w-6 object-cover rounded"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Auto Center Guaianases</h1>
              <p className="text-sm text-red-400">Encontre seu carro ideal</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-white hover:text-red-400 transition-colors">Início</a>
            <a href="#carros" className="text-white hover:text-red-400 transition-colors">Carros</a>
          </nav>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <>
                    <button
                      onClick={onAddCarClick}
                      className="flex items-center space-x-1 bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors text-sm"
                    >
                      <Plus className="h-4 w-4" />
                      <span className="hidden sm:inline">Adicionar Carro</span>
                    </button>
                    
                    <button
                      onClick={onNotificationClick}
                      className="relative bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </button>
                  </>
                )}
                
                <div className="hidden lg:flex items-center space-x-2 bg-red-100 px-3 py-1 rounded-full">
                  <Shield className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium text-red-800">{username}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;