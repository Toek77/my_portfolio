import { type Ref } from 'vue'
import type { Theme } from './useTheme'

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinkleOffset: number
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  opacity: number
}

interface NebulaBlob {
  x: number
  y: number
  radius: number
  color: string
  vx: number
  vy: number
}

export function initStarfield(
  canvasRef: Ref<HTMLCanvasElement | null>,
  themeRef: Ref<Theme>,
) {
  const canvas = canvasRef.value
  if (!canvas) return () => {}

  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  let animId = 0
  let stars: Star[] = []
  let shootingStars: ShootingStar[] = []
  let nebulae: NebulaBlob[] = []
  let time = 0

  function resize() {
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }

  function spawnStars() {
    stars = []
    const count = themeRef.value.isLight ? 80 : 200
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        size: 0.3 + Math.random() * 1.5,
        opacity: 0.1 + Math.random() * 0.6,
        twinkleSpeed: 0.5 + Math.random() * 2,
        twinkleOffset: Math.random() * Math.PI * 2,
      })
    }
  }

  function spawnNebulae() {
    nebulae = []
    if (themeRef.value.isLight) return
    const colors = [themeRef.value.primary, themeRef.value.secondary, themeRef.value.accent]
    for (let i = 0; i < 3; i++) {
      nebulae.push({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        radius: 120 + Math.random() * 200,
        color: colors[i]!,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
      })
    }
  }

  function trySpawnShootingStar() {
    if (themeRef.value.name === 'evening') return
    if (Math.random() > 0.004) return
    const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.5
    const speed = 2 + Math.random() * 3
    shootingStars.push({
      x: Math.random() * canvas!.width * 0.8,
      y: Math.random() * canvas!.height * 0.3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 60 + Math.random() * 40,
      opacity: 0.4 + Math.random() * 0.3,
    })
  }

  function draw() {
    if (!canvas || !ctx) return
    const w = canvas.width
    const h = canvas.height
    ctx.clearRect(0, 0, w, h)

    // Nebulae
    for (const n of nebulae) {
      const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius)
      grad.addColorStop(0, n.color + '15')
      grad.addColorStop(1, 'transparent')
      ctx.fillStyle = grad
      ctx.fillRect(n.x - n.radius, n.y - n.radius, n.radius * 2, n.radius * 2)
      n.x += n.vx
      n.y += n.vy
      if (n.x < -n.radius) n.x = w + n.radius
      if (n.x > w + n.radius) n.x = -n.radius
      if (n.y < -n.radius) n.y = h + n.radius
      if (n.y > h + n.radius) n.y = -n.radius
    }

    // Stars
    for (const s of stars) {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.5 + 0.5
      const o = s.opacity * (0.4 + twinkle * 0.6)
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
      ctx.fillStyle = themeRef.value.isLight
        ? `rgba(26,111,212,${o * 0.6})`
        : `rgba(220,228,255,${o})`
      ctx.fill()
    }

    // Shooting stars
    trySpawnShootingStar()
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i]!
      ss.x += ss.vx
      ss.y += ss.vy
      ss.life++
      const fade = 1 - ss.life / ss.maxLife

      ctx.beginPath()
      ctx.moveTo(ss.x, ss.y)
      ctx.lineTo(ss.x - ss.vx * 12, ss.y - ss.vy * 12)
      ctx.strokeStyle = `rgba(255,255,255,${ss.opacity * fade})`
      ctx.lineWidth = 1.5
      ctx.stroke()

      if (ss.life >= ss.maxLife) {
        shootingStars.splice(i, 1)
      }
    }

    time += 0.016
    animId = requestAnimationFrame(draw)
  }

  function onThemeChange() {
    spawnStars()
    spawnNebulae()
  }

  resize()
  spawnStars()
  spawnNebulae()
  draw()

  window.addEventListener('resize', resize)

  return () => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', resize)
  }
}
