import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import IceCreamCard from './components/IceCreamCard';
import CartSidebar from './components/CartSidebar';
import AnimatedBackground from './components/AnimatedBackground';
import { iceCreams } from './data/iceCreams';

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10">
        <Header onCartClick={() => setIsCartOpen(true)} />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
            <div className="inline-block mb-4">
              <span className="text-6xl md:text-7xl animate-bounce inline-block">🍦</span>
              <span className="text-6xl md:text-7xl animate-bounce inline-block" style={{ animationDelay: '0.2s' }}>🍨</span>
              <span className="text-6xl md:text-7xl animate-bounce inline-block" style={{ animationDelay: '0.4s' }}>🍧</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-4">
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                LES GLACES
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                DE NOONA
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto font-medium">
              Des créations glacées artisanales qui fondent de plaisir
            </p>
            
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              <div className="bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                <span className="text-lg font-semibold text-gray-700">🍦 8 parfums d'exception</span>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                <span className="text-lg font-semibold text-gray-700">🚚 Livraison disponible</span>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
            <span className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full inline-block shadow-lg">
              Nos parfums qui font fondre
            </span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {iceCreams.map((iceCream) => (
              <IceCreamCard key={iceCream.id} iceCream={iceCream} />
            ))}
          </div>
        </section>

        <footer className="bg-white/40 backdrop-blur-md border-t border-white/50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
              🍨 LES GLACES DE NOONA
            </p>
            <p className="text-gray-600">L'art de la glace qui fond de plaisir</p>
            <p className="text-sm text-gray-500 mt-4">© 2024 - Tous droits réservés - Noona's Ice Cream</p>
          </div>
        </footer>

        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
