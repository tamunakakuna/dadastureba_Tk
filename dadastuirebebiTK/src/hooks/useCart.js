import { useState, useEffect, useCallback } from 'react';

export const useCart = () => {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopping-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });


  useEffect(() => {
    localStorage.setItem('shopping-cart', JSON.stringify(cart));
  }, [cart]);

 
  const addToCart = useCallback((product) => {
    setCart((prevCart) => {
    
      const itemExists = prevCart.find((item) => item.id === product.id);
      
      if (itemExists) {
       
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
     
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }, []);


  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  return { cart, addToCart, clearCart };
};