import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarGallery from './components/CarGallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import AddCarModal from './components/AddCarModal';
import NotificationPanel from './components/NotificationPanel';
import { useAuth } from './hooks/useAuth';
import { useCarData } from './hooks/useCarData';
import { useNotifications } from './hooks/useNotifications';

function App() {
  const { isAuthenticated, isAdmin, username, login, logout } = useAuth();
  const { cars, updateCar, addCar, deleteCar } = useCarData();
  const { 
    notifications, 
    unreadCount, 
    addNotification, 
    markAsRead, 
    markAllAsRead, 
    clearNotifications 
  } = useNotifications();
  
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAddCarModal, setShowAddCarModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handlePurchaseInterest = (carName: string, customerInfo: any) => {
    addNotification({
      type: 'purchase_interest',
      title: 'Interesse de Compra',
      message: `Cliente demonstrou interesse em ${carName}`,
      carName,
      customerInfo
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 bg-opacity-90">
      <Header 
        isAuthenticated={isAuthenticated}
        isAdmin={isAdmin}
        username={username}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={logout}
        unreadCount={unreadCount}
        onNotificationClick={() => setShowNotifications(true)}
        onAddCarClick={() => setShowAddCarModal(true)}
      />
      
      <main>
        <Hero onSearch={setSearchTerm} />
        <CarGallery 
          cars={cars}
          isAdmin={isAdmin}
         isAuthenticated={isAuthenticated}
          onUpdateCar={updateCar}
          onDeleteCar={deleteCar}
          onPurchaseInterest={handlePurchaseInterest}
          searchTerm={searchTerm}
        />
        <ContactForm />
      </main>
      
      <Footer />
      
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={login}
      />
      
      <AddCarModal
        isOpen={showAddCarModal}
        onClose={() => setShowAddCarModal(false)}
        onSave={addCar}
      />
      
      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
        onClearAll={clearNotifications}
      />
    </div>
  );
}

export default App;