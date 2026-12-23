<script setup lang="ts">
import { services } from '../data'
import AppIcon from '../components/AppIcon.vue'
import PageHero from '../components/PageHero.vue'
import CallToAction from '../components/CallToAction.vue'
</script>

<template>
  <div>
    <PageHero eyebrow="Services" title="From product idea to dependable system." description="Hands-on engineering across the full delivery lifecycle—designed around your users, your team, and your existing technology." />
    <section class="section section-services">
      <div class="container service-detail-list">
        <article v-for="service in services" :id="`service-${service.number}`" :key="service.number" class="service-detail">
          <div class="service-detail-number">{{ service.number }}</div>
          <div class="service-detail-icon icon-box"><AppIcon :name="service.icon" :size="28" /></div>
          <div class="service-detail-copy"><h2>{{ service.title }}</h2><p>{{ service.description }}</p><div class="tag-list"><span v-for="tag in service.tags" :key="tag">{{ tag }}</span></div></div>
          <RouterLink :to="`/contact?service=${encodeURIComponent(service.title)}`" class="circle-link" :aria-label="`Discuss ${service.title}`"><AppIcon name="arrow" /></RouterLink>
        </article>
      </div>
    </section>
    <section class="section section-tinted">
      <div class="container engagement-grid">
        <div><p class="eyebrow"><span></span>Ways to engage</p><h2>Support that fits the stage you’re in.</h2><p>Every engagement starts with a defined problem and a clear scope. We can focus on one delivery, a specific technical area, or ongoing improvement.</p></div>
        <div class="engagement-card"><AppIcon name="code" /><h3>Project delivery</h3><p>A defined build with agreed milestones, acceptance criteria, and a documented handover.</p></div>
        <div class="engagement-card"><AppIcon name="shield" /><h3>Technical support</h3><p>Scoped maintenance, troubleshooting, upgrades, and improvements for an existing system.</p></div>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
