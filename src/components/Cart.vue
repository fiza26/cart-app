<script setup lang="ts">
import { useCartStore } from "../stores/cart";

const cart = useCartStore();
</script>

<template>
    <div class="cart-container">
        <h2 class="cart-title">🛍️ Your Shopping Cart</h2>

        <div v-if="cart.cart.length === 0" class="empty-cart">
            Your cart is currently empty. Start adding some products!
        </div>

        <div v-else class="cart-items-list">
            <div v-for="item in cart.cart" :key="item.id" class="cart-item">
                <div class="item-details">
                    <p class="item-name">{{ item.title }}</p>
                    <p class="item-price">
                        Rp {{ item.price }}
                        <span class="item-quantity">× {{ item.quantity }}</span>
                    </p>
                </div>

                <div class="item-controls">
                    <button @click="cart.increment(item.id)" class="control-btn increment-btn">+</button>
                    <button @click="cart.decrement(item.id)" class="control-btn decrement-btn">-</button>
                    <button @click="cart.removeItem(item.id)" class="remove-btn">Remove</button>
                </div>
            </div>
        </div>

        <div v-if="cart.cart.length > 0" class="cart-summary">
            <h3 class="total-price-label">
                Grand Total:
                <span class="total-price-value">Rp {{ cart.totalPrice }}</span>
            </h3>
        </div>
    </div>
</template>

<style>
:root {
    --primary-color: #3498db;
    --secondary-color: #2980b9;
    --danger-color: #e74c3c;

    --text-light: #ecf4ff;
    --text-muted: #aac4e0;

    --bg-dark: #0f1b2b;
    --card-bg: #1b2a3b;
    --card-hover: #223549;
    --border: #2f4560;
}

.cart-container {
    max-width: 650px;
    margin: 0 auto;
    padding: 2rem;
    background: var(--bg-dark);
    border-radius: 14px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    font-family: "Inter", sans-serif;
    color: var(--text-light);
}

.cart-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary-color);
    margin-bottom: 1.5rem;
    border-bottom: 2px solid var(--border);
    padding-bottom: 0.5rem;
}

.empty-cart {
    text-align: center;
    padding: 2rem;
    background: var(--card-bg);
    border: 1px dashed var(--border);
    color: var(--text-muted);
    border-radius: 12px;
    font-style: italic;
}

.cart-items-list {
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
}

.cart-item {
    background: var(--card-bg);
    border: 1px solid var(--border);
    padding: 1.2rem 1.4rem;
    border-radius: 12px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    transition: 0.25s ease;
}

.cart-item:hover {
    background: var(--card-hover);
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
}

.item-name {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-light);
    margin-bottom: 6px;
}

.item-price {
    font-size: 1.45rem;
    font-weight: 700;
    color: var(--primary-color);
}

.item-quantity {
    color: var(--text-muted);
    font-size: 0.95rem;
}

.item-controls {
    display: flex;
    margin-top: 1rem;
    gap: 0.8rem;
    flex-wrap: wrap;
}

.control-btn {
    width: 40px;
    height: 40px;
    background: #15212f;
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--text-light);
    cursor: pointer;
    font-weight: 700;
    font-size: 1.2rem;
    transition: 0.2s ease;
}

.increment-btn:hover {
    background: var(--secondary-color);
}

.decrement-btn:hover {
    background: var(--primary-color);
}

.remove-btn {
    padding: 0.55rem 1.1rem;
    background: var(--danger-color);
    color: white;
    font-weight: 600;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    transition: 0.2s ease;
}

.remove-btn:hover {
    background: #c53030;
}

.cart-summary {
    text-align: right;
    margin-top: 2rem;
    padding-top: 1.2rem;
    border-top: 2px solid var(--border);
    color: var(--text-light);
}

.total-price-label {
    font-size: 1.45rem;
    font-weight: 600;
}

.total-price-value {
    font-size: 2rem;
    color: var(--primary-color);
    font-weight: 800;
    margin-left: 0.4rem;
}
</style>
