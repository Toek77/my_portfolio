<template>
  <div class="about-page">
    <!-- ============================================================
      HEADER
    ============================================================ -->
    <section class="about-header fade-up">
      <span class="section-eyebrow mono">// about me</span>
      <h1 class="section-heading">About Me</h1>
      <p class="about-intro">
        I'm <span class="highlight">Tak Toek</span>, a Year 4 Computer Science student at ITC passionate about building clean interfaces and connecting them to solid backends.
      </p>
      <p class="about-bio">{{ personal.bio }}</p>
    </section>

    <!-- ============================================================
      STATS
    ============================================================ -->
    <section class="stats-section">
      <div class="stats-grid">
        <div
          v-for="(s, i) in aboutStats"
          :key="s.label"
          class="glass stat-card fade-up"
          :style="{ animation: statFloatAnims[i] }"
        >
          <span class="stat-card__number">{{ s.value }}</span>
          <span class="stat-card__label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- ============================================================
      QUICK GLANCE — Clean 2-col, no boxes
    ============================================================ -->
    <section class="glance-section">
      <span class="section-eyebrow mono fade-up">// at a glance</span>
      <h2 class="section-heading fade-up">Quick Info</h2>

      <div class="glance-grid fade-up">
        <div class="glance-col">
          <div class="glance-row">
            <span class="glance-label">Education</span>
            <span class="glance-value">{{ aboutQuickInfo.education }}</span>
          </div>
          <div class="glance-row">
            <span class="glance-label">Status</span>
            <span class="glance-value glance-value--accent">{{ aboutQuickInfo.status }}</span>
          </div>
          <div class="glance-row">
            <span class="glance-label">Location</span>
            <span class="glance-value">{{ personal.location }}</span>
          </div>
          <div class="glance-row">
            <span class="glance-label">Email</span>
            <a :href="'mailto:' + personal.email" class="glance-value glance-link">{{ personal.email }}</a>
          </div>
          <div class="glance-row">
            <span class="glance-label">Phone</span>
            <span class="glance-value">{{ personal.phone }}</span>
          </div>
        </div>

        <div class="glance-col">
          <div class="glance-row">
            <span class="glance-label">Languages</span>
            <span class="glance-value">{{ aboutQuickInfo.languages }}</span>
          </div>
          <div class="glance-row">
            <span class="glance-label">Coursework</span>
            <span class="glance-value">{{ aboutQuickInfo.coursework }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
      WHAT I'M LOOKING FOR — 2 clean cards, SVG icons
    ============================================================ -->
    <section class="looking-section">
      <span class="section-eyebrow mono fade-up">// opportunities</span>
      <h2 class="section-heading fade-up">What I'm Looking For</h2>

      <div class="looking-grid">
        <div class="glass looking-card fade-up" :style="{ animation: 'float-7 6s ease-in-out 0s infinite' }">
          <div class="looking-card__icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <h3 class="looking-title">Availability</h3>
          <ul class="looking-list">
            <li><strong>Status:</strong> Open to internships</li>
            <li><strong>Type:</strong> Web Development</li>
            <li><strong>Location:</strong> {{ personal.location }} (on-site or remote)</li>
            <li><strong>Start:</strong> Immediate</li>
          </ul>
        </div>

        <div class="glass looking-card fade-up" :style="{ animation: 'float-8 6.5s ease-in-out 0.4s infinite' }">
          <div class="looking-card__icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <h3 class="looking-title">Goals</h3>
          <ul class="looking-list">
            <li>Web development internship</li>
            <li>Collaborative team projects</li>
            <li>Mentorship &amp; code reviews</li>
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
      OUTSIDE THE CODE
    ============================================================ -->
    <section class="outside-section">
      <span class="section-eyebrow mono fade-up">// outside the code</span>
      <h2 class="section-heading fade-up">When I'm Not Coding</h2>

      <div class="outside-grid">
        <div
          v-for="(h, i) in hobbies"
          :key="h.label"
          class="glass hobby-card fade-up"
          :style="{ animation: hobbyFloatAnims[i], transitionDelay: i * 0.08 + 's' }"
        >
          <!-- Tech Research -->
          <svg v-if="h.icon === 'tech'" class="hobby-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="4" width="20" height="16" rx="2"/><line x1="8" y1="2" x2="8" y2="4"/><line x1="16" y1="2" x2="16" y2="4"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <!-- Music -->
          <svg v-else-if="h.icon === 'music'" class="hobby-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
          </svg>
          <!-- Gaming -->
          <svg v-else-if="h.icon === 'gaming'" class="hobby-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 11h4M8 9v4M15 11h.01M18 9h.01"/><rect x="2" y="4" width="20" height="16" rx="2"/>
          </svg>
          <!-- YouTube -->
          <svg v-else-if="h.icon === 'youtube'" class="hobby-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15"/>
          </svg>
          <!-- Code -->
          <svg v-else class="hobby-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
          </svg>
          <h4 class="hobby-label">{{ h.label }}</h4>
          <p class="hobby-desc">{{ h.desc }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { personal, services, hobbies, aboutStats, aboutQuickInfo } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const statFloatAnims = [
  'float-stat-a 5.5s ease-in-out 0s infinite',
  'float-stat-b 6s ease-in-out 0.6s infinite',
  'float-stat-c 5s ease-in-out 1.2s infinite',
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
  gap: 16px;
  max-width: 540px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 26px;
  border-radius: 14px;
}

.stat-card__number {
  font-size: 38px;
  font-weight: 700;
  font-family: var(--font-head);
  color: var(--primary);
  line-height: 1;
  white-space: nowrap;
}

.stat-card__label {
  font-size: 13px;
  color: var(--muted);
  line-height: 1.4;
}

/* ============================================================
   QUICK GLANCE — clean rows, no boxes
   ============================================================ */
.glance-section {
  padding: 0 0 60px;
}

.glance-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.glance-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.glance-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.glance-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.glance-label {
  font-size: 10px;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-family: var(--font-mono);
}

.glance-value {
  font-size: 0.95rem;
  color: var(--text);
  font-weight: 600;
  line-height: 1.5;
}

.glance-value--accent {
  color: var(--accent);
}

.glance-link {
  text-decoration: none;
  transition: color 0.25s;
}

.glance-link:hover {
  color: var(--primary);
}

/* ============================================================
   LOOKING FOR — 2 cards, SVG icons
   ============================================================ */
.looking-section {
  padding: 0 0 60px;
}

.looking-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.looking-card {
  padding: 32px;
  border-radius: 16px;
}

.looking-card__icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--surface2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  margin-bottom: 16px;
}

.looking-card:nth-child(2) .looking-card__icon {
  color: var(--accent);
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
   OUTSIDE THE CODE
   ============================================================ */
.outside-section {
  padding: 60px 0;
}

.outside-grid {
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

.hobby-icon-svg {
  color: var(--primary);
  flex-shrink: 0;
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
  .about-page { padding: 40px 32px 80px; }
  .stats-grid,
  .services-grid,
  .looking-grid,
  .glance-grid { grid-template-columns: 1fr; }
  .stats-grid { max-width: 300px; margin: 0 auto; }
  .glance-grid { gap: 0; }
  .outside-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 500px) {
  .about-page { padding: 24px 20px 60px; }
  .stats-grid { max-width: 100%; }
  .outside-grid { grid-template-columns: 1fr 1fr; }
  .stat-card { padding: 18px 22px; }
  .stat-card__number { font-size: 32px; }
}
</style>
