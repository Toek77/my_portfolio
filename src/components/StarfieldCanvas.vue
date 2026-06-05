<template>
  <canvas ref="canvasRef" class="starfield-canvas" aria-hidden="true" />
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { initStarfield } from '../composables/useStarfield'
import type { Theme } from '../composables/useTheme'

const props = defineProps<{ theme: Theme }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let cleanup: (() => void) | null = null

onMounted(() => {
  if (props.theme.stars) {
    cleanup = initStarfield(canvasRef as any, { value: props.theme } as any) || null
  }
})

watch(
  () => props.theme.name,
  (_, oldName) => {
    if (cleanup) { cleanup(); cleanup = null }
    if (props.theme.stars) {
      cleanup = initStarfield(canvasRef as any, { value: props.theme } as any) || null
    }
  },
)

onUnmounted(() => {
  if (cleanup) cleanup()
})
</script>

<style scoped>
.starfield-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
</style>
