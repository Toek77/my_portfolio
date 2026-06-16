<template>
  <div
    :class="['app-root', theme.isLight ? 'light-mode' : 'dark-mode', sidebarOpen && 'sidebar-open']"
    :style="cssVars"
  >
    <!-- Starfield background -->
    <StarfieldCanvas :theme="theme" />

    <!-- Fireflies layer (dark themes only) -->
    <div v-if="theme.firefly" class="fireflies-layer" aria-hidden="true">
      <div
        v-for="i in 20"
        :key="'ff-' + i"
        class="firefly-dot"
        :style="fireflyStyle(i)"
      />
    </div>

    <!-- ============================================================
      TOP BAR
    ============================================================ -->
    <header :class="['topbar', scrolled && 'topbar--scrolled']">
      <!-- Hamburger (mobile only) -->
      <button
        class="topbar__hamburger"
        @click="toggleSidebar"
        :aria-label="sidebarOpen ? 'Close menu' : 'Open menu'"
      >
        <span :class="['hamburger-line', sidebarOpen && 'open']" />
      </button>

      <router-link to="/" class="topbar__logo">
        <span class="logo-icon">&lt;/&gt;</span>
        <span class="logo-text">Toek<span class="logo-dot">.</span></span>
      </router-link>

      <div class="topbar__actions">
        <!-- Theme toggle icon button -->
        <button class="topbar__icon-btn" @click="cycleTheme" :title="'Theme: ' + theme.label">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        </button>

        <a :href="personal.github" target="_blank" rel="noopener" class="topbar__icon-btn" title="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>

        <a :href="personal.linkedin" target="_blank" rel="noopener" class="topbar__icon-btn" title="LinkedIn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
      </div>
    </header>

    <!-- ============================================================
      MOBILE BACKDROP
    ============================================================ -->
    <div
      :class="['sidebar-backdrop', isMobile && sidebarOpen && 'sidebar-backdrop--visible']"
      @click="closeSidebar"
    />

    <!-- ============================================================
      LEFT SIDEBAR
    ============================================================ -->
    <aside :class="['sidebar', sidebarClasses]">
      <div v-show="sidebarOpen" class="sidebar__inner">
        <nav class="sidebar__nav">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="sidebar__link"
            :class="{ 'sidebar__link--active': isActive(link.to) }"
            @click="onNavClick"
          >
            <span class="sidebar__link-text">{{ link.label }}</span>
          </router-link>
        </nav>

        <div class="sidebar__divider" />

        <span class="sidebar__label mono" @click="themeOpen = !themeOpen">
          // theme
          <span :class="['sidebar__label-arrow', themeOpen && 'sidebar__label-arrow--open']">&#9660;</span>
        </span>
        <div :class="['sidebar__themes', !themeOpen && 'sidebar__themes--closed']">
          <button
            v-for="(t, key) in THEMES"
            :key="key"
            class="sidebar__theme-btn"
            :class="{ active: manualOverride === key }"
            @click="setTheme(key)"
          >
            <span class="theme-dot" :style="{ background: t.primary }" />
            {{ t.label }}
          </button>
        </div>

        <div class="sidebar__bottom">
          <span class="sidebar__location mono">{{ personal.location }}</span>
        </div>
      </div>
    </aside>

    <!-- Sidebar toggle (desktop only) -->
    <button
      v-show="!isMobile"
      class="sidebar__toggle"
      :class="{ 'sidebar__toggle--collapsed': !sidebarOpen }"
      @click="sidebarOpen = !sidebarOpen"
      :title="sidebarOpen ? 'Collapse' : 'Expand'"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline v-if="sidebarOpen" points="15 18 9 12 15 6" />
        <polyline v-else points="9 18 15 12 9 6" />
      </svg>
    </button>

    <!-- ============================================================
      MAIN CONTENT
    ============================================================ -->
    <main :class="mainClasses">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :theme="theme" />
        </transition>
      </router-view>
      <AppFooter />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from './composables/useTheme'
import StarfieldCanvas from './components/StarfieldCanvas.vue'
import AppFooter from './components/AppFooter.vue'
import { personal, navLinks } from './data/portfolio'

const { theme, manualOverride, autoTheme, setTheme, THEMES } = useTheme()

const route = useRoute()
const scrolled = ref(false)
const themeOpen = ref(false)
const windowWidth = ref(window.innerWidth)
const sidebarOpen = ref(windowWidth.value > 900)

