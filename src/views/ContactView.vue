<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const copied = ref(false)
const handle = 'yuanfacheng'
const selectedService = computed(() => typeof route.query.service === 'string' ? route.query.service : '')
let timer: ReturnType<typeof setTimeout> | undefined
watch(() => route.query.service, () => { copied.value = false })

async function copyHandle() {
  try {
    await navigator.clipboard.writeText(handle)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="container contact-grid">
        <div>
          <p class="eyebrow"><span></span>Contact</p>
          <h1>Let’s turn your technical challenge into a clear next step.</h1>
          <p>Tell us what you are building, improving, or trying to operate more effectively. English is the working language; teams in China and overseas are welcome.</p>
          <div class="contact-status"><span class="status-dot">Open to project discussions</span><span>Remote · Cross-border</span></div>
        </div>
        <div class="contact-card">
          <p class="eyebrow"><span></span>Start on GitHub</p>
          <h2>Connect with @{{ handle }}</h2>
          <p v-if="selectedService" class="selected-topic">Topic: <strong>{{ selectedService }}</strong></p>
          <p>Use GitHub to open a conversation about your requirements, existing system, or planned product.</p>
          <a class="button button-full" href="https://github.com/yuanfacheng" target="_blank" rel="noopener noreferrer"><AppIcon name="github" :size="19" /> Open GitHub profile <AppIcon name="arrow" :size="17" /></a>
          <button class="copy-button" @click="copyHandle"><AppIcon :name="copied ? 'check' : 'copy'" :size="16" />{{ copied ? 'Handle copied' : 'Copy GitHub handle' }}</button>
          <small class="contact-fineprint">No contact form backend or paid service is connected. This link opens GitHub in a new tab.</small>
        </div>
      </div>
    </section>
    <section class="section section-tinted">
      <div class="container engagement-grid contact-prep">
        <div><p class="eyebrow"><span></span>Before we talk</p><h2>A few details make the first conversation useful.</h2><p>You do not need a perfect specification. A short overview of the following is enough to begin.</p></div>
        <div class="engagement-card"><h3>Product context</h3><ul class="simple-list"><li>What problem are you solving?</li><li>Who are the intended users?</li><li>Which market are you serving?</li></ul></div>
        <div class="engagement-card"><h3>Technical context</h3><ul class="simple-list"><li>Current stack and integrations</li><li>Existing codebase or starting fresh</li><li>Hosting and operational constraints</li></ul></div>
      </div>
    </section>
    <section class="section">
      <div class="container faq-list">
        <details><summary>Do you work with international clients?<AppIcon name="arrow" :size="18" /></summary><p>Yes. Remote collaboration and English-first communication support teams in China, overseas, and cross-border projects.</p></details>
        <details><summary>Can you join an existing codebase?<AppIcon name="arrow" :size="18" /></summary><p>Yes, subject to a technical review. We first assess architecture, code quality, dependencies, and the scope of changes before recommending an approach.</p></details>
        <details><summary>Can you help with deployment and maintenance?<AppIcon name="arrow" :size="18" /></summary><p>Yes. Deployment setup, Cloudflare or CloudBase configuration, Linux and Docker environments, CI/CD, and scoped ongoing support can be included.</p></details>
        <details><summary>Are the projects on this website client work?<AppIcon name="arrow" :size="18" /></summary><p>No. The showcase is explicitly made up of capability concepts. No client relationship, performance metric, or commercial outcome is claimed.</p></details>
      </div>
    </section>
  </div>
</template>
