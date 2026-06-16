import { ref, computed, onMounted, onUnmounted } from 'vue'

export interface Theme {
  name: string
  label: string
  icon: string
  bg: string
  surface: string
  surface2: string
  primary: string
  secondary: string
  accent: string
  text: string
  muted: string
  border: string
  glow: string
  stars: boolean
  firefly: boolean
  isLight: boolean
  gradient: string
}

export const THEMES: Record<string, Theme> = {
  midnight: {
    name: 'midnight',
    label: 'Midnight',
    icon: '',
    bg: '#08091A',
    surface: '#0F1128',
    surface2: '#161838',
    primary: '#4F9EFF',
    secondary: '#9891BB',
    accent: '#C89BA2',
    text: '#D1B5CE',
    muted: '#7B7A8E',
    border: 'rgba(79,158,255,0.13)',
    glow: 'rgba(79,158,255,0.18)',
    stars: true,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 20% 50%, rgba(79,158,255,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(152,145,187,0.05) 0%, transparent 50%)',
  },
  dawn: {
    name: 'dawn',
    label: 'Dawn',
    icon: '',
    bg: '#14101E',
    surface: '#1E1530',
    surface2: '#281D3E',
    primary: '#C77DFF',
    secondary: '#FF8C42',
    accent: '#FFD166',
    text: '#F0E8FF',
    muted: '#9B8DB0',
    border: 'rgba(199,125,255,0.15)',
    glow: 'rgba(199,125,255,0.2)',
    stars: true,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 50% 100%, rgba(255,140,66,0.1) 0%, transparent 55%), radial-gradient(ellipse at 20% 30%, rgba(199,125,255,0.07) 0%, transparent 50%)',
  },
  morning: {
    name: 'morning',
    label: 'Morning',
    icon: '',
    bg: '#0A1221',
    surface: '#121B2E',
    surface2: '#18243A',
    primary: '#4FACFE',
    secondary: '#70E1FF',
    accent: '#9891BB',
    text: '#E0F2FE',
    muted: '#7A91B0',
    border: 'rgba(79,172,254,0.15)',
    glow: 'rgba(79,172,254,0.2)',
    stars: false,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 70% 0%, rgba(79,172,254,0.08) 0%, transparent 55%)',
  },
  day: {
    name: 'day',
    label: 'Day',
    icon: '',
    bg: '#0A1628',
    surface: '#0F1E35',
    surface2: '#162840',
    primary: '#4FACFE',
    secondary: '#70E1FF',
    accent: '#9891BB',
    text: '#E0F2FE',
    muted: '#7A91B0',
    border: 'rgba(79,172,254,0.15)',
    glow: 'rgba(79,172,254,0.2)',
    stars: false,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 50% 0%, rgba(79,172,254,0.1) 0%, transparent 60%)',
  },
  evening: {
    name: 'evening',
    label: 'Evening',
    icon: '',
    bg: '#15102A',
    surface: '#1E1740',
    surface2: '#282050',
    primary: '#B4A0E8',
    secondary: '#D491B5',
    accent: '#8BC4E8',
    text: '#EAE0F8',
    muted: '#9D8FB8',
    border: 'rgba(180,160,232,0.15)',
    glow: 'rgba(180,160,232,0.2)',
    stars: true,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 30% 20%, rgba(180,160,232,0.1) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(139,196,232,0.06) 0%, transparent 50%)',
  },
  night: {
    name: 'night',
    label: 'Night',
    icon: '',
    bg: '#0D0E1A',
    surface: '#1A1B2E',
    surface2: '#1E1F38',
    primary: '#5BA3FF',
    secondary: '#9891BB',
    accent: '#796D93',
    text: '#D8D5E8',
    muted: '#7B7A8E',
    border: 'rgba(91,163,255,0.13)',
    glow: 'rgba(91,163,255,0.18)',
    stars: true,
    firefly: true,
    isLight: false,
    gradient:
      'radial-gradient(ellipse at 30% 40%, rgba(91,163,255,0.06) 0%, transparent 55%), radial-gradient(ellipse at 75% 70%, rgba(152,145,187,0.05) 0%, transparent 50%)',
  },
}

function getAutoTheme(hour: number): Theme {
  if (hour >= 0 && hour < 5) return THEMES.midnight!
  if (hour >= 5 && hour < 8) return THEMES.dawn!
  if (hour >= 8 && hour < 12) return THEMES.morning!
  if (hour >= 12 && hour < 16) return THEMES.day!
  if (hour >= 16 && hour < 19) return THEMES.evening!
  return THEMES.night!
}

export function useTheme() {
  const manualOverride = ref<string | null>(null)

  const autoTheme = ref<Theme>(getAutoTheme(new Date().getHours()))

  const theme = computed<Theme>(() => {
    if (manualOverride.value && THEMES[manualOverride.value]) {
      return THEMES[manualOverride.value]!
    }
    return autoTheme.value
  })

  let timer: ReturnType<typeof setInterval>

  onMounted(() => {
    timer = setInterval(() => {
      autoTheme.value = getAutoTheme(new Date().getHours())
    }, 60000)
  })

  onUnmounted(() => clearInterval(timer))

  function setTheme(name: string) {
    if (manualOverride.value === name) {
      manualOverride.value = null
    } else {
      manualOverride.value = name
    }
  }

  return { theme, manualOverride, autoTheme, setTheme, THEMES }
}
