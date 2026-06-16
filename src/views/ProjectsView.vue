<template>
  <div class="projects-page">
    <header class="projects-header fade-up">
      <span class="section-label">// projects</span>
      <h1 class="projects-title">All Projects</h1>
      <p class="projects-sub">
        Projects built with Vue 3, NestJS, and more — from team collaborations to solo builds.
      </p>
    </header>

    <div class="projects-showcase">
      <div
        v-for="(p, i) in projects"
        :key="p.id"
        class="project-row"
        :class="i % 2 === 0 ? 'row--text-right' : 'row--text-left'"
      >
        <!-- Visual -->
        <div
          class="proj-visual glass"
          :class="i % 2 === 0 ? 'visual--left' : 'visual--right'"
          :style="{ animation: projFloatAnims[i] }"
        >
          <div class="proj-shadow" />
          <ProjectMockup :type="p.mockup" />
        </div>

        <!-- Text -->
        <div class="proj-text" :style="{ animation: projFloatAnims[i] }">
          <span class="proj-num mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="proj-line" />
          <span class="proj-type mono">{{ p.type }}</span>
          <span class="proj-date mono">{{ p.date }}</span>
          <h2 class="proj-title">{{ p.title }}</h2>
          <p class="proj-desc">{{ p.desc }}</p>

          <div class="proj-tags">
            <span v-for="(t, ti) in p.tags" :key="t" class="pill" :class="p.tagColors[ti] || 'muted'">
              {{ t }}
            </span>
          </div>

          <div class="proj-links">
            <a v-if="p.github" :href="p.github" target="_blank" rel="noopener" class="proj-link" title="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a v-if="p.live" :href="p.live" target="_blank" rel="noopener" class="proj-link" title="Live Demo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
              </svg>
            </a>
            <a v-if="p.figma" :href="p.figma" target="_blank" rel="noopener" class="proj-link" title="Figma">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zm0-20H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4V4zm0 8H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4v-8zm4-8v8h4c2.208 0 4-1.792 4-4s-1.792-4-4-4h-4zm4 8c2.208 0 4 1.792 4 4s-1.792 4-4 4-4-1.792-4-4 1.792-4 4-4z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ProjectMockup from '../components/ProjectMockup.vue'
import { projects } from '../data/portfolio'
import { useScrollReveal } from '../composables/useScrollReveal'

useScrollReveal()

const projFloatAnims = [
  'float-proj-a 6s ease-in-out 0s infinite',
  'float-proj-b 7.5s ease-in-out 0s infinite',
  'float-proj-c 5.5s ease-in-out 0s infinite',
  'float-proj-d 8s ease-in-out 0s infinite',
  'float-proj-e 6.5s ease-in-out 0s infinite',
]
</script>

<style scoped>
.projects-page {
  max-width: 1300px;
  margin: 0 auto;
  padding: 80px 72px 120px;
}

.projects-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 100px;
}
.projects-title {
  font-size: clamp(2.2rem, 4vw, 3.5rem);
  font-weight: 780;
  letter-spacing: -1.2px;
  margin: 8px 0 16px;
  color: var(--text);
}
.projects-sub { font-size: 1.05rem; color: var(--muted); line-height: 1.6; }

/* Project rows */
.projects-showcase { display: flex; flex-direction: column; }

.project-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  margin-bottom: 100px;
  padding-bottom: 100px;
  border-bottom: 1px solid var(--border);
}
.project-row:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }

.row--text-left .proj-visual { order: 2; }
.row--text-left .proj-text { order: 1; }

/* Visual container */
.proj-visual {
  position: relative;
  height: 380px;
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}
.proj-visual:hover {
  transform: scale(1.03);
  box-shadow: 0 0 60px rgba(79, 158, 255, 0.1);
}
.proj-shadow {
  position: absolute;
  inset: 0;
  background: var(--surface2);
}

/* Text side */
.proj-text { display: flex; flex-direction: column; gap: 16px; }
.proj-num {
  font-size: 13px;
  color: var(--muted);
  letter-spacing: 2px;
}
.proj-line {
  display: block;
  width: 50px;
  height: 2px;
  background: var(--accent);
  opacity: 0.5;
}
.proj-type {
  font-size: 12px;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.proj-date {
  font-size: 11px;
  color: var(--muted);
}
.proj-title { font-size: 1.8rem; font-weight: 800; color: var(--text); letter-spacing: -1px; line-height: 1.2; }
.proj-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.7; }
.proj-tags { display: flex; flex-wrap: wrap; gap: 8px; }

.proj-links {
  display: flex;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}
.proj-link {
  width: 38px; height: 38px;
  border-radius: 10px;
  background: var(--surface2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
  transition: all 0.25s;
  text-decoration: none;
}
.proj-link:hover { background: var(--primary); color: #fff; }

@media (max-width: 1200px) {
  .projects-page { padding: 60px 40px 100px; }
}
@media (max-width: 768px) {
  .projects-page { padding: 40px 32px 60px; }
  .project-row {
    grid-template-columns: 1fr;
    gap: 32px;
    margin-bottom: 60px;
    padding-bottom: 60px;
  }
  .row--text-left .proj-visual { order: -1; }
  .proj-visual { height: 260px; }
}
</style>
