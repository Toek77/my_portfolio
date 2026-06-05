<template>
  <div class="mockup-wrap">
    <!-- Browser chrome frame -->
    <div class="browser-frame" v-if="type !== 'mobile'">
      <div class="browser-bar">
        <span class="dot red" /><span class="dot yellow" /><span class="dot green" />
        <div class="url-bar">
          <span class="url-text">{{ urlText }}</span>
        </div>
      </div>
      <div class="browser-body">
        <!-- Dashboard mockup -->
        <template v-if="type === 'dashboard'">
          <div class="mock-sidebar">
            <div class="mock-logo-block" />
            <div
              v-for="i in 5"
              :key="i"
              class="mock-nav-item"
              :style="{
                opacity: i === 1 ? 1 : 0.4,
                background: i === 1 ? 'var(--primary)' : 'var(--surface2)',
              }"
            />
          </div>
          <div class="mock-main">
            <div class="mock-topbar">
              <div class="mock-title-block" />
              <div class="mock-avatar" />
            </div>
            <div class="mock-stats">
              <div v-for="i in 3" :key="i" class="mock-stat-card">
                <div class="mock-stat-num" />
                <div class="mock-stat-label" />
              </div>
            </div>
            <div class="mock-table">
              <div class="mock-table-head" />
              <div v-for="i in 4" :key="i" class="mock-table-row" />
            </div>
          </div>
        </template>

        <!-- Shop mockup -->
        <template v-else-if="type === 'shop'">
          <div class="mock-shop-nav">
            <div class="mock-brand" />
            <div class="mock-search" />
            <div class="mock-cart" />
          </div>
          <div class="mock-shop-body">
            <div class="mock-categories">
              <div
                v-for="i in 4"
                :key="i"
                class="mock-cat"
                :style="{ opacity: i === 1 ? 1 : 0.5 }"
              />
            </div>
            <div class="mock-products">
              <div v-for="i in 6" :key="i" class="mock-product-card">
                <div class="mock-product-img" />
                <div class="mock-product-name" />
                <div class="mock-product-price" />
                <div class="mock-product-btn" />
              </div>
            </div>
          </div>
        </template>

        <!-- Bakery mockup -->
        <template v-else-if="type === 'bakery'">
          <div class="mock-hero-banner">
            <div class="mock-banner-text-lg" />
            <div class="mock-banner-text-sm" />
            <div class="mock-banner-btn" />
          </div>
          <div class="mock-bakery-grid">
            <div v-for="i in 4" :key="i" class="mock-bakery-card">
              <div class="mock-bakery-img" />
              <div class="mock-bakery-name" />
              <div class="mock-bakery-price" />
            </div>
          </div>
        </template>

        <!-- Terminal mockup -->
        <template v-else-if="type === 'terminal'">
          <div class="mock-terminal">
            <div v-for="line in terminalLines" :key="line.id" class="mock-terminal-line">
              <span :class="'tc-' + line.color">{{ line.text }}</span>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Mobile mockup -->
    <div v-else class="mobile-frame-wrap">
      <div class="mobile-frame" v-for="s in 2" :key="s">
        <div class="mobile-notch" />
        <div class="mobile-screen">
          <template v-if="s === 1">
            <div class="mob-header">
              <div class="mob-logo" />
              <div class="mob-menu" />
            </div>
            <div class="mob-search" />
            <div class="mob-dest-list">
              <div v-for="i in 3" :key="i" class="mob-dest-card">
                <div class="mob-dest-img" />
                <div class="mob-dest-name" />
                <div class="mob-dest-sub" />
              </div>
            </div>
          </template>
          <template v-else>
            <div class="mob-detail-header">
              <div class="mob-back" />
              <div class="mob-title" />
            </div>
            <div class="mob-detail-img" />
            <div class="mob-detail-info">
              <div class="mob-info-row" v-for="i in 3" :key="i">
                <div class="mob-info-icon" />
                <div class="mob-info-text" />
              </div>
            </div>
            <div class="mob-book-btn" />
          </template>
        </div>
        <div class="mobile-home-bar" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ type: { type: String, default: 'dashboard' } })

const urlTexts = {
  dashboard: 'tour-booking.local/admin',
  shop: 'startechshop.local/products',
  bakery: 'bakeryshop.local',
  mobile: '',
  terminal: 'server.toek.dev',
}
const urlText = computed(() => urlTexts[props.type] || 'localhost:3000')

