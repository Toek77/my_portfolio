<template>
  <div class="skills-page">
    <!-- ============================================================
      TECH STACK — Clean card grid
    ============================================================ -->
    <section class="stack-section">
      <span class="section-eyebrow mono fade-up">// skills</span>
      <h1 class="section-heading fade-up">Tech Stack</h1>

      <div class="stack-grid">
        <div
          v-for="cat in skillCategories"
          :key="cat.key"
          class="glass stack-card fade-up"
          :style="{ animation: cardFloatAnims[cat.key] }"
        >
          <!-- Card header -->
          <div class="stack-card__header">
            <span class="stack-card__dot" :style="{ background: 'var(--' + cat.color + ')' }" />
            <span class="stack-card__label mono">{{ cat.label }}</span>
          </div>

          <!-- Skill pills -->
          <div class="stack-card__pills">
            <span
              v-for="item in cat.items"
              :key="item.name"
              class="skill-pill"
              :style="{ borderColor: 'var(--' + cat.color + ')', color: 'var(--' + cat.color + ')' }"
            >
              {{ item.name }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
      TIMELINE — Career path
    ============================================================ -->
    <section class="timeline-section">
      <span class="section-eyebrow mono fade-up">// journey</span>
      <h2 class="section-heading fade-up">My Path</h2>

      <div class="timeline">
        <div class="timeline-line" />

        <div
          v-for="(item, i) in experience"
          :key="item.org"
          class="timeline-row"
          :class="item.side === 'right' ? 'tl--right' : 'tl--left'"
        >
          <div class="tl-card glass fade-up" :style="{ animation: tlFloatAnims[i] }">
            <span class="pill" :class="item.color">{{ item.period }}</span>
            <h3 class="tl-title">{{ item.title }}</h3>
            <span class="tl-org" :style="{ color: 'var(--' + item.color + ')' }">{{ item.org }}</span>
            <ul class="tl-points">
              <li v-for="pt in item.points" :key="pt">{{ pt }}</li>
            </ul>
          </div>
          <div class="tl-node" :class="'tl-node--' + item.color" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { skills, experience } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const skillCategories = computed(() => {
  return Object.entries(skills).map(([key, cat]) => ({
    key,
    label: cat.label,
    color: cat.color,
    items: cat.items,
  }))
})

const tlFloatAnims = [
  'float-1 6s ease-in-out 0s infinite',
  'float-2 6.5s ease-in-out 0.3s infinite',
  'float-3 5.5s ease-in-out 0.6s infinite',
  'float-4 7s ease-in-out 0.2s infinite',
  'float-5 6s ease-in-out 0.5s infinite',
  'float-6 5.8s ease-in-out 0.7s infinite',
  'float-7 6.3s ease-in-out 0.9s infinite',
  'float-8 7.2s ease-in-out 0.1s infinite',
  'float-1 5.2s ease-in-out 0.4s infinite',
  'float-3 6.8s ease-in-out 0.8s infinite',
]

const cardFloatAnims: Record<string, string> = {
  frontend: 'float-stat-a 6s ease-in-out 0s infinite',
  backend: 'float-stat-b 7s ease-in-out 0.8s infinite',
  tools: 'float-stat-c 5.8s ease-in-out 1.6s infinite',
}
</script>

<style scoped>
.skills-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 72px 120px;
}

/* ============================================================
   TECH STACK — cards
   ============================================================ */
.stack-section {
  padding-bottom: 60px;
}

.stack-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.stack-card {
  padding: 32px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.stack-card__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stack-card__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.stack-card__label {
  font-size: 13px;
  color: var(--text);
  letter-spacing: 0.5px;
  font-weight: 600;
}

.stack-card__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 99px;
  font-family: var(--font-mono);
  font-size: 12px;
  background: transparent;
  border: 1px solid;
  transition: all 0.25s;
}

.skill-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px var(--glow);
}

/* ============================================================
   TIMELINE
   ============================================================ */
.timeline-section {
  padding: 60px 0 0;
}

.timeline {
  position: relative;
  max-width: 860px;
  margin: 0 auto;
}

.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--primary);
  opacity: 0.15;
  transform: translateX(-50%);
}

.timeline-row {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-bottom: 40px;
}

.tl--left {
  justify-content: flex-start;
  padding-right: 50%;
}

.tl--right {
  justify-content: flex-end;
  padding-left: 50%;
}

.tl-card {
  width: 90%;
  padding: 28px 32px;
  border-radius: 16px;
  position: relative;
}

.tl-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text);
  margin: 12px 0 4px;
}

.tl-org {
  font-size: 0.88rem;
  font-weight: 600;
  display: block;
  margin-bottom: 14px;
}

.tl-points {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tl-points li {
  font-size: 0.88rem;
  color: var(--muted);
  line-height: 1.5;
}

/* Timeline nodes */
.tl-node {
  position: absolute;
  left: 50%;
  top: 24px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transform: translate(-50%, 0);
  z-index: 2;
}

.tl-node--primary { background: var(--primary); }
.tl-node--secondary { background: var(--secondary); }
.tl-node--accent { background: var(--accent); }

.timeline-row:hover .tl-node {
  box-shadow: 0 0 16px currentColor;
}

/* ============================================================
   BOX FLOATS
   ============================================================ */
@keyframes float-stat-a {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
@keyframes float-stat-b {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes float-stat-c {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 1200px) {
  .skills-page { padding: 60px 40px 100px; }
}

@media (max-width: 900px) {
  .skills-page { padding: 40px 32px 80px; }
  .stack-grid { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }

  .timeline-line { left: 20px; }
  .tl--left,
  .tl--right { padding: 0 0 0 48px; justify-content: flex-start; }
  .tl-node { left: 20px; }
  .tl-card { width: 100%; }
}

@media (max-width: 500px) {
  .skills-page { padding: 24px 20px 60px; }
  .stack-card { padding: 24px; }
  .tl-card { padding: 20px 24px; }
}
</style>
