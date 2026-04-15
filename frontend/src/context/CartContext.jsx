import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };

    case 'SET_DELIVERY_TYPE':
      return {
        ...state,
        deliveryType: action.payload,
        deliveryFee: action.payload === 'livraison' ? 500 : 0
      };

    case 'SET_ADDRESS':
      return {
        ...state,
        address: action.payload
      };

    default:
      return state;
  }
};

const initialState = {
  items: [],
  deliveryType: 'emporter',
  deliveryFee: 0,
  address: '',
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const savedCart = localStorage.getItem('noona_cart');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      parsed.items.forEach(item => {
        dispatch({ type: 'ADD_ITEM', payload: item });
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('noona_cart', JSON.stringify(state));
  }, [state]);

  const subtotal = state.items.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
  );

  const total = subtotal + state.deliveryFee;

  return (
    <CartContext.Provider value={{
      state,
      dispatch,
      subtotal,
      total,
      itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0)
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
