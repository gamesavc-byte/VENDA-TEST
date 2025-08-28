import React from 'react';
import { Edit, Heart, DollarSign } from 'lucide-react';
import { Car } from '../types/car';

interface CarCardProps {
  car: Car;
  isAdmin?: boolean;
  isAuthenticated?: boolean;
  onEdit?: (car: Car) => void;
  onPurchaseInterest?: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  car,
  isAdmin = false,
  isAuthenticated = false,
  onEdit,
  onPurchaseInterest,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-red-600 text-white px-2 py-1 rounded-full text-sm font-semibold">
            R$ {car.price.toLocaleString()}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {car.name}
        </h3>
        
        <div className="flex gap-2">
          {isAdmin && onEdit && (
            <button
              onClick={() => onEdit(car)}
              className="flex items-center justify-center px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200 flex-1"
            >
              <Edit className="w-4 h-4 mr-1" />
              Editar
            </button>
          )}
          
          {onPurchaseInterest && (
            <button
              onClick={() => onPurchaseInterest(car)}
              className="flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200 flex-1"
            >
              <Heart className="w-4 h-4 mr-1" />
              Interesse
            </button>
          )}
        </div>
      </div>
    </div>
  );
};