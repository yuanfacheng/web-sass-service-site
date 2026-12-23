<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
</script>

<template>
  <section class="not-found container">
    <p class="eyebrow"><span></span>404</p>
    <h1>This page is off the map.</h1>
    <p>The page may have moved, or the link may be incorrect.</p>
    <RouterLink to="/" class="button">Back to home <AppIcon name="arrow" :size="18" /></RouterLink>
  </section>
</template>
