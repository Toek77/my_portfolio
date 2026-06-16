<template>
  <div class="home-page">
    <!-- ============================================================
      HERO
    ============================================================ -->
    <section class="hero">
      <div class="hero-grid">
        <!-- Left: Text -->
        <div class="hero__text">
          <div class="hero__badge fade-up">
            <span class="pulse-dot" />
            <span class="mono">Available for Internship</span>
          </div>

          <h1 class="hero__name fade-up">
            {{ personal.name }}<span class="hero__dot">.</span>
          </h1>

          <div class="hero__roles fade-up">
            <TypingText :strings="personal.roles" />
          </div>

          <p class="hero__tagline fade-up">{{ personal.tagline }}</p>

          <div class="hero__stack fade-up">
            <span v-for="t in ['Vue 3','NestJS','PostgreSQL','TypeScript','Tailwind CSS']" :key="t" class="pill">{{ t }}</span>
          </div>

          <div class="hero__actions fade-up">
            <router-link to="/contact" class="btn-primary">Got a project?</router-link>
            <a :href="personal.linkedin" target="_blank" rel="noopener" class="btn-ghost">LinkedIn</a>
          </div>
        </div>

        <!-- Right: Profile -->
        <div class="hero__visual fade-up">
          <ProfileVisual />
        </div>
      </div>
    </section>

    <!-- ============================================================
      STATS
    ============================================================ -->
    <section class="stats-section fade-up">
      <StatsBar :stats="statsData" />
    </section>

    <!-- ============================================================
      SERVICES
    ============================================================ -->
    <section class="services-section">
      <span class="section-eyebrow mono fade-up">// what i do</span>
      <h2 class="section-heading fade-up">What I have learned</h2>

      <div class="services-grid">
        <div
          v-for="(svc, i) in services"
          :key="svc.title"
          class="glass service-card fade-up"
          :style="{ animation: svcFloatAnims[i], transitionDelay: i * 0.1 + 's' }"
        >
          <div class="svc-icon" :style="{ color: 'var(--' + svc.color + ')' }">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path v-if="svc.icon === 'layers'" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              <template v-else-if="svc.icon === 'server'">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" />
              </template>
              <template v-else>
                <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
              </template>
            </svg>
          </div>
          <h3 class="svc-title">{{ svc.title }}</h3>
          <p class="svc-desc">{{ svc.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ============================================================
      SELECTED PROJECTS
    ============================================================ -->
    <section class="projects-section">
      <span class="section-eyebrow mono fade-up">// engineering log</span>
      <h2 class="section-heading fade-up">Selected Projects</h2>

      <div class="projects-list">
        <ProjectCard
          v-for="(p, i) in projects.slice(0, 3)"
          :key="p.id"
          :project="p"
          :index="i"
          :reverse="i % 2 !== 0"
        />
      </div>

      <div class="projects-more fade-up">
        <router-link to="/projects" class="btn-ghost">View All Projects &rarr;</router-link>
      </div>
    </section>

    <!-- ============================================================
      CTA
    ============================================================ -->
    <section class="cta-section fade-up">
      <hr class="cta-rule" />
      <span class="cta-eyebrow mono">// open to work</span>
      <h2 class="cta-heading">
        Let's work <span class="cta-accent">together</span><span class="cta-dot">.</span>
      </h2>
      <p class="cta-sub">
        Open to internship opportunities and interesting projects. Whether you want to collaborate or just chat about tech — I'm here.
      </p>
      <router-link to="/contact" class="btn-primary">Open Connection</router-link>
    </section>
  </div>
</template>

<script setup lang="ts">
import TypingText from '../components/TypingText.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProfileVisual from '../components/ProfileVisual.vue'

import StatsBar from '../components/StatsBar.vue'
import { personal, services, projects } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const statsData = [
  { value: 3, label: 'Projects<br />Built', plus: false },
  { value: 10, label: 'Technologies<br />Learned' },
  { value: 4, label: 'Years<br />Learning', plus: false },
  { value: 2, label: 'Languages<br />Spoken', plus: false },
]

const svcFloatAnims = [
  'float-svc-a 6.5s ease-in-out 0s infinite',
  'float-svc-b 7s ease-in-out 0.6s infinite',
  'float-svc-c 6s ease-in-out 1.2s infinite',
]
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 72px 120px;
}

/* ============================================================
   HERO
   ============================================================ */
.hero {
  padding: 48px 0 80px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

/* Left text */
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 99px;
  font-size: 13px;
  color: var(--accent);
  margin-bottom: 40px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 12px var(--accent);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.hero__name {
  font-size: clamp(3.2rem, 6vw, 5.5rem);
  font-weight: 700;
  letter-spacing: -3px;
  line-height: 1.02;
  margin-bottom: 12px;
  color: var(--text);
}

.hero__dot { color: var(--primary); }

.hero__roles {
  font-size: 1.2rem;
  color: var(--muted);
  margin-bottom: 20px;
  min-height: 2em;
  font-family: var(--font-mono);
}

.hero__tagline {
  font-size: 1.1rem;
  color: var(--muted);
  line-height: 1.7;
  max-width: 500px;
  margin-bottom: 28px;
}

.hero__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 36px;
}

.hero__actions {
  display: flex;
  gap: 16px;
}

/* Right visual */
.hero__visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ============================================================
   STATS
   ============================================================ */
.stats-section {
  padding: 48px 0 100px;
}

/* ============================================================
   SERVICES
   ============================================================ */
.services-section {
  padding: 80px 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.service-card {
  padding: 36px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-top: 3px solid var(--primary);
}

.service-card:nth-child(2) { border-top-color: var(--secondary); }
.service-card:nth-child(3) { border-top-color: var(--accent); }

.svc-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--surface2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.svc-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
}

.svc-desc {
  font-size: 0.92rem;
  color: var(--muted);
  line-height: 1.7;
}

/* ============================================================
   PROJECTS
   ============================================================ */
.projects-section {
  padding: 80px 0;
}

.projects-more {
  margin-top: 16px;
}

/* ============================================================
   CTA
   ============================================================ */
.cta-section {
  padding: 40px 0 0;
  text-align: center;
}

.cta-rule {
  border: none;
  border-top: 1px solid var(--border);
  margin-bottom: 48px;
}

.cta-eyebrow {
  display: block;
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.cta-heading {
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 700;
  letter-spacing: -1.5px;
  line-height: 1.1;
  color: var(--text);
  margin: 0 0 20px;
}

.cta-dot { color: var(--accent); }

.cta-accent {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.cta-sub {
  font-size: 1.05rem;
  color: var(--muted);
  line-height: 1.7;
  margin: 0 auto 32px;
  max-width: 520px;
}

/* ============================================================
   ANIMATIONS
   ============================================================ */
@keyframes float-svc-a {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
@keyframes float-svc-b {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
}
@keyframes float-svc-c {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 1200px) {
  .home-page {
    padding: 60px 40px 100px;
  }
}

@media (max-width: 1000px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 48px;
    text-align: center;
  }

  .hero__visual { order: -1; }

  .hero__tagline {
    margin-left: auto;
    margin-right: auto;
  }

  .hero__stack,
  .hero__actions {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .home-page {
    padding: 40px 32px 80px;
  }

  .services-grid {
    grid-template-columns: 1fr;
    max-width: 420px;
    margin: 0 auto;
  }

  .hero__name {
    font-size: clamp(2.5rem, 10vw, 3.5rem);
  }

  .stats-section { padding: 20px 0 60px; }
  .services-section,
  .projects-section { padding: 50px 0; }
}

@media (max-width: 500px) {
  .home-page {
    padding: 20px 20px 60px;
  }

  .hero { padding: 24px 0 48px; }
  .hero__actions { flex-direction: column; align-items: center; }
  .hero__badge { font-size: 12px; padding: 6px 14px; margin-bottom: 28px; }

  .service-card { padding: 24px; }
}
</style>
