<template>
  <header class="bg-doctor-dark border-b-4 border-doctor-red shadow-xl">
    <div class="container mx-auto px-4 py-3 flex justify-between items-center">
      <router-link to="/" class="flex items-center gap-4 group">
        <img src="/img/logo.jpg" alt="Doctor X" class="h-16 w-auto drop-shadow-lg transition-transform duration-300 group-hover:scale-105" />
        <div class="hidden sm:block">
          <span class="text-2xl font-black tracking-tight">
            <span class="text-white">Doctor</span><span class="text-doctor-red">X</span>
          </span>
          <p class="text-xs text-gray-400 -mt-1">Lanchonete & Pizzaria</p>
        </div>
      </router-link>

      <nav class="flex items-center gap-8">
        <router-link to="/" class="text-white hover:text-doctor-red transition font-semibold text-sm md:text-base" active-class="text-doctor-red">Início</router-link>
        <router-link to="/cardapio" class="text-white hover:text-doctor-red transition font-semibold text-sm md:text-base" active-class="text-doctor-red">Cardápio</router-link>
        <router-link to="/contato" class="text-white hover:text-doctor-red transition font-semibold text-sm md:text-base" active-class="text-doctor-red">Contato</router-link>
        <router-link to="/carrinho" class="relative text-white hover:text-doctor-red transition">
          <span class="text-2xl">🛒</span>
          <span v-if="cart.totalItems > 0" class="absolute -top-2 -right-3 bg-doctor-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {{ cart.totalItems }}
          </span>
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
</script>

<style scoped>
.router-link-active {
  color: #dc2626 !important;
}
</style>
