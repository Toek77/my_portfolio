<template>
  <div class="contact-page">
    <!-- ============================================================
      HEADER
    ============================================================ -->
    <header class="contact-header fade-up">
      <span class="section-eyebrow mono">// establish connection</span>
      <h1 class="section-heading">
        Let's Build the <span class="contact-accent">Extraordinary</span>
      </h1>
      <p class="contact-sub">
        Open to internship opportunities and interesting projects.
        Whether you want to collaborate or just chat about tech — I'm ready.
      </p>
    </header>

    <!-- ============================================================
      BOXES — 1 vertical + 2 horizontal
    ============================================================ -->
    <div class="boxes-grid">
      <!-- VERTICAL: Contact Info -->
      <div class="glass card card--vertical fade-up" :style="{ animation: 'float-1 6s ease-in-out 0s infinite' }">
        <h2 class="card-heading">Contact Info</h2>
        <p class="card-intro">Feel free to reach out through any of these channels.</p>

        <div class="info-list">
          <div class="info-row">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="label">Email</span>
              <a :href="'mailto:' + personal.email" class="value">{{ personal.email }}</a>
            </div>
          </div>

          <div class="info-row">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="label">Location</span>
              <span class="value">{{ personal.location }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="label">Phone</span>
              <span class="value">{{ personal.phone }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="label">Timezone</span>
              <span class="value">{{ personal.timezone }}</span>
            </div>
          </div>
        </div>

        <a :href="'mailto:' + personal.email" class="btn-primary card-btn">Send an Email</a>
      </div>

      <!-- HORIZONTAL #1: On the Web -->
      <div class="glass card card--horizontal fade-up" :style="{ animation: 'float-2 6.5s ease-in-out 0.3s infinite' }">
        <h2 class="card-heading">On the Web</h2>
        <p class="card-intro">Find me on these platforms.</p>

        <div class="social-grid">
          <a :href="personal.github" target="_blank" rel="noopener" class="social-link-item">
            <div class="icon-box icon-box--sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <span class="social-name">GitHub</span>
            <span class="social-arrow">&nearr;</span>
          </a>

          <a :href="personal.linkedin" target="_blank" rel="noopener" class="social-link-item">
            <div class="icon-box icon-box--sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
            <span class="social-name">LinkedIn</span>
            <span class="social-arrow">&nearr;</span>
          </a>

          <a :href="personal.telegram" target="_blank" rel="noopener" class="social-link-item">
            <div class="icon-box icon-box--sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394a.759.759 0 01-.587.284l.212-3.036 5.528-4.995c.245-.218-.054-.34-.378-.152l-6.822 4.293-2.944-.92c-.64-.199-.653-.64.136-.95l11.529-4.44c.534-.2 1 .13.826.944z"/>
              </svg>
            </div>
            <span class="social-name">Telegram</span>
            <span class="social-arrow">&nearr;</span>
          </a>

          <a :href="personal.instagram" target="_blank" rel="noopener" class="social-link-item">
            <div class="icon-box icon-box--sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </div>
            <span class="social-name">Instagram</span>
            <span class="social-arrow">&nearr;</span>
          </a>
        </div>
      </div>

      <!-- HORIZONTAL #2: Quick Facts -->
      <div class="glass card card--horizontal fade-up" :style="{ animation: 'float-3 7s ease-in-out 0.6s infinite' }">
        <h2 class="card-heading">Quick Facts</h2>
        <p class="card-intro">A snapshot of where I'm at right now.</p>

        <div class="facts-row">
          <div class="fact-item">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <div class="fact-text">
              <span class="fact-title">Currently</span>
              <span class="fact-desc">Web Dev student at ITC</span>
            </div>
          </div>

          <div class="fact-item">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="6"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
            </div>
            <div class="fact-text">
              <span class="fact-title">Looking For</span>
              <span class="fact-desc">Internship — remote or on-site</span>
            </div>
          </div>

          <div class="fact-item">
            <div class="icon-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div class="fact-text">
              <span class="fact-title">Response</span>
              <span class="fact-desc">Usually within 24 hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================
      CTA
    ============================================================ -->
    <section class="cta-section fade-up">
      <hr class="cta-rule" />
      <h2 class="cta-heading">
        Ready to <span class="cta-accent">connect</span><span class="cta-dot">?</span>
      </h2>
      <p class="cta-sub">
        Whether you have a project idea, internship opportunity, or just want to say hi — don't hesitate to reach out. I'm always excited to meet new people in tech.
      </p>
      <a :href="'mailto:' + personal.email" class="btn-primary">Say Hello</a>
    </section>
  </div>
</template>

<script setup lang="ts">
import { personal } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()
</script>

<style scoped>
.contact-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 70px 72px 120px;
}

/* Header */
.contact-header {
  text-align: center;
  max-width: 650px;
  margin: 0 auto 64px;
}

.contact-accent {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.contact-sub {
  font-size: 1.1rem;
  color: var(--muted);
  line-height: 1.7;
  margin-top: 12px;
}

/* ============================================================
   BOXES GRID — 1 vertical + 2 horizontal
   ============================================================ */
.boxes-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 28px;
  max-width: 700px;
  margin: 0 auto;
}

/* Vertical card spans both rows */
.card--vertical {
  grid-row: 1 / 3;
}

.card {
  padding: 40px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
}

.card-heading {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 6px;
}

.card-intro {
  font-size: 0.88rem;
  color: var(--muted);
  margin-bottom: 28px;
}

/* ============================================================
   CONTACT INFO (vertical card)
   ============================================================ */
.info-list {
  display: flex;
  flex-direction: column;
  gap: 22px;
  flex: 1;
}

.info-row {
  display: flex;
  gap: 16px;
  align-items: center;
}

.icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--surface2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--primary);
}

