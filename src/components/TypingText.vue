<template>
  <span class="typing-wrap">
    <span class="typed-text">{{ displayed }}</span>
    <span class="cursor" v-if="showCursor">|</span>
  </span>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  strings: { type: Array, required: true },
  typeSpeed: { type: Number, default: 60 },
  deleteSpeed: { type: Number, default: 35 },
  pauseTime: { type: Number, default: 2000 },
  showCursor: { type: Boolean, default: true },
  loop: { type: Boolean, default: true },
})

const displayed = ref('')
let si = 0,
  ci = 0,
  deleting = false,
  timer = null

function tick() {
  const current = props.strings[si]
  if (!deleting) {
    displayed.value = current.slice(0, ++ci)
    if (ci === current.length) {
      if (!props.loop && si === props.strings.length - 1) return
      deleting = true
      timer = setTimeout(tick, props.pauseTime)
      return
    }
    timer = setTimeout(tick, props.typeSpeed)
  } else {
    displayed.value = current.slice(0, --ci)
    if (ci === 0) {
      deleting = false
      si = (si + 1) % props.strings.length
      timer = setTimeout(tick, 400)
      return
    }
    timer = setTimeout(tick, props.deleteSpeed)
  }
}

onMounted(() => {
  timer = setTimeout(tick, 600)
})
onUnmounted(() => clearTimeout(timer))
watch(
  () => props.strings,
  () => {
    si = 0
    ci = 0
    deleting = false
    displayed.value = ''
  },
)
</script>

<style scoped>
.typing-wrap {
  display: inline;
}
.typed-text {
  font-family: var(--font-head);
}
.cursor {
  display: inline-block;
  color: var(--primary);
  font-weight: 300;
  animation: blink 1s step-end infinite;
  margin-left: 2px;
}
@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>
