import { useState, useEffect } from 'react';
import { Car } from '../types/car';
import { cars as initialCars } from '../data/cars';
import { useNotifications } from './useNotifications';

const STORAGE_KEY = 'automax_cars_data';

export const useCarData = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const { addNotification } = useNotifications();

  useEffect(() => {
    const savedCars = localStorage.getItem(STORAGE_KEY);
    if (savedCars) {
      try {
        setCars(JSON.parse(savedCars));
      } catch (error) {
        setCars(initialCars);
      }
    } else {
      setCars(initialCars);
    }
  }, []);

  const updateCar = (updatedCar: Car) => {
    const newCars = cars.map(car => 
      car.id === updatedCar.id ? updatedCar : car
    );
    setCars(newCars);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCars));
  };

  const addCar = (newCar: Omit<Car, 'id'>) => {
    const carWithId: Car = {
      ...newCar,
      id: Date.now().toString()
    };

    const updatedCars = [...cars, carWithId];
    setCars(updatedCars);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCars));

    // Adicionar notificação
    addNotification({
      type: 'new_vehicle',
      title: 'Novo Veículo Adicionado',
      message: `${newCar.name} foi adicionado ao catálogo`
    });

    return carWithId;
  };

  const deleteCar = (carId: string) => {
    const updatedCars = cars.filter(car => car.id !== carId);
    setCars(updatedCars);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCars));
  };

  const updateCarImage = (carId: string, imageUrl: string) => {
    const newCars = cars.map(car => 
      car.id === carId ? { ...car, image: imageUrl } : car
    );
    setCars(newCars);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCars));
  };

  return {
    cars,
    updateCar,
    addCar,
    deleteCar,
    updateCarImage
  };
};