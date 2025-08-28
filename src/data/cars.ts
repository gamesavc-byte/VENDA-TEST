import { Car } from '../types/car';

export const cars: Car[] = [
  {
    id: '1',
    name: 'BMW X5',
    brand: 'BMW',
    year: 2022,
    price: 85000,
    mileage: 15000,
    fuel: 'Gasolina',
    transmission: 'Automático',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'SUV de luxo em perfeitas condições, com todos os opcionais.',
    features: ['Ar Condicionado', 'Direção Hidráulica', 'Vidros Elétricos', 'Trava Elétrica', 'GPS', 'Câmera de Ré']
  },
  {
    id: '2',
    name: 'Honda Civic',
    brand: 'Honda',
    year: 2021,
    price: 45000,
    mileage: 25000,
    fuel: 'Flex',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Sedan esportivo com baixo consumo e alta durabilidade.',
    features: ['Ar Condicionado', 'Direção Elétrica', 'Vidros Elétricos', 'Trava Elétrica', 'Sensor de Estacionamento']
  },
  {
    id: '3',
    name: 'Toyota Corolla',
    brand: 'Toyota',
    year: 2023,
    price: 52000,
    mileage: 8000,
    fuel: 'Híbrido',
    transmission: 'CVT',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Modelo híbrido mais econômico da categoria, praticamente zero km.',
    features: ['Ar Condicionado', 'Piloto Automático', 'Vidros Elétricos', 'Central Multimídia', 'Sensores', 'Câmera 360°']
  },
  {
    id: '4',
    name: 'Volkswagen Golf',
    brand: 'Volkswagen',
    year: 2020,
    price: 38000,
    mileage: 35000,
    fuel: 'Flex',
    transmission: 'Automático',
    image: 'https://images.pexels.com/photos/1118654/pexels-photo-1118654.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Hatchback compacto e confiável, ideal para cidade.',
    features: ['Ar Condicionado', 'Direção Elétrica', 'Vidros Elétricos', 'Bluetooth', 'USB']
  },
  {
    id: '5',
    name: 'Ford Mustang',
    brand: 'Ford',
    year: 2021,
    price: 95000,
    mileage: 12000,
    fuel: 'Gasolina',
    transmission: 'Automático',
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Esportivo clássico americano, motor V8 com muito desempenho.',
    features: ['Ar Condicionado', 'Bancos em Couro', 'Sistema de Som Premium', 'Rodas Esportivas', 'Suspensão Esportiva']
  },
  {
    id: '6',
    name: 'Chevrolet Onix',
    brand: 'Chevrolet',
    year: 2023,
    price: 28000,
    mileage: 5000,
    fuel: 'Flex',
    transmission: 'Manual',
    image: 'https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Compacto econômico, perfeito como primeiro carro ou para economia urbana.',
    features: ['Ar Condicionado', 'Direção Hidráulica', 'Vidros Elétricos', 'Trava Elétrica', 'Rádio']
  }
];