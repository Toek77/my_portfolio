<template>
  <div class="about-page">
    <!-- ============================================================
      HEADER
    ============================================================ -->
    <section class="about-header fade-up">
      <span class="section-eyebrow mono">// about me</span>
      <h1 class="section-heading">About Me</h1>
      <p class="about-intro">
        I'm <span class="mono highlight">Toek</span>, a full-stack developer passionate about building complete applications from database to UI.
      </p>
      <p class="about-bio">{{ personal.bio }}</p>
    </section>

    <!-- ============================================================
      STATS
    ============================================================ -->
    <section class="stats-section">
      <div class="stats-grid">
        <div
          class="glass stat-card fade-up"
          :style="{ animation: 'float-stat-a 6s ease-in-out 0s infinite' }"
        >
          <span class="stat-card__number">5<span class="stat-card__plus">+</span></span>
          <span class="stat-card__label">Projects<br />Built</span>
        </div>
        <div
          class="glass stat-card fade-up"
          :style="{ animation: 'float-stat-b 7s ease-in-out 0.8s infinite' }"
        >
          <span class="stat-card__number">10<span class="stat-card__plus">+</span></span>
          <span class="stat-card__label">Technologies<br />Mastered</span>
        </div>
        <div
          class="glass stat-card fade-up"
          :style="{ animation: 'float-stat-c 5.8s ease-in-out 1.6s infinite' }"
        >
          <span class="stat-card__number">1<span class="stat-card__plus">+</span></span>
          <span class="stat-card__label">Year<br />Learning</span>
        </div>
      </div>
    </section>

    <!-- ============================================================
      DETAILS
    ============================================================ -->
    <section class="details-section fade-up">
      <div class="details-grid">
        <div class="glass detail-card" v-for="(d, i) in details" :key="d.label" :style="{ animation: detailFloatAnims[i] }">
          <span class="detail-icon">{{ d.icon }}</span>
          <div class="detail-text">
            <span class="detail-label">{{ d.label }}</span>
            <span class="detail-value" :class="{ 'detail-value--accent': d.accent }">{{ d.value }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
      WHAT I'M LOOKING FOR
    ============================================================ -->
    <section class="looking-section">
      <span class="section-eyebrow mono fade-up">// opportunities</span>
      <h2 class="section-heading fade-up">What I'm Looking For</h2>

      <div class="looking-grid">
        <div class="glass looking-card fade-up" :style="{ animation: 'float-7 6s ease-in-out 0s infinite' }">
          <span class="looking-icon">📅</span>
          <h3 class="looking-title">Availability</h3>
          <ul class="looking-list">
            <li><strong>Status:</strong> Open to internships</li>
            <li><strong>Type:</strong> Frontend / Full-Stack</li>
            <li><strong>Location:</strong> {{ personal.location }} (remote-friendly)</li>
            <li><strong>Start:</strong> Immediate</li>
          </ul>
        </div>

        <div class="glass looking-card fade-up" :style="{ animation: 'float-8 6.5s ease-in-out 0.4s infinite' }">
          <span class="looking-icon">🔍</span>
          <h3 class="looking-title">Interests</h3>
          <ul class="looking-list">
            <li>Vue.js & Nuxt ecosystem</li>
            <li>NestJS & Node.js backends</li>
            <li>PostgreSQL & database design</li>
            <li>Docker & DevOps workflows</li>
            <li>UI/UX design with Figma</li>
          </ul>
        </div>

        <div class="glass looking-card fade-up" :style="{ animation: 'float-1 7s ease-in-out 0.8s infinite' }">
          <span class="looking-icon">🎯</span>
          <h3 class="looking-title">Goals</h3>
          <ul class="looking-list">
            <li>Internship opportunities</li>
            <li>Collaborative team projects</li>
            <li>Mentorship & code reviews</li>
            <li>Real-world production experience</li>
            <li>Open source contributions</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============================================================
      SERVICES
    ============================================================ -->
    <section class="services-section">
      <span class="section-eyebrow mono fade-up">// expertise</span>
      <h2 class="section-heading fade-up">My Services</h2>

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
      HOBBIES
    ============================================================ -->
    <section class="hobbies-section">
      <span class="section-eyebrow mono fade-up">// outside the code</span>
      <h2 class="section-heading fade-up">When I'm Not Coding</h2>

      <div class="hobbies-grid">
        <div
          v-for="(h, i) in hobbies"
          :key="h.label"
          class="glass hobby-card fade-up"
          :style="{ animation: hobbyFloatAnims[i], transitionDelay: i * 0.08 + 's' }"
        >
          <span class="hobby-icon">{{ h.icon }}</span>
          <h4 class="hobby-label">{{ h.label }}</h4>
          <p class="hobby-desc">{{ h.desc }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { personal, services, hobbies } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const details = [
  { icon: '🎓', label: 'Education', value: 'ITC, Phnom Penh' },
  { icon: '💼', label: 'Status', value: 'Open to Internship', accent: true },
  { icon: '🔍', label: 'Interest', value: 'Full-Stack & UI/UX' },
  { icon: '📍', label: 'Location', value: personal.location },
  { icon: '🕐', label: 'Timezone', value: personal.timezone },
  { icon: '📧', label: 'Email', value: personal.email },
]

const detailFloatAnims = [
  'float-1 5.5s ease-in-out 0s infinite',
  'float-2 6s ease-in-out 0.15s infinite',
  'float-3 5s ease-in-out 0.3s infinite',
  'float-4 6.5s ease-in-out 0.45s infinite',
  'float-5 5.8s ease-in-out 0.6s infinite',
  'float-6 7s ease-in-out 0.1s infinite',
]

const svcFloatAnims = [
  'float-svc-a 6.5s ease-in-out 0s infinite',
  'float-svc-b 7s ease-in-out 0.6s infinite',
  'float-svc-c 6s ease-in-out 1.2s infinite',
]

const hobbyFloatAnims = [
  'float-1 5.8s ease-in-out 0s infinite',
  'float-2 6.3s ease-in-out 0.4s infinite',
  'float-3 5.2s ease-in-out 0.8s infinite',
  'float-4 6.8s ease-in-out 1.2s infinite',
  'float-5 7s ease-in-out 0.2s infinite',
]
</script>

<style scoped>
.about-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 72px 120px;
}

/* ============================================================
   HEADER
   ============================================================ */
.about-header {
  margin-bottom: 48px;
}

.about-intro {
  font-size: 1.25rem;
  color: var(--text);
  line-height: 1.6;
  max-width: 700px;
  margin-bottom: 20px;
}

.highlight {
  color: var(--primary);
}

.about-bio {
  font-size: 1.05rem;
  color: var(--muted);
  line-height: 1.8;
  max-width: 700px;
}

/* ============================================================
   STATS
   ============================================================ */
.stats-section {
  padding: 0 0 60px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 36px 40px;
  border-radius: 16px;
}

.stat-card__number {
  font-size: 60px;
  font-weight: 800;
  font-family: var(--font-head);
  color: var(--primary);
  line-height: 1;
  white-space: nowrap;
}

.stat-card__plus {
  color: var(--accent);
  font-size: 36px;
  font-weight: 700;
}

.stat-card__label {
  font-size: 15px;
  color: var(--muted);
  line-height: 1.5;
}

/* ============================================================
   DETAILS
   ============================================================ */
.details-section {
  padding: 0 0 60px;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.detail-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-radius: 14px;
}

.detail-icon {
  font-size: 24px;
  line-height: 1;
  flex-shrink: 0;
}

.detail-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.detail-label {
  font-size: 10px;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-family: var(--font-mono);
}

.detail-value {
  font-size: 0.95rem;
  color: var(--text);
  font-weight: 600;
}

.detail-value--accent {
  color: var(--accent);
}

/* ============================================================
   LOOKING FOR
   ============================================================ */
.looking-section {
  padding: 0 0 60px;
}

.looking-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.looking-card {
  padding: 32px;
  border-radius: 16px;
}

.looking-icon {
  font-size: 28px;
  display: block;
  margin-bottom: 16px;
}

.looking-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 18px;
}

