<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'

const route = useRoute()
const open = ref(false)
const links = [
  { to: '/services', label: 'Services' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/work', label: 'Work' },
]
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="Independent Technology Partner home">
        <span class="brand-mark"><i></i><i></i><i></i><i></i></span>
        <span class="brand-copy"><strong>Independent</strong><small>Technology Partner</small></span>
      </RouterLink>
      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>
      <RouterLink to="/contact" class="button button-small header-cta">Let’s talk <AppIcon name="arrow" :size="16" /></RouterLink>
      <button class="menu-toggle" :aria-expanded="open" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
        <AppIcon :name="open ? 'close' : 'menu'" />
      </button>
    </div>
    <Transition name="menu">
      <nav v-if="open" class="mobile-nav" aria-label="Mobile navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }} <AppIcon name="arrow" :size="18" /></RouterLink>
        <RouterLink to="/contact">Contact <AppIcon name="arrow" :size="18" /></RouterLink>
      </nav>
    </Transition>
  </header>
</template>
