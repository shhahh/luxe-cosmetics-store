import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      // Har baar ek unique 'cartId' generate hoga taaki keys duplicate na hon
      return [...state, { ...action.item, cartId: Math.random() + Date.now() }];
    
    case 'REMOVE':
      // Sirf wahi item delete hoga jispar click kiya gaya hai (using cartId)
      return state.filter(item => item.cartId !== action.cartId);
      
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);