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
        <a v-if="project.live" :href="project.live" target="_blank" rel="noopener" class="btn-primary">Live Demo</a>
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="btn-ghost">Source</a>
        <a v-if="project.figma" :href="project.figma" target="_blank" rel="noopener" class="btn-ghost">Figma</a>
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
  grid-template-columns: 1.4fr 1fr;
  gap: 64px;
  align-items: center;
  margin-bottom: 80px;
}
.project-card--reverse { grid-template-columns: 1fr 1.4fr; }
.project-card--reverse .project-visual { order: 2; }
.project-card--reverse .project-info { order: 1; text-align: right; align-items: flex-end; }

.project-visual { position: relative; }

.visual-glass {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 16 / 10;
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
.project-card--reverse .project-desc { margin-left: auto; max-width: 420px; }

.project-links { display: flex; gap: 14px; margin-top: 4px; }
.project-card--reverse .project-links { justify-content: flex-end; }

@media (max-width: 768px) {
  .project-card, .project-card--reverse { grid-template-columns: 1fr; gap: 28px; }
  .project-card--reverse .project-visual { order: 0; }
  .project-card--reverse .project-info { order: 1; text-align: left; align-items: flex-start; }
  .project-card--reverse .project-tags { justify-content: flex-start; }
  .project-card--reverse .project-desc { margin-left: 0; max-width: none; }
  .project-card--reverse .project-links { justify-content: flex-start; }
}
</style>
