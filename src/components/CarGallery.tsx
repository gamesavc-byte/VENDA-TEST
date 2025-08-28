import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { Car } from '../types/car';
import { CarCard } from './CarCard';
import CarEditModal from './CarEditModal';
import PurchaseInterestModal from './PurchaseInterestModal';

interface CarGalleryProps {
  cars: Car[];
  isAdmin: boolean;
  isAuthenticated: boolean;
  onUpdateCar: (car: Car) => void;
  onDeleteCar: (carId: string) => void;
  onPurchaseInterest: (carName: string, customerInfo: any) => void;
  searchTerm?: string;
}

const CarGallery: React.FC<CarGalleryProps> = ({ cars, isAdmin, isAuthenticated, onUpdateCar, onDeleteCar, onPurchaseInterest, searchTerm: externalSearchTerm }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterBrand, setFilterBrand] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  
  const searchTerm = externalSearchTerm || '';

  const brands = ['all', ...Array.from(new Set(cars.map(car => car.brand)))];
  
  const filteredCars = cars.filter(car => {
    const brandMatch = filterBrand === 'all' || car.brand === filterBrand;
    const searchMatch = searchTerm === '' || 
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.year.toString().includes(searchTerm);
    
    let priceMatch = true;
    if (priceRange === 'under-30k') priceMatch = car.price < 30000;
    else if (priceRange === '30k-60k') priceMatch = car.price >= 30000 && car.price < 60000;
    else if (priceRange === 'over-60k') priceMatch = car.price >= 60000;
    
    return brandMatch && priceMatch && searchMatch;
  });

  const handleEditCar = (car: Car) => {
    setEditingCar(car);
  };

  const handleSaveCar = (updatedCar: Car) => {
    onUpdateCar(updatedCar);
    setEditingCar(null);
  };

  const handleDeleteCar = (carId: string) => {
    onDeleteCar(carId);
    setEditingCar(null);
  };

  const handlePurchaseInterest = (car: Car) => {
    setSelectedCar(car);
  };

  const handlePurchaseSubmit = (customerInfo: any) => {
    if (selectedCar) {
      onPurchaseInterest(selectedCar.name, customerInfo);
      setSelectedCar(null);
    }
  };
  return (
    <section id="carros" className="py-20 bg-black bg-opacity-90">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Nossos <span className="text-red-500">Veículos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore nossa seleção de veículos premium. {isAdmin && 'Como administrador, você pode editar as informações dos veículos.'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between mb-8 space-y-4 lg:space-y-0">
          <div className="flex flex-wrap items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-red-400" />
              <span className="font-medium text-white">Filtros:</span>
            </div>
            
            <select
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              {brands.map(brand => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'Todas as marcas' : brand}
                </option>
              ))}
            </select>

            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="all">Todos os preços</option>
              <option value="under-30k">Até R$ 30.000</option>
              <option value="30k-60k">R$ 30.000 - R$ 60.000</option>
              <option value="over-60k">Acima de R$ 60.000</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-300">
            Exibindo <span className="font-semibold">{filteredCars.length}</span> de <span className="font-semibold">{cars.length}</span> veículos
          </p>
        </div>

        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {filteredCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isAdmin={isAdmin}
             isAuthenticated={isAuthenticated}
              onEdit={handleEditCar}
              onPurchaseInterest={handlePurchaseInterest}
            />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-300 mb-4">Nenhum veículo encontrado com os filtros selecionados.</p>
            <button
              onClick={() => {
                setFilterBrand('all');
                setPriceRange('all');
              }}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}
        
        {editingCar && (
          <CarEditModal
            car={editingCar}
            isOpen={!!editingCar}
            onClose={() => setEditingCar(null)}
            onSave={handleSaveCar}
            onDelete={handleDeleteCar}
          />
        )}
        
        {selectedCar && (
          <PurchaseInterestModal
            car={selectedCar}
            isOpen={!!selectedCar}
            onClose={() => setSelectedCar(null)}
            onSubmit={handlePurchaseSubmit}
          />
        )}
      </div>
    </section>
  );
};

export default CarGallery;