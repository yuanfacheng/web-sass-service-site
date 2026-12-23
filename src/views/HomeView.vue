<script setup lang="ts">
import { services } from '../data'
import AppIcon from '../components/AppIcon.vue'
import CallToAction from '../components/CallToAction.vue'
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow"><span></span>Web · SaaS · Cloud · AI</p>
          <h1>Practical engineering for <em>ambitious</em> digital products.</h1>
          <p class="hero-description">An independent technology partner for teams in China and worldwide. We design, build, and operate web products, SaaS platforms, and AI-enabled workflows.</p>
          <div class="hero-actions">
            <RouterLink to="/contact" class="button">Discuss your project <AppIcon name="arrow" :size="18" /></RouterLink>
            <RouterLink to="/services" class="button button-ghost">Explore services</RouterLink>
          </div>
          <div class="hero-notes">
            <span><AppIcon name="check" :size="16" /> English-first collaboration</span>
            <span><AppIcon name="check" :size="16" /> China & international teams</span>
          </div>
        </div>
        <div class="hero-visual" aria-label="Example full-stack delivery architecture">
          <div class="visual-top"><span><i></i><i></i><i></i></span><small>delivery.architecture</small></div>
          <div class="architecture">
            <div class="arch-node arch-client"><small>CLIENT</small><strong>Web / SaaS</strong><span>Vue · TypeScript</span></div>
            <div class="arch-line"><i></i></div>
            <div class="arch-node arch-api"><small>SERVICE LAYER</small><strong>Java Backend</strong><span>APIs · Business logic</span></div>
            <div class="arch-branches">
              <div class="arch-node"><AppIcon name="cloud" :size="19" /><strong>Cloud</strong><span>Cloudflare</span></div>
              <div class="arch-node"><AppIcon name="database" :size="19" /><strong>Data</strong><span>CloudBase · SQL</span></div>
              <div class="arch-node"><AppIcon name="bot" :size="19" /><strong>AI</strong><span>Agents · Ollama</span></div>
            </div>
            <div class="arch-footer"><AppIcon name="terminal" :size="16" /><span>Linux</span><span>Docker</span><span>Automation</span></div>
          </div>
          <p class="visual-caption">A flexible stack, chosen around the problem—not the trend.</p>
        </div>
      </div>
      <div class="container stack-strip">
        <span>Core stack</span>
        <b>Vue</b><b>Java</b><b>CloudBase</b><b>Cloudflare</b><b>Docker</b><b>Ollama</b><b>Linux</b><b>WeChat</b>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow"><span></span>What we do</p><h2>Engineering that moves products forward.</h2></div>
          <p>From a focused new build to an existing platform that needs to evolve, we bring clear technical thinking and hands-on delivery.</p>
        </div>
        <div class="service-grid">
          <RouterLink v-for="service in services.slice(0, 6)" :key="service.number" :to="`/services#service-${service.number}`" class="service-card">
            <div class="service-card-top"><span class="icon-box"><AppIcon :name="service.icon" /></span><small>{{ service.number }}</small></div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <span class="text-link">Learn more <AppIcon name="arrow" :size="16" /></span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section section-tinted">
      <div class="container split-section">
        <div>
          <p class="eyebrow"><span></span>How we work</p>
          <h2>Clear scope. Visible progress. Useful outcomes.</h2>
          <p>Good delivery is not just about writing code. It is about making the right decisions, communicating clearly, and leaving systems that are easier to maintain.</p>
          <RouterLink to="/solutions" class="text-link">See our approach <AppIcon name="arrow" :size="16" /></RouterLink>
        </div>
        <div class="process-list">
          <div><span>01</span><section><h3>Understand the problem</h3><p>Clarify users, constraints, integrations, and what success actually looks like.</p></section></div>
          <div><span>02</span><section><h3>Build in focused steps</h3><p>Deliver working increments, review early, and keep technical decisions traceable.</p></section></div>
          <div><span>03</span><section><h3>Ship and support</h3><p>Deploy with documentation, monitoring, and a practical path for future changes.</p></section></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow"><span></span>Selected capability concepts</p><h2>A look at what we can build.</h2></div>
          <RouterLink to="/work" class="text-link">View all concepts <AppIcon name="arrow" :size="16" /></RouterLink>
        </div>
        <div class="work-preview-grid">
          <RouterLink to="/work" class="work-preview work-preview-dark">
            <div class="mock-dashboard"><div class="mock-sidebar"><i></i><i></i><i></i><i></i></div><div class="mock-main"><span></span><div class="mock-stats"><i></i><i></i><i></i></div><div class="mock-chart"><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div></div></div>
            <div class="work-preview-copy"><small>SaaS product concept</small><h3>Operations Console</h3><p>Vue · Java · Operational visibility</p></div>
          </RouterLink>
          <RouterLink to="/work" class="work-preview work-preview-light">
            <div class="mock-ai"><div class="ai-orb"><AppIcon name="bot" :size="34" /></div><div class="ai-message"><span></span><span></span><span></span></div><div class="ai-source"><AppIcon name="check" :size="14" /> Source-aware response</div></div>
            <div class="work-preview-copy"><small>AI workflow concept</small><h3>Knowledge Assistant</h3><p>Ollama · Agents · Retrieval</p></div>
          </RouterLink>
        </div>
        <p class="disclosure">These are capability concepts, not client case studies. No customer relationships or performance results are implied.</p>
      </div>
    </section>

    <section class="section section-tinted">
      <div class="container region-panel">
        <div class="region-icon"><AppIcon name="globe" :size="42" /></div>
        <div><p class="eyebrow"><span></span>Local understanding, global delivery</p><h2>Technical solutions for domestic and international teams.</h2></div>
        <div class="region-copy"><p>We work remotely with English-first communication, adapting platform choices and infrastructure to the market you serve—whether that is China, overseas, or both.</p><RouterLink to="/solutions" class="text-link">Explore solutions <AppIcon name="arrow" :size="16" /></RouterLink></div>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
