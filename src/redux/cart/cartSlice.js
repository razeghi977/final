import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    products: [],
  },

  reducers: {
    addToCart: (state, action) => {
      const product = state.products.find(
        (item) => item.id === action.payload.id,
      );
      if (product) {
        product.count += 1;
      } else {
        state.products.push({
          ...action.payload,
          count: 1,
        });
      }
    },

    removeFromCart: (state, action) => {
      state.products = state.products.filter(
        (item) => item.id !== action.payload,
      );
    },

    increase: (state, action) => {
      const product = state.products.find((item) => item.id === action.payload);
      if (product) product.count += 1;
    },

    decrease: (state, action) => {
      const product = state.products.find((item) => item.id === action.payload);
      if (product) {
        product.count -= 1;
        if (product.count <= 0) {
          state.products = state.products.filter(
            (item) => item.id !== action.payload,
          );
        }
      }
    },

    clearCart: (state) => {
      state.products = [];
    },
  },
});

export const { addToCart, removeFromCart, increase, decrease, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;