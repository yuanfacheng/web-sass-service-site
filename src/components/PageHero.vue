<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; description: string }>()
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow"><span></span>{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p class="page-hero-description">{{ description }}</p>
    </div>
  </section>
</template>
