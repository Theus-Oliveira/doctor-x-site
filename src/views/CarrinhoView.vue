<template>
  <div>
    <h1 class="text-4xl font-black mb-8 flex items-center gap-3">
      <span class="text-doctor-red">🛒</span> Meu Carrinho
    </h1>

    <div v-if="cart.items.length === 0" class="bg-gray-800/50 rounded-2xl p-12 text-center text-gray-400 border border-gray-700">
      <span class="text-6xl block mb-4">🛒</span>
      <p class="text-xl">Seu carrinho está vazio</p>
      <router-link to="/cardapio" class="text-doctor-red hover:underline mt-4 inline-block">Ver cardápio</router-link>
    </div>

    <div v-else>
      <div class="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
        <div v-for="item in cart.items" :key="item.id" class="flex justify-between items-center border-b border-gray-700 py-4">
          <div>
            <h3 class="text-lg font-bold">{{ item.nome }}</h3>
            <p class="text-gray-400 text-sm">{{ item.descricao }}</p>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-doctor-red font-bold">{{ item.preco }}</span>
            <span class="text-gray-400">x{{ item.quantity }}</span>
            <button @click="cart.removeItem(item.id)" class="text-red-500 hover:text-red-700">✕</button>
          </div>
        </div>
        <div class="flex justify-between items-center mt-6 pt-4 border-t border-gray-700">
          <span class="text-2xl font-bold">Total:</span>
          <span class="text-3xl font-bold text-doctor-red">R$ {{ cart.totalPrice.toFixed(2).replace('.', ',') }}</span>
        </div>
        <div class="mt-6 flex gap-4">
          <button @click="cart.clearCart()" class="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-full font-bold transition">Limpar carrinho</button>
          <button @click="finalizarCompra" class="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full font-bold transition flex-1">
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const router = useRouter()

function finalizarCompra() {
  if (cart.items.length === 0) return
  router.push('/pedido-confirmado')
}
</script>
