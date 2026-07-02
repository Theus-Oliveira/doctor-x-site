<template>
  <div>
    <h1 class="text-4xl font-black mb-8 flex items-center gap-3">
      <span class="text-doctor-red">📋</span> Cardápio Completo
      <span class="text-sm text-gray-400 font-normal ml-2">(Clique nas categorias)</span>
    </h1>

    <div class="flex flex-wrap gap-3 mb-8">
      <button
        v-for="categoria in categorias"
        :key="categoria"
        @click="categoriaAtiva = categoria"
        class="px-6 py-3 rounded-full font-bold transition-all duration-300"
        :class="categoriaAtiva === categoria ? 'bg-doctor-red text-white shadow-lg shadow-doctor-red/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'"
      >
        {{ categoria }}
      </button>
    </div>

    <div v-if="itensCategoriaAtiva.length">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="item in itensCategoriaAtiva" :key="item.nome" class="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-doctor-red/50 transition-all duration-300 hover:shadow-xl">
          <div class="flex justify-between items-start gap-4">
            <h3 class="text-lg font-bold text-white flex-1">{{ item.nome }}</h3>
            <span v-if="item.preco" class="bg-doctor-red/20 text-doctor-red px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">
              {{ item.preco }}
            </span>
          </div>
          <p v-if="item.descricao" class="text-gray-400 text-sm mt-2">{{ item.descricao }}</p>
          
          <button 
            v-if="item.preco" 
            @click="addToCart(item)"
            class="mt-4 w-full bg-doctor-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
          >
            <span>➕</span> Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
    <div v-else class="bg-gray-800/50 rounded-2xl p-12 text-center text-gray-400 border border-gray-700">
      <span class="text-4xl block mb-2">🍽️</span>
      Nenhum item nesta categoria
    </div>

    <div v-if="categoriaAtiva.includes('Pizza')" class="mt-8 bg-gradient-to-r from-doctor-red/10 to-doctor-gold/10 rounded-2xl p-6 border border-doctor-red/20">
      <p class="text-sm text-gray-300">
        <span class="font-bold text-doctor-gold">ℹ️</span> Preços das pizzas variam por tamanho:<br>
        25cm (R$ 68,00) | 30cm (R$ 84,00) | 35cm (R$ 91,00) | 45cm (R$ 118,00)
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import dados from '@/data/estabelecimento.json'
import { useCartStore } from '@/stores/cart'

const cardapio = ref({})
const categorias = ref([])
const categoriaAtiva = ref('')
const cartStore = useCartStore()

onMounted(() => {
  cardapio.value = dados.cardapio
  categorias.value = Object.keys(cardapio.value)
  if (categorias.value.length) categoriaAtiva.value = categorias.value[0]
})

const itensCategoriaAtiva = computed(() => {
  const cat = cardapio.value[categoriaAtiva.value]
  if (!cat) return []
  if (Array.isArray(cat)) return cat
  if (typeof cat === 'object') {
    let todos = []
    for (const sub in cat) {
      if (Array.isArray(cat[sub])) {
        todos = todos.concat(cat[sub].map(item => ({ ...item, subcategoria: sub })))
      }
    }
    return todos
  }
  return []
})

function addToCart(item) {
  const cartItem = {
    id: item.nome + (item.subcategoria ? '-' + item.subcategoria : ''),
    nome: item.nome,
    preco: item.preco,
    descricao: item.descricao || '',
    subcategoria: item.subcategoria || ''
  }
  cartStore.addItem(cartItem)
  alert(`${item.nome} adicionado ao carrinho!`)
}
</script>
