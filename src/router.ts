import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('./views/HomeView.vue'), meta: { title: 'Independent Technology Partner — Web & SaaS Engineering' } },
  { path: '/services', component: () => import('./views/ServicesView.vue'), meta: { title: 'Services — Web, SaaS & Engineering' } },
  { path: '/capabilities', component: () => import('./views/CapabilitiesView.vue'), meta: { title: 'Technical Capabilities — Web, Cloud & AI' } },
  { path: '/solutions', component: () => import('./views/SolutionsView.vue'), meta: { title: 'Solutions — From Idea to Operations' } },
  { path: '/work', component: () => import('./views/WorkView.vue'), meta: { title: 'Project Showcase — Capability Concepts' } },
  { path: '/contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Contact — Start a Conversation' } },
  { path: '/:pathMatch(.*)*', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Page Not Found' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 88 }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  document.title = typeof to.meta.title === 'string' ? to.meta.title : 'Independent Technology Partner'
})

export default router
