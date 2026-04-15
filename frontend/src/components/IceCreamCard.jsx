import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatter';

const IceCreamCard = ({ iceCream }) => {
  const { dispatch } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', payload: iceCream });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <div className={`
      relative group cursor-pointer
      bg-gradient-to-br ${iceCream.color}
      rounded-2xl p-6 border-2 ${iceCream.border}
      shadow-lg hover:shadow-2xl transition-all duration-300
      transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm
    `}>
      <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-lg px-3 py-1 border-2 border-gray-200">
        <span className="font-bold text-gray-800">{formatPrice(iceCream.price)}</span>
      </div>

      <div className="text-center">
        <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {iceCream.emoji}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {iceCream.name}
        </h3>
        <p className="text-xs text-gray-600 mb-4 line-clamp-2">
          {iceCream.description}
        </p>

        <button
          onClick={handleAdd}
          className={`
            w-full py-3 px-4 rounded-xl font-semibold
            transition-all duration-300 transform
            ${isAdded 
              ? 'bg-green-500 text-white scale-95' 
              : 'bg-white text-gray-800 hover:bg-gray-800 hover:text-white hover:shadow-lg'
            }
          `}
        >
          {isAdded ? '✓ Ajouté !' : 'Ajouter au panier'}
        </button>
      </div>
    </div>
  );
};

export default IceCreamCard;
