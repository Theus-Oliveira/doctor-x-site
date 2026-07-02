<template>
  <div>
    <h1 class="text-4xl font-black mb-8 flex items-center gap-3">
      <span class="text-doctor-red">📞</span> Contato e Localização
    </h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 space-y-6">
        <div>
          <h3 class="text-lg font-bold text-doctor-red mb-2">📍 Endereço</h3>
          <p class="text-gray-300">{{ estabelecimento.endereco }}</p>
          <a :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(estabelecimento.endereco)}`" target="_blank" class="text-doctor-red hover:underline inline-flex items-center gap-1 mt-1">
            Abrir no Google Maps →
          </a>
        </div>

        <div>
          <h3 class="text-lg font-bold text-doctor-red mb-2">📞 Telefone</h3>
          <p class="text-gray-300 text-xl font-bold">{{ estabelecimento.telefone }}</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-doctor-red mb-2">💬 WhatsApp</h3>
          <a :href="`https://wa.me/55${estabelecimento.whatsapp}`" target="_blank" class="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-bold transition shadow-lg shadow-green-600/30">
            Clique para conversar
          </a>
        </div>

        <div>
          <h3 class="text-lg font-bold text-doctor-red mb-2">🌐 Redes Sociais</h3>
          <div class="flex gap-4">
            <a :href="estabelecimento.instagram" target="_blank" class="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full text-white font-bold hover:shadow-lg transition">
              Instagram
            </a>
            <a :href="estabelecimento.facebook" target="_blank" class="bg-blue-600 px-6 py-2 rounded-full text-white font-bold hover:shadow-lg transition">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div class="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 h-[400px] md:h-auto">
        <iframe
          width="100%"
          height="100%"
          style="border:0;"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
          :src="`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(estabelecimento.endereco)}`">
        </iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import dados from '@/data/estabelecimento.json'

const estabelecimento = ref({})
onMounted(() => {
  estabelecimento.value = dados
})
</script>
