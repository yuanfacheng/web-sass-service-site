<script setup lang="ts">
import { projects } from '../data'
import AppIcon from '../components/AppIcon.vue'
import PageHero from '../components/PageHero.vue'
import CallToAction from '../components/CallToAction.vue'
</script>

<template>
  <div>
    <PageHero eyebrow="Project showcase" title="Capability concepts, clearly labelled." description="A selection of reference concepts showing the kinds of products, workflows, and infrastructure we can design and build." />
    <section class="section work-section">
      <div class="container">
        <div class="notice"><AppIcon name="shield" :size="20" /><p><strong>Transparency note:</strong> These examples are capability concepts—not client case studies. They do not represent customer relationships, completed engagements, or business results.</p></div>
        <div class="project-grid">
          <article v-for="project in projects" :key="project.title" class="project-card">
            <div class="project-visual" :class="`visual-${project.visual}`">
              <template v-if="project.visual === 'dashboard'">
                <div class="mock-dashboard"><div class="mock-sidebar"><i></i><i></i><i></i><i></i></div><div class="mock-main"><span></span><div class="mock-stats"><i></i><i></i><i></i></div><div class="mock-chart"><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div></div></div>
              </template>
              <template v-else-if="project.visual === 'ai'">
                <div class="mock-ai"><div class="ai-orb"><AppIcon name="bot" :size="32" /></div><div class="ai-message"><span></span><span></span><span></span></div><div class="ai-source"><AppIcon name="check" :size="14" /> Source-aware response</div></div>
              </template>
              <template v-else-if="project.visual === 'mobile'">
                <div class="mock-phone"><div class="phone-notch"></div><small>Service booking</small><div class="phone-card"><AppIcon name="check" :size="24" /></div><span></span><span></span><b>Confirm booking</b></div>
              </template>
              <template v-else>
                <div class="mock-pipeline"><div><AppIcon name="code" /><span>Build</span></div><i></i><div><AppIcon name="shield" /><span>Test</span></div><i></i><div><AppIcon name="cloud" /><span>Deploy</span></div><small>Linux · Docker · CI/CD</small></div>
              </template>
            </div>
            <div class="project-copy"><small>{{ project.label }}</small><h2>{{ project.title }}</h2><p>{{ project.description }}</p><div class="tag-list"><span v-for="item in project.stack" :key="item">{{ item }}</span></div></div>
          </article>
        </div>
      </div>
    </section>
    <section class="section section-tinted">
      <div class="container engagement-grid">
        <div><p class="eyebrow"><span></span>Your project</p><h2>Real work starts with your requirements.</h2><p>If you have a defined product or system challenge, we can discuss architecture, scope, and the most sensible way to deliver it.</p><RouterLink to="/contact" class="button">Start a conversation <AppIcon name="arrow" :size="18" /></RouterLink></div>
        <div class="engagement-card"><h3>What to share</h3><ul class="simple-list"><li>Product or business goal</li><li>Current technical stack</li><li>Target timeline and constraints</li><li>What is already working</li></ul></div>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
