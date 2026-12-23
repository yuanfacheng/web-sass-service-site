<script setup lang="ts">
import { capabilities } from '../data'
import AppIcon from '../components/AppIcon.vue'
import PageHero from '../components/PageHero.vue'
import CallToAction from '../components/CallToAction.vue'

const groupIcons = ['code', 'layers', 'cloud', 'bot', 'phone', 'workflow']
</script>

<template>
  <div>
    <PageHero eyebrow="Technical capabilities" title="A versatile stack. A practical mindset." description="We choose technology based on product needs, operational constraints, and long-term maintainability—not novelty for its own sake." />
    <section class="section">
      <div class="container capability-grid">
        <article v-for="(group, index) in capabilities" :key="group.group" class="capability-card">
          <div class="capability-head"><span class="icon-box"><AppIcon :name="groupIcons[index]" /></span><small>0{{ index + 1 }}</small></div>
          <h2>{{ group.group }}</h2>
          <ul><li v-for="item in group.items" :key="item"><AppIcon name="check" :size="15" />{{ item }}</li></ul>
        </article>
      </div>
    </section>
    <section class="section section-dark">
      <div class="container split-section">
        <div><p class="eyebrow eyebrow-light"><span></span>Engineering principles</p><h2>Technology should serve the product.</h2><p>The right architecture is the one your team can understand, operate, and change with confidence.</p></div>
        <div class="principle-list">
          <div><span>01</span><section><h3>Fit for purpose</h3><p>Managed services and simple designs where possible; custom infrastructure only when justified.</p></section></div>
          <div><span>02</span><section><h3>Secure by default</h3><p>Least-privilege access, validated inputs, protected secrets, and explicit data boundaries.</p></section></div>
          <div><span>03</span><section><h3>Built to be maintained</h3><p>Readable code, reproducible builds, useful documentation, and incremental change.</p></section></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container platform-panel">
        <div><p class="eyebrow"><span></span>Platforms</p><h2>Cloudflare & CloudBase</h2></div>
        <p>Use Cloudflare for globally delivered static sites, edge-facing applications, and security controls. Use CloudBase where a project benefits from its managed application ecosystem. We help select the platform based on deployment needs and operating preferences.</p>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
