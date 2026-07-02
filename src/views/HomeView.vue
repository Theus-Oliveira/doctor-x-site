<template>
  <div>
    <section class="relative bg-gradient-to-br from-black via-gray-900 to-doctor-dark rounded-2xl p-8 md:p-12 mb-8 overflow-hidden border border-doctor-red/30 shadow-2xl">
      <div class="absolute -right-20 -top-20 w-72 h-72 bg-doctor-red/5 rounded-full blur-3xl"></div>
      <div class="absolute -left-20 -bottom-20 w-72 h-72 bg-doctor-gold/5 rounded-full blur-3xl"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div class="flex-shrink-0">
          <img src="/img/logo.jpg" alt="Doctor X" class="h-32 w-auto md:h-40 lg:h-48 drop-shadow-2xl border-4 border-doctor-red/30 rounded-2xl p-2 bg-black/50 backdrop-blur-sm" />
        </div>
        <div class="flex-1 text-center md:text-left">
          <h1 class="text-4xl md:text-5xl font-black">
            <span class="text-white">Doctor</span><span class="text-doctor-red">X</span>
          </h1>
          <p class="text-doctor-gold text-xl md:text-2xl font-bold mt-1">🍔 O melhor hambúrguer da região!</p>
          <p class="text-gray-300 mt-4 max-w-2xl text-base md:text-lg">{{ estabelecimento.descricao }}</p>
          
          <div class="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
            <span v-for="servico in estabelecimento.servicos" :key="servico" class="bg-doctor-red/20 text-doctor-red px-4 py-1.5 rounded-full text-sm font-semibold border border-doctor-red/30">
              {{ servico }}
            </span>
          </div>

          <div class="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
            <a :href="`https://wa.me/55${estabelecimento.whatsapp}`" target="_blank" class="bg-green-600 hover:bg-green-700 px-6 py-2.5 rounded-full flex items-center gap-2 font-bold transition shadow-lg shadow-green-600/30 text-sm">
              📱 WhatsApp
            </a>
            <a :href="estabelecimento.instagram" target="_blank" class="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-2.5 rounded-full flex items-center gap-2 font-bold transition shadow-lg shadow-pink-600/30 text-sm">
              📸 Instagram
            </a>
            <router-link to="/cardapio" class="bg-doctor-red hover:bg-red-700 px-6 py-2.5 rounded-full flex items-center gap-2 font-bold transition shadow-lg shadow-doctor-red/50 animate-pulse text-sm">
              📋 Ver Cardápio
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-3xl font-black flex items-center gap-2">
          <span class="text-doctor-red">🔥</span> Destaques do Cardápio
        </h2>
        <router-link to="/cardapio" class="text-doctor-red hover:underline font-semibold text-sm">
          Ver todos →
        </router-link>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="(item, index) in destaques" :key="index" class="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-doctor-red hover:shadow-2xl hover:shadow-doctor-red/10 transition-all duration-300 transform hover:-translate-y-1">
          <div class="flex justify-between items-start">
            <h3 class="text-xl font-bold text-white">{{ item.nome }}</h3>
            <span class="bg-doctor-red/20 text-doctor-red px-3 py-1 rounded-full text-sm font-bold">{{ item.preco }}</span>
          </div>
          <p class="text-gray-400 text-sm mt-3">{{ item.descricao }}</p>
        </div>
      </div>
    </section>

    <section class="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
        <span class="text-doctor-red">🕒</span> Horário de Funcionamento
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div v-for="(horario, dia) in estabelecimento.horarios" :key="dia" class="flex justify-between items-center border-b border-gray-700/50 py-3 px-4 hover:bg-gray-700/20 rounded-lg transition">
          <span class="capitalize font-semibold text-gray-300">{{ dia }}</span>
          <span class="text-doctor-red font-bold">{{ horario }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import dados from '@/data/estabelecimento.json'

const estabelecimento = ref({})
const destaques = ref([])

onMounted(() => {
  estabelecimento.value = dados
  const lanches = dados.cardapio['Lanches (X)'] || []
  destaques.value = lanches.slice(0, 3)
})
</script>
