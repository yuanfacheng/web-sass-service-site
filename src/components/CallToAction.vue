<script setup lang="ts">
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section class="cta-section">
    <div class="container cta-panel">
      <div>
        <p class="eyebrow"><span></span>Start a conversation</p>
        <h2>Have a product, system, or idea to move forward?</h2>
        <p>Share your goals, constraints, and current stack. We’ll identify a practical next step.</p>
      </div>
      <RouterLink to="/contact" class="button button-dark">Tell us about your project <AppIcon name="arrow" :size="18" /></RouterLink>
    </div>
  </section>
</template>
