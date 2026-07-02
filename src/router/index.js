import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CardapioView from '@/views/CardapioView.vue'
import ContatoView from '@/views/ContatoView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import PedidoConfirmadoView from '@/views/PedidoConfirmadoView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/cardapio', name: 'cardapio', component: CardapioView },
  { path: '/contato', name: 'contato', component: ContatoView },
  { path: '/carrinho', name: 'carrinho', component: CarrinhoView },
  { path: '/pedido-confirmado', name: 'pedido-confirmado', component: PedidoConfirmadoView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
