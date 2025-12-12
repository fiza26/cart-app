<script setup lang="ts">
import { useCartStore } from "../stores/cart";

const cart = useCartStore();

const products = [
    { id: 1, title: "Laptop", price: 1000000 },
    { id: 2, title: "Headphones", price: 500000 },
    { id: 3, title: "Mouse", price: 50000 },
];
</script>

<template>
    <div class="product-list-container">
        <h2 class="list-title">🛒 Available Products</h2>
        <div class="products-grid">
            <div v-for="p in products" :key="p.id" class="product-card">
                <div class="product-info">
                    <p class="product-title">{{ p.title }}</p>
                    <p class="product-price">Rp {{ p.price }}</p>
                </div>
                <button @click="cart.addToCart(p)" class="add-to-cart-btn">
                    + Add to Cart
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.product-list-container {
    padding: 2rem;
    background: #f7f9fc;
    border-radius: 12px;
    font-family: 'Inter', sans-serif;
    color: #2c3e50;
}

.list-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #2c3e50;
    margin-bottom: 1.5rem;
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
}

.product-card {
    background: #0f1b2b;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: 0.25s ease;
    display: flex;
    flex-direction: column;
}

.product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
}

.product-title {
    font-size: 1.2rem;
    font-weight: 600;
    color: white;
}

.product-price {
    font-size: 1.4rem;
    font-weight: 700;
    color: #3498db;
    margin-top: 4px;
}

.add-to-cart-btn {
    margin-top: auto;
    padding: 0.8rem;
    background: #3498db;
    color: white;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    font-size: 0.95rem;
    transition: 0.25s ease;
}

.add-to-cart-btn:hover {
    background: #2980b9;
}

.add-to-cart-btn:active {
    transform: scale(0.97);
}
</style>