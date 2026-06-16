<template>
  <div class="project-card" :class="{ 'project-card--reverse': reverse }">
    <!-- Visual side -->
    <div class="project-visual fade-up" :style="{ animation: floatAnim }">
      <div class="visual-glass glass">
        <ProjectMockup :type="project.mockup" />
        <div class="visual-shadow" />
      </div>
    </div>

    <!-- Text side -->
    <div class="project-info fade-up">
      <span class="project-num mono">0{{ index + 1 }}</span>
      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-desc">{{ project.desc }}</p>

      <div class="project-tags">
        <span v-for="(t, ti) in project.tags" :key="t" class="pill" :class="project.tagColors[ti] || 'muted'">
          {{ t }}
        </span>
      </div>

      <div class="project-links">
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="source-link mono">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
          </svg>
          Source
        </a>
        <a v-if="project.live" :href="project.live" target="_blank" rel="noopener" class="source-link mono">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
          Live
        </a>
        <a v-if="project.figma" :href="project.figma" target="_blank" rel="noopener" class="source-link mono">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zm0-20H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4V4zm0 8H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4v-8zm4-8v8h4c2.208 0 4-1.792 4-4s-1.792-4-4-4h-4zm4 8c2.208 0 4 1.792 4 4s-1.792 4-4 4-4-1.792-4-4 1.792-4 4-4z"/>
          </svg>
          Figma
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ProjectMockup from './ProjectMockup.vue'

const props = defineProps<{
  project: any
  index: number
  reverse: boolean
}>()

const floatKeys = ['float-1', 'float-2', 'float-3', 'float-4', 'float-5', 'float-6', 'float-7', 'float-8']
const floatAnim = `${floatKeys[props.index % floatKeys.length]} ${5.5 + (props.index % 4) * 0.7}s ease-in-out infinite`
</script>

<style scoped>
.project-card {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 56px;
  align-items: center;
  margin-bottom: 80px;
}
.project-card--reverse { grid-template-columns: 1.5fr 1fr; }
.project-card--reverse .project-visual { order: 2; }
.project-card--reverse .project-info { order: 1; text-align: right; align-items: flex-end; }

.project-visual { position: relative; }

.visual-glass {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--surface2);
  box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  transition: transform 0.5s cubic-bezier(0.2, 1, 0.3, 1), box-shadow 0.5s ease;
}
.visual-glass:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 60px rgba(0,0,0,0.25), 0 0 30px var(--glow);
}

.visual-shadow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at 50% 100%, var(--primary) 0%, transparent 70%);
  opacity: 0.08;
}

.project-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.project-num { font-size: 13px; color: var(--accent); opacity: 0.5; letter-spacing: 2px; }
.project-title { font-size: clamp(28px, 3vw, 38px); font-weight: 800; color: var(--text); line-height: 1.12; }
.project-desc { font-size: 1rem; color: var(--muted); line-height: 1.7; }
.project-tags { display: flex; flex-wrap: wrap; gap: 8px; }

.project-card--reverse .project-tags { justify-content: flex-end; }
.project-card--reverse .project-desc { margin-left: auto; }

.project-links {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}
.project-card--reverse .project-links { justify-content: flex-end; }

.source-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--muted);
  text-decoration: none;
  letter-spacing: 0.5px;
  transition: color 0.25s;
}
.source-link:hover { color: var(--primary); }

@media (max-width: 768px) {
  .project-card, .project-card--reverse { grid-template-columns: 1fr; gap: 28px; }
  .project-card--reverse .project-visual { order: 0; }
  .project-card--reverse .project-info { order: 1; text-align: left; align-items: flex-start; }
  .project-card--reverse .project-tags { justify-content: flex-start; }
  .project-card--reverse .project-desc { margin-left: 0; max-width: none; }
  .project-card--reverse .project-links { justify-content: flex-start; }
}
</style>
