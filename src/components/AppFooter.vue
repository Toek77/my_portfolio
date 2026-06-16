<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p class="footer__copy">&copy; {{ year }} {{ personal.name }}</p>
      <div class="footer__links">
        <a :href="personal.github" target="_blank" rel="noopener" class="footer__link">GitHub</a>
        <a :href="personal.linkedin" target="_blank" rel="noopener" class="footer__link">LinkedIn</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { personal } from '../data/portfolio'
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding: 40px 0;
  border-top: 1px solid var(--border);
  position: relative;
  z-index: 1;
}
.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 72px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer__copy {
  color: var(--muted);
  font-size: 14px;
  font-family: var(--font-mono);
}
.footer__links { display: flex; gap: 24px; }
.footer__link {
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}
.footer__link:hover { color: var(--primary); }

@media (max-width: 1200px) {
  .footer__inner { padding: 0 40px; }
}
@media (max-width: 768px) {
  .footer__inner { padding: 0 32px; }
}
@media (max-width: 500px) {
  .footer__inner { padding: 0 20px; flex-direction: column; gap: 12px; }
}
</style>
