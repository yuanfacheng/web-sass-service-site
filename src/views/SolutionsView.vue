<script setup lang="ts">
import { solutions } from '../data'
import AppIcon from '../components/AppIcon.vue'
import PageHero from '../components/PageHero.vue'
import CallToAction from '../components/CallToAction.vue'
</script>

<template>
  <div>
    <PageHero eyebrow="Solutions" title="The right technical path for your next stage." description="Whether you are launching, modernizing, automating, or expanding across markets, we turn business goals into a concrete engineering plan." />
    <section class="section">
      <div class="container solution-grid">
        <article v-for="solution in solutions" :key="solution.title" class="solution-card">
          <span class="icon-box"><AppIcon :name="solution.icon" :size="26" /></span>
          <h2>{{ solution.title }}</h2><p>{{ solution.description }}</p>
          <ul><li v-for="point in solution.points" :key="point"><AppIcon name="check" :size="15" />{{ point }}</li></ul>
          <RouterLink :to="`/contact?service=${encodeURIComponent(solution.title)}`" class="text-link">Discuss this solution <AppIcon name="arrow" :size="16" /></RouterLink>
        </article>
      </div>
    </section>
    <section class="section section-tinted">
      <div class="container comparison-panel">
        <div><p class="eyebrow"><span></span>Built for different markets</p><h2>Domestic reach. International flexibility.</h2></div>
        <div class="comparison-grid">
          <article><AppIcon name="phone" /><h3>For China-based products</h3><p>WeChat Mini Programs, CloudBase environments, domestic platform integrations, and workflows aligned with local user expectations.</p></article>
          <article><AppIcon name="globe" /><h3>For international products</h3><p>English-first interfaces, Cloudflare delivery, portable Linux and Docker environments, and clear async collaboration.</p></article>
          <article><AppIcon name="workflow" /><h3>For teams serving both</h3><p>A shared technical foundation with market-specific delivery choices, documentation, and maintainable integration boundaries.</p></article>
        </div>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
