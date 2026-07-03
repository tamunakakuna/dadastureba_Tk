import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  items: localStorage.getItem('redux-cart') 
    ? JSON.parse(localStorage.getItem('redux-cart')) 
    : [],
};


const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
      
    
      localStorage.setItem('redux-cart', JSON.stringify(state.items));
    },
 
    clearCart: (state) => {
      state.items = [];
      localStorage.setItem('redux-cart', JSON.stringify([]));
    },
  },
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;