const terminalLines = [
  { id: 1, color: 'muted', text: '# Connect to server' },
  { id: 2, color: 'green', text: '$ ssh deploy@toek.dev' },
  { id: 3, color: 'cyan', text: '  Welcome to Ubuntu 22.04 LTS' },
  { id: 4, color: 'muted', text: '# Upload files' },
  { id: 5, color: 'green', text: '$ scp -r ./dist deploy@toek.dev:/var/www/' },
  { id: 6, color: 'cyan', text: '  index.html  100%  4.2KB' },
  { id: 7, color: 'green', text: '$ sudo nginx -t' },
  { id: 8, color: 'cyan', text: '  nginx: configuration file OK' },
  { id: 9, color: 'green', text: '$ sudo systemctl restart nginx' },
  { id: 10, color: 'yellow', text: '  ✓ Site live at toek.dev' },
]
</script>

<style scoped>
.mockup-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

/* Browser */
.browser-frame {
  width: 100%;
  background: #08091A;
  border-radius: 10px;
  border: 1px solid rgba(121, 109, 147, 0.15);
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}
.browser-bar {
  height: 32px;
  background: #0F1128;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  border-bottom: 1px solid rgba(121, 109, 147, 0.1);
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.red {
  background: #ff5f57;
}
.yellow {
  background: #febc2e;
}
.green {
  background: #28c840;
}
.url-bar {
  flex: 1;
  height: 18px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  margin: 0 8px;
  display: flex;
  align-items: center;
  padding: 0 8px;
}
.url-text {
  font-family: var(--font-mono);
  font-size: 9px;
  color: rgba(255, 255, 255, 0.3);
}
.browser-body {
  display: flex;
  height: 180px;
  overflow: hidden;
}

/* Dashboard */
.mock-sidebar {
  width: 48px;
  background: #080e1a;
  border-right: 1px solid rgba(121, 109, 147, 0.08);
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mock-logo-block {
  height: 14px;
  background: var(--primary);
  border-radius: 3px;
  margin-bottom: 8px;
  opacity: 0.6;
}
.mock-nav-item {
  height: 8px;
  border-radius: 3px;
}
.mock-main {
  flex: 1;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow: hidden;
}
.mock-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.mock-title-block {
  height: 10px;
  width: 80px;
  background: rgba(121, 109, 147, 0.3);
  border-radius: 3px;
}
.mock-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(139, 124, 246, 0.4);
}
.mock-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.mock-stat-card {
  background: rgba(121, 109, 147, 0.06);
  border: 1px solid rgba(121, 109, 147, 0.1);
  border-radius: 6px;
  padding: 6px;
}
.mock-stat-num {
  height: 10px;
  width: 36px;
  background: var(--primary);
  border-radius: 2px;
  opacity: 0.7;
  margin-bottom: 4px;
}
.mock-stat-label {
  height: 6px;
  width: 28px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}
.mock-table {
  background: rgba(121, 109, 147, 0.03);
  border: 1px solid rgba(121, 109, 147, 0.08);
  border-radius: 6px;
  overflow: hidden;
}
.mock-table-head {
  height: 14px;
  background: rgba(121, 109, 147, 0.1);
}
.mock-table-row {
  height: 10px;
  border-top: 1px solid rgba(121, 109, 147, 0.05);
}

/* Shop */
.mock-shop-nav {
  height: 28px;
  background: #080e1a;
  border-bottom: 1px solid rgba(121, 109, 147, 0.08);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
}
.mock-brand {
  height: 10px;
  width: 40px;
  background: var(--secondary);
  border-radius: 2px;
  opacity: 0.7;
}
.mock-search {
  flex: 1;
  height: 12px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 6px;
}
.mock-cart {
  width: 16px;
  height: 16px;
  background: rgba(121, 109, 147, 0.2);
  border-radius: 4px;
}
.mock-shop-body {
  display: flex;
  flex: 1;
  gap: 8px;
  padding: 8px;
  overflow: hidden;
}
.mock-categories {
  width: 56px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mock-cat {
  height: 14px;
  background: rgba(139, 124, 246, 0.12);
  border-radius: 4px;
}
.mock-products {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.mock-product-card {
  background: rgba(121, 109, 147, 0.05);
  border: 1px solid rgba(121, 109, 147, 0.08);
  border-radius: 6px;
  padding: 5px;
}
.mock-product-img {
  height: 32px;
  background: rgba(139, 124, 246, 0.15);
  border-radius: 4px;
  margin-bottom: 4px;
}
.mock-product-name {
  height: 5px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  margin-bottom: 3px;
}
.mock-product-price {
  height: 5px;
  width: 50%;
  background: var(--primary);
  border-radius: 2px;
  opacity: 0.6;
  margin-bottom: 4px;
}
.mock-product-btn {
  height: 10px;
  background: var(--secondary);
  border-radius: 4px;
  opacity: 0.5;
}

/* Bakery */
.mock-hero-banner {
  height: 60px;
  background: rgba(255, 200, 100, 0.08);
  border-bottom: 1px solid rgba(255, 200, 100, 0.15);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  padding: 0 12px;
}
.mock-banner-text-lg {
  height: 10px;
  width: 100px;
  background: rgba(255, 200, 100, 0.5);
  border-radius: 2px;
}
.mock-banner-text-sm {
  height: 6px;
  width: 70px;
  background: rgba(255, 200, 100, 0.25);
  border-radius: 2px;
}
.mock-banner-btn {
  height: 12px;
  width: 50px;
  background: rgba(255, 200, 100, 0.4);
  border-radius: 4px;
}
.mock-bakery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 8px;
}
.mock-bakery-card {
  background: rgba(255, 200, 100, 0.04);
  border: 1px solid rgba(255, 200, 100, 0.1);
  border-radius: 5px;
  padding: 4px;
}
.mock-bakery-img {
  height: 36px;
  background: rgba(255, 200, 100, 0.12);
  border-radius: 3px;
  margin-bottom: 4px;
}
.mock-bakery-name {
  height: 5px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  margin-bottom: 3px;
}
.mock-bakery-price {
  height: 5px;
  width: 55%;
  background: rgba(255, 200, 100, 0.4);
  border-radius: 2px;
}

/* Terminal */
.mock-terminal {
  padding: 12px;
  background: #010407;
  height: 100%;
  font-family: var(--font-mono);
  font-size: 9px;
  line-height: 1.7;
  overflow: hidden;
}
.mock-terminal-line {
  white-space: pre;
}
.tc-green {
  color: #4ec94e;
}
.tc-cyan {
  color: var(--accent);
}
.tc-muted {
  color: #4a6070;
}
.tc-yellow {
  color: #ffd166;
}

/* Mobile */
.mobile-frame-wrap {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: center;
  height: 100%;
}
.mobile-frame {
  width: 90px;
  height: 170px;
  background: #080e1a;
  border-radius: 18px;
  border: 3px solid #1c2535;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
}
.mobile-notch {
  width: 36px;
  height: 8px;
  background: #1c2535;
  border-radius: 4px;
  margin: 5px auto;
  flex-shrink: 0;
}
.mobile-screen {
  flex: 1;
  padding: 5px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mobile-home-bar {
  height: 5px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 3px;
  margin: 4px auto;
  width: 30px;
  flex-shrink: 0;
}

.mob-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3px;
}
.mob-logo {
  height: 7px;
  width: 28px;
  background: var(--primary);
  border-radius: 2px;
  opacity: 0.7;
}
.mob-menu {
  width: 12px;
  height: 8px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
}
.mob-search {
  height: 10px;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 5px;
}
.mob-dest-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 3px;
}
.mob-dest-card {
  background: rgba(121, 109, 147, 0.06);
  border-radius: 5px;
  padding: 4px;
}
.mob-dest-img {
  height: 22px;
  background: rgba(121, 109, 147, 0.15);
  border-radius: 3px;
  margin-bottom: 3px;
}
.mob-dest-name {
  height: 5px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  margin-bottom: 2px;
}
.mob-dest-sub {
  height: 4px;
  width: 55%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.mob-detail-header {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}
.mob-back {
  width: 12px;
  height: 10px;
  background: rgba(121, 109, 147, 0.2);
  border-radius: 3px;
}
.mob-title {
  height: 8px;
  flex: 1;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}
.mob-detail-img {
  height: 42px;
  background: rgba(139, 124, 246, 0.15);
  border-radius: 5px;
  margin-bottom: 5px;
}
.mob-detail-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 5px;
}
.mob-info-row {
  display: flex;
  align-items: center;
  gap: 4px;
}
.mob-info-icon {
  width: 8px;
  height: 8px;
  background: rgba(121, 109, 147, 0.3);
  border-radius: 50%;
}
.mob-info-text {
  height: 5px;
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}
.mob-book-btn {
  height: 14px;
  background: var(--primary);
  border-radius: 5px;
  opacity: 0.8;
}
</style>
