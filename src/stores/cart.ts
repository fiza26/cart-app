import { defineStore } from "pinia";
import type { Product, CartItem } from "../types/Product";

export const useCartStore = defineStore("cart", {
  state: () => {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");

    return {
      cart: Array.isArray(saved) ? (saved as CartItem[]) : [],
    };
  },

  getters: {
    totalPrice: (state) =>
      state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },

  actions: {
    saveCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    addToCart(product: Product) {
      const existing = this.cart.find((i) => i.id === product.id);

      if (existing) {
        existing.quantity++;
      } else {
        this.cart.push({ ...product, quantity: 1 });
      }

      this.saveCart();
    },

    removeItem(id: number) {
      this.cart = this.cart.filter((item) => item.id !== id);
      this.saveCart();
    },

    increment(id: number) {
      const item = this.cart.find((i) => i.id === id);
      if (item) item.quantity++;
      this.saveCart();
    },

    decrement(id: number) {
      const item = this.cart.find((i) => i.id === id);
      if (item && item.quantity > 1) item.quantity--;
      this.saveCart();
    },
  },
});