.icon-box--sm {
  width: 36px;
  height: 36px;
  border-radius: 10px;
}

.info-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.label {
  font-size: 10px;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-family: var(--font-mono);
}

.value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}

a.value:hover {
  color: var(--primary);
}

.card-btn {
  margin-top: 32px;
  justify-content: center;
}

/* ============================================================
   ON THE WEB (horizontal card #1)
   ============================================================ */
.social-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.social-link-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--surface2);
  border: 1px solid var(--border);
  color: var(--text);
  text-decoration: none;
  transition: all 0.3s;
}

.social-link-item:hover {
  background: var(--surface);
  border-color: var(--primary);
}

.social-name {
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--text);
  flex: 1;
}

.social-arrow {
  color: var(--muted);
  font-size: 1rem;
}

/* ============================================================
   QUICK FACTS (horizontal card #2)
   ============================================================ */
.facts-row {
  display: flex;
  flex-direction: column;
  gap: 18px;
  flex: 1;
  justify-content: center;
}

.fact-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.fact-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fact-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text);
}

.fact-desc {
  font-size: 0.85rem;
  color: var(--muted);
  line-height: 1.4;
}

/* ============================================================
   CTA
   ============================================================ */
.cta-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 80px 0 0;
  text-align: center;
}

.cta-rule {
  border: none;
  border-top: 1px solid var(--border);
  margin-bottom: 64px;
}

.cta-heading {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1.05;
  margin-bottom: 24px;
  color: var(--text);
}

.cta-dot { color: var(--accent); }

.cta-accent {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.cta-sub {
  font-size: 1.1rem;
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 36px;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 1200px) {
  .contact-page { padding: 60px 40px 80px; }
}

@media (max-width: 800px) {
  .contact-page { padding: 40px 32px 60px; }

  .boxes-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .card--vertical {
    grid-row: auto;
  }

  .social-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 500px) {
  .contact-page { padding: 24px 20px 48px; }

  .social-grid {
    grid-template-columns: 1fr;
  }

  .card {
    padding: 28px 24px;
  }
}
</style>