.looking-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.looking-list li {
  font-size: 0.9rem;
  color: var(--muted);
  line-height: 1.6;
  padding-left: 16px;
  position: relative;
}

.looking-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--primary);
  opacity: 0.5;
}

.looking-list li strong {
  color: var(--text);
  font-weight: 600;
}

/* ============================================================
   SERVICES
   ============================================================ */
.services-section {
  padding: 60px 0;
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
   HOBBIES
   ============================================================ */
.hobbies-section {
  padding: 60px 0;
}

.hobbies-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.hobby-card {
  padding: 28px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  border-radius: 16px;
}

.hobby-icon {
  font-size: 32px;
  line-height: 1;
}

.hobby-label {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
}

.hobby-desc {
  font-size: 0.8rem;
  color: var(--muted);
  line-height: 1.5;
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
  .about-page { padding: 60px 40px 100px; }
}

@media (max-width: 900px) {
  .about-page { padding: 40px 24px 80px; }
  .stats-grid,
  .services-grid,
  .looking-grid { grid-template-columns: 1fr; }
  .details-grid { grid-template-columns: 1fr 1fr; }
  .hobbies-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 500px) {
  .about-page { padding: 24px 16px 60px; }
  .details-grid { grid-template-columns: 1fr; }
  .hobbies-grid { grid-template-columns: 1fr 1fr; }
  .stat-card { padding: 24px 28px; }
  .stat-card__number { font-size: 44px; }
}
</style>
