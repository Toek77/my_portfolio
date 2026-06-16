<template>
  <div class="stats-grid">
    <div
      v-for="(stat, i) in stats"
      :key="stat.label"
      class="glass stat-card"
      :style="{ animation: floatAnims[i] }"
    >
      <span class="stat-card__number">
        {{ stat.value }}<span v-if="stat.plus !== false" class="stat-card__plus">+</span>
      </span>
      <span class="stat-card__label" v-html="stat.label" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  stats: { value: number; label: string }[]
}>()

const floatAnims = [
  'float-stat-a 6s ease-in-out 0s infinite',
  'float-stat-b 7s ease-in-out 0.8s infinite',
  'float-stat-c 5.8s ease-in-out 1.6s infinite',
  'float-stat-a 6s ease-in-out 0.4s infinite',
]
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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
  font-weight: 700;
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

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
    max-width: 300px;
    margin: 0 auto;
  }
  .stat-card {
    padding: 24px 28px;
  }
  .stat-card__number {
    font-size: 44px;
  }
}
</style>
