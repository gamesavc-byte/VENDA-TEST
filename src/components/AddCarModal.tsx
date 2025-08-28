import React, { useState } from 'react';
import { X, Save, Upload, Plus } from 'lucide-react';
import { Car } from '../types/car';

interface AddCarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newCar: Omit<Car, 'id'>) => void;
}

const AddCarModal: React.FC<AddCarModalProps> = ({ isOpen, onClose, onSave }) => {
  const [newCar, setNewCar] = useState<Omit<Car, 'id'>>({
    name: '',
    brand: '',
    year: new Date().getFullYear(),
    price: 0,
    mileage: 0,
    fuel: 'Flex',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: '',
    features: []
  });
  const [newFeature, setNewFeature] = useState('');

  const handleInputChange = (field: keyof Omit<Car, 'id'>, value: string | number) => {
    setNewCar(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setNewCar(prev => ({
          ...prev,
          image: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setNewCar(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setNewCar(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!newCar.name || !newCar.brand || !newCar.description) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    onSave(newCar);
    
    // Reset form
    setNewCar({
      name: '',
      brand: '',
      year: new Date().getFullYear(),
      price: 0,
      mileage: 0,
      fuel: 'Flex',
      transmission: 'Manual',
      image: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: '',
      features: []
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-2xl font-bold text-gray-800">Adicionar Novo Veículo</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imagem do Veículo
              </label>
              <div className="space-y-4">
                <img
                  src={newCar.image}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Escolher Imagem</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Veículo *
                </label>
                <input
                  type="text"
                  value={newCar.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Ex: BMW X5"
                />
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Preço (R$)
                 </label>
                 <input
                   type="number"
                   value={editedCar.price}
                   onChange={(e) => handleInputChange('price', parseInt(e.target.value))}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                   min="0"
                 />
              </div>
            </div>
          </div>

        </div>

        <div className="flex items-center justify-end space-x-4 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Adicionar Veículo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCarModal;