import React, { useState } from 'react';
import { X, Send, User, Car as IdCard, Phone } from 'lucide-react';
import { Car } from '../types/car';

interface PurchaseInterestModalProps {
  car: Car;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (customerInfo: any) => void;
}

const PurchaseInterestModal: React.FC<PurchaseInterestModalProps> = ({
  car,
  isOpen,
  onClose,
  onSubmit
}) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    id: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerInfo.name || !customerInfo.id || !customerInfo.phone) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    setIsSubmitting(true);
    
    // Simular delay de envio
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit(customerInfo);
    
    // Reset form
    setCustomerInfo({
      name: '',
      id: '',
      phone: ''
    });
    
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Demonstrar Interesse</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={car.image}
                alt={car.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-800">{car.name}</h3>
                <p className="text-red-600 font-semibold">R$ {car.price.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Digite seu nome completo"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                RG ou CPF
              </label>
              <div className="relative">
                <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={customerInfo.id}
                  onChange={(e) => handleInputChange('id', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Digite seu RG ou CPF"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>{isSubmitting ? 'Enviando...' : 'Demonstrar Interesse'}</span>
            </button>
          </form>
        </div>

        <div className="px-6 pb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 text-sm font-medium mb-1">Interesse Registrado</p>
            <p className="text-green-700 text-xs">
              Nossa equipe entrará em contato em breve para mais informações sobre o veículo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseInterestModal;