<script setup lang="ts">
import AppIcon from './AppIcon.vue'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <RouterLink to="/" class="brand footer-brand">
          <span class="brand-mark"><i></i><i></i><i></i><i></i></span>
          <span class="brand-copy"><strong>Independent</strong><small>Technology Partner</small></span>
        </RouterLink>
        <p class="footer-note">Practical engineering for web products, SaaS platforms, cloud systems, and AI automation.</p>
      </div>
      <div>
        <p class="footer-label">Explore</p>
        <RouterLink to="/services">Services</RouterLink>
        <RouterLink to="/capabilities">Capabilities</RouterLink>
        <RouterLink to="/solutions">Solutions</RouterLink>
      </div>
      <div>
        <p class="footer-label">Connect</p>
        <RouterLink to="/work">Work</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <a href="https://github.com/yuanfacheng" target="_blank" rel="noopener noreferrer">GitHub <AppIcon name="arrow" :size="14" /></a>
      </div>
      <div class="footer-region">
        <p class="footer-label">Working across borders</p>
        <p>Remote collaboration for teams in China and worldwide.</p>
        <span class="status-dot">English-first communication</span>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ new Date().getFullYear() }} Independent Technology Partner</span>
      <span>Built with Vue · Deployed on Cloudflare Pages</span>
    </div>
  </footer>
</template>
