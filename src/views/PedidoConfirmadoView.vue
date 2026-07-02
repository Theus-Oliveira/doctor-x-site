<template>
  <div class="max-w-2xl mx-auto">
    <div class="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
      <span class="text-6xl block mb-4">✅</span>
      <h1 class="text-3xl font-black text-green-400">Pedido Confirmado!</h1>
      <p class="text-gray-300 mt-2">Seu pedido foi enviado com sucesso.</p>
      
      <div class="mt-6 bg-gray-800/50 rounded-xl p-6 text-left">
        <h2 class="text-xl font-bold mb-4">📋 Resumo do pedido</h2>
        <div v-for="item in cart.items" :key="item.id" class="flex justify-between border-b border-gray-700 py-2">
          <span>{{ item.nome }} <span class="text-gray-400">x{{ item.quantity }}</span></span>
          <span class="text-doctor-red font-bold">{{ item.preco }}</span>
        </div>
        <div class="flex justify-between mt-4 pt-4 border-t border-gray-700 text-xl font-bold">
          <span>Total</span>
          <span class="text-doctor-red">R$ {{ cart.totalPrice.toFixed(2).replace('.', ',') }}</span>
        </div>
      </div>

      <div class="mt-6 flex gap-4 justify-center">
        <router-link to="/" class="bg-doctor-red hover:bg-red-700 px-6 py-3 rounded-full font-bold transition">Voltar ao início</router-link>
        <router-link to="/cardapio" class="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-full font-bold transition">Fazer novo pedido</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { onMounted } from 'vue'

const cart = useCartStore()

onMounted(() => {
  cart.clearCart()
})
</script>
