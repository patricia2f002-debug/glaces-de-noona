import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatter';
import axios from 'axios';

const CartSidebar = ({ isOpen, onClose }) => {
  const { state, dispatch, subtotal, total, itemCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      dispatch({ type: 'REMOVE_ITEM', payload: id });
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: newQuantity } });
    }
  };

  const handleWhatsAppOrder = () => {
    const items = state.items
      .map(i => `- ${i.emoji} ${i.name} x${i.quantity} (${formatPrice(i.price * i.quantity)})`)
      .join('%0A');

    const mode = state.deliveryType === 'livraison' ? '🚚 Livraison' : '🏪 À emporter';
    const address = state.address ? `%0A📍 Adresse: ${state.address}` : '';

    const message = `🍨 *Commande LES GLACES DE NOONA*%0A%0A${mode}${address}%0A%0A📋 *Articles:*%0A${items}%0A%0A💰 *Total: ${formatPrice(total)}*%0A%0A💳 Paiement: Mobile Money / Espèces`;

    window.open(`https://wa.me/2290145155186?text=${message}`, '_blank');
  };

  const handleBackendOrder = async () => {
    if (!isAuthenticated) {
      alert('Veuillez vous connecter pour commander');
      return;
    }

    setIsProcessing(true);
    
    try {
      const orderData = {
        items: state.items,
        deliveryType: state.deliveryType,
        deliveryAddress: { fullAddress: state.address },
        deliveryFee: state.deliveryFee,
        subtotal,
        total
      };

      const response = await axios.post('/orders', orderData);
      
      setOrderNumber(response.data.order.orderNumber);
      setOrderComplete(true);
      
      setTimeout(() => {
        dispatch({ type: 'CLEAR_CART' });
        onClose();
        setOrderComplete(false);
      }, 3000);
    } catch (error) {
      alert('Erreur lors de la commande: ' + (error.response?.data?.message || 'Erreur serveur'));
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300">
        <div className="h-full flex flex-col">
          <div className="p-6 border-b bg-gradient-to-r from-pink-50 to-purple-50">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span>🛒</span> Votre Panier
                <span className="text-sm font-normal text-gray-500">
                  ({itemCount} article{itemCount > 1 ? 's' : ''})
                </span>
              </h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {state.items.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🍦</div>
                <p className="text-gray-400 text-lg">Votre panier est vide</p>
              </div>
            ) : (
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="text-4xl">{item.emoji}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-sm text-gray-500">{formatPrice(item.price)} / unité</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300">-</button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300">+</button>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 border-t bg-gray-50">
            <h3 className="font-semibold mb-3">Mode de livraison</h3>
            <div className="flex gap-3">
              <button onClick={() => dispatch({ type: 'SET_DELIVERY_TYPE', payload: 'emporter' })} className={`flex-1 py-3 px-4 rounded-xl font-medium ${state.deliveryType === 'emporter' ? 'bg-pink-600 text-white' : 'bg-white'}`}>🏪 À emporter</button>
              <button onClick={() => dispatch({ type: 'SET_DELIVERY_TYPE', payload: 'livraison' })} className={`flex-1 py-3 px-4 rounded-xl font-medium ${state.deliveryType === 'livraison' ? 'bg-purple-600 text-white' : 'bg-white'}`}>🚚 Livraison (+500F)</button>
            </div>

            {state.deliveryType === 'livraison' && (
              <input type="text" placeholder="Votre adresse complète" value={state.address} onChange={(e) => dispatch({ type: 'SET_ADDRESS', payload: e.target.value })} className="w-full mt-3 p-3 border rounded-xl" />
            )}
          </div>

          <div className="p-6 border-t bg-white">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between"><span>Sous-total</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span>Livraison</span><span>{formatPrice(state.deliveryFee)}</span></div>
              <div className="flex justify-between text-xl font-bold pt-2 border-t"><span>Total</span><span className="text-pink-600">{formatPrice(total)}</span></div>
            </div>

            {!orderComplete ? (
              <div className="space-y-2">
                <button onClick={handleBackendOrder} disabled={state.items.length === 0 || isProcessing} className={`w-full py-4 rounded-xl font-bold text-white ${state.items.length === 0 || isProcessing ? 'bg-gray-300' : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg'}`}>
                  {isProcessing ? '🍦 Traitement...' : (isAuthenticated ? 'Commander (Connecté)' : 'Se connecter pour commander')}
                </button>
                <button onClick={handleWhatsAppOrder} disabled={state.items.length === 0} className="w-full py-3 rounded-xl font-medium bg-green-500 text-white hover:bg-green-600">💬 Commander via WhatsApp</button>
              </div>
            ) : (
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-4xl mb-2">✅</div>
                <p className="font-bold text-green-600">Commande confirmée !</p>
                <p className="text-sm">N° {orderNumber}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