const isMobile = computed(() => windowWidth.value <= 900)

const sidebarClasses = computed(() => ({
  'sidebar--collapsed': !sidebarOpen.value && !isMobile.value,
  'sidebar--mobile': isMobile.value,
  'sidebar--mobile-open': isMobile.value && sidebarOpen.value,
}))

const mainClasses = computed(() => ({
  'main-content': true,
  'main-content--expanded': !sidebarOpen.value || isMobile.value,
}))

function isActive(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to
}

function cycleTheme() {
  const keys = Object.keys(THEMES) as string[]
  const current = (manualOverride.value || autoTheme.value.name)!
  const idx = keys.indexOf(current)
  const next = keys[(idx + 1) % keys.length]!
  setTheme(next)
}

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value
}

function closeSidebar() {
  sidebarOpen.value = false
}

function onNavClick() {
  if (isMobile.value) {
    sidebarOpen.value = false
  }
}

function onResize() {
  windowWidth.value = window.innerWidth
}

function onScroll() {
  scrolled.value = window.scrollY > 10
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})

const cssVars = computed(() => ({
  '--bg': theme.value.bg,
  '--surface': theme.value.surface,
  '--surface2': theme.value.surface2,
  '--primary': theme.value.primary,
  '--secondary': theme.value.secondary,
  '--accent': theme.value.accent,
  '--text': theme.value.text,
  '--muted': theme.value.muted,
  '--border': theme.value.border,
  '--glow': theme.value.glow,
}))

function fireflyStyle(i: number) {
  const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)']
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    width: `${2 + Math.random() * 3}px`,
    height: `${2 + Math.random() * 3}px`,
    background: colors[i % 3],
    animationDuration: `${5 + Math.random() * 9}s`,
    animationDelay: `${Math.random() * 10}s`,
  }
}
</script>

<style scoped>
.app-root {
  min-height: 100vh;
  position: relative;
  background: var(--bg);
  color: var(--text);
  transition: background 0.8s ease, color 0.8s ease;
}

/* ============================================================
  TOP BAR
============================================================ */
.topbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 64px;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  background: rgba(8, 9, 26, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  transition: background 0.4s ease, border-color 0.4s ease;
}
.topbar--scrolled {
  background: rgba(15, 17, 40, 0.88);
}
.light-mode .topbar {
  background: rgba(255, 255, 255, 0.75);
}
.light-mode .topbar--scrolled {
  background: rgba(255, 255, 255, 0.94);
}

.topbar__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text);
  font-weight: 700;
  font-size: 22px;
  font-family: var(--font-head);
  letter-spacing: -0.5px;
}
.logo-icon { color: var(--primary); font-family: var(--font-mono); font-size: 22px; }
.logo-dot { color: var(--primary); }

.topbar__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.topbar__icon-btn {
  width: 40px; height: 40px;
  border-radius: 10px;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--muted);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
}
.topbar__icon-btn:hover { color: var(--primary); border-color: var(--primary); }

/* Hamburger button (mobile only) */
.topbar__hamburger {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: transparent;
  border: 1px solid var(--border);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 8px;
  transition: all 0.3s;
}
.topbar__hamburger:hover {
  border-color: var(--primary);
}

.hamburger-line,
.hamburger-line::before,
.hamburger-line::after {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--muted);
  border-radius: 2px;
  transition: all 0.3s ease;
  position: relative;
}
.hamburger-line::before,
.hamburger-line::after {
  content: '';
  position: absolute;
  left: 0;
}
.hamburger-line::before { top: -5px; }
.hamburger-line::after  { top:  5px; }

.hamburger-line.open {
  background: transparent;
}
.hamburger-line.open::before {
  top: 0;
  transform: rotate(45deg);
  background: var(--primary);
}
.hamburger-line.open::after {
  top: 0;
  transform: rotate(-45deg);
  background: var(--primary);
}

/* ============================================================
  BACKDROP (mobile)
============================================================ */
.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 150;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.sidebar-backdrop--visible {
  display: block;
  opacity: 1;
}

/* ============================================================
  LEFT SIDEBAR
============================================================ */
.sidebar {
  position: fixed;
  top: 64px; left: 0;
  width: 260px;
  height: calc(100vh - 64px);
  background: var(--surface);
  border-right: 1px solid var(--border);
  z-index: 175;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.35s ease;
}

.sidebar--collapsed {
  width: 0;
  border-right-color: transparent;
}

/* Mobile sidebar: hidden off-screen by default, slides in as overlay */
.sidebar--mobile {
  transform: translateX(-100%);
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  width: 280px;
  max-width: 85vw;
}
.sidebar--mobile-open {
  transform: translateX(0);
  box-shadow: 8px 0 40px rgba(0, 0, 0, 0.4);
}

/* Collapse toggle button (desktop only) */
.sidebar__toggle {
  position: fixed;
  top: 74px;
  left: 276px;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface2);
  color: var(--muted);
  cursor: pointer;
  transition: left 0.35s cubic-bezier(0.4, 0, 0.2, 1), color 0.25s, border-color 0.25s;
  flex-shrink: 0;
}
.sidebar__toggle:hover {
  color: var(--primary);
  border-color: var(--primary);
}
.sidebar__toggle--collapsed {
  left: 12px;
}

.sidebar__inner {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 12px;
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--muted);
  text-decoration: none;
  border-radius: 10px;
  border-left: 3px solid transparent;
  transition: all 0.25s;
  white-space: nowrap;
  overflow: hidden;
}
.sidebar__link:hover {
  background: var(--surface2);
  color: var(--text);
}
.sidebar__link--active {
  background: rgba(79, 158, 255, 0.12);
  color: var(--primary);
  border-left: 3px solid var(--primary);
}

.sidebar__link-text {
  font-size: 16px;
}


.sidebar__divider {
  height: 1px;
  background: var(--border);
  margin: 24px 16px;
}

.sidebar__label {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 0 20px;
  margin-bottom: 10px;
  cursor: pointer;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sidebar__label:hover { color: var(--text); }
.sidebar__label-arrow {
  font-size: 10px;
  transition: transform 0.3s;
  display: inline-block;
}
.sidebar__label-arrow--open { transform: rotate(180deg); }

.sidebar__themes {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 12px;
  overflow: hidden;
  transition: max-height 0.35s ease, opacity 0.3s ease;
  max-height: 300px;
  opacity: 1;
}
.sidebar__themes--closed {
  max-height: 0;
  opacity: 0;
}

.sidebar__theme-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  border: none;
  background: none;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 13px;
  cursor: pointer;
  border-radius: 8px;
  text-align: left;
  transition: all 0.2s;
}
.sidebar__theme-btn:hover { color: var(--text); background: var(--surface2); }
.sidebar__theme-btn.active { color: var(--primary); }
.theme-dot {
  width: 10px; height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.sidebar__bottom {
  margin-top: auto;
  padding: 0 20px 24px;
}
.sidebar__location {
  font-size: 12px;
  color: var(--muted);
}

/* ============================================================
  MAIN CONTENT
============================================================ */
.main-content {
  margin-left: 260px;
  padding-top: 64px;
  min-height: 100vh;
  position: relative;
  z-index: 2;
  transition: margin-left 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.main-content--expanded {
  margin-left: 0;
}

/* Fireflies */
.fireflies-layer {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}
.firefly-dot {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
  opacity: 0;
  animation: firefly-float linear infinite;
}
@keyframes firefly-float {
  0%   { transform: translate(0, 0); opacity: 0; }
  20%  { opacity: 0.6; }
  50%  { transform: translate(120px, -180px); opacity: 0.2; }
  80%  { opacity: 0.5; }
  100% { transform: translate(260px, 20px); opacity: 0; }
}

/* Page transitions */
.page-enter-active { transition: all 0.4s ease; }
.page-leave-active { transition: all 0.25s ease; }
.page-enter-from { opacity: 0; transform: translateY(20px); }
.page-leave-to { opacity: 0; transform: translateY(-10px); }

/* ============================================================
  RESPONSIVE
============================================================ */
@media (max-width: 900px) {
  .topbar {
    padding: 0 16px;
    height: 56px;
  }
  .topbar__logo {
    font-size: 20px;
  }
  .logo-icon { font-size: 20px; }
  .topbar__icon-btn {
    width: 36px; height: 36px;
  }
  .topbar__hamburger {
    display: flex;
    width: 36px; height: 36px;
  }

  .sidebar {
    top: 56px;
    height: calc(100vh - 56px);
  }

  .main-content {
    margin-left: 0;
    padding-top: 56px;
  }
  .main-content--expanded {
    margin-left: 0;
  }

  /* Sidebar toggle is desktop-only */
  .sidebar__toggle {
    display: none;
  }
}
</style>
