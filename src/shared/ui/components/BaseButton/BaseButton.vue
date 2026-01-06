<script setup lang="ts">
import { twMerge } from 'tailwind-merge'
import { computed, onBeforeUnmount, onMounted, ref, useAttrs } from 'vue'
import type { IRipple } from './types'
import Loader from '../../assets/Loader.vue'
import { v4 as uuidv4 } from 'uuid' // Для SSR-safe ID

const props = withDefaults(
  defineProps<{
    type?: 'button' | 'reset' | 'submit'
    className?: string
    variant?: 'filled' | 'outline' | 'ghost'
    color?: 'primary' | 'secondary' | 'dark' | 'accent' | 'error'
    ripplesColor?: string
    loading?: boolean
    disabled?: boolean
    loadingText?: string // Текст для скринридеров в состоянии загрузки
    ariaLabel?: string // Явный aria-label для случаев с иконками
    contentClassName?: string
  }>(),
  {
    type: 'button',
    color: 'primary',
    variant: 'filled',
    loadingText: 'Загрузка...',
  }
)

const emit = defineEmits<{
  click: [e: MouseEvent | KeyboardEvent]
}>()

const baseClasses =
  'relative transition-all duration-300 font-semibold px-4 py-2.5 focus:outline-none focus:ring-1 rounded border relative overflow-hidden disabled:opacity-50'

const variants = {
  filled: 'text-white hover:shadow',
  outline: 'bg-transparent',
  ghost: 'bg-transparent border-transparent',
}

const variantsColored = {
  filled: {
    primary:
      'bg-primary border-primary hover:bg-primary-dark hover:border-primary-dark focus:ring-primary-dark',
    secondary: 'bg-bg-primary text-txt-primary border-borders focus:ring-txt-secondary shadow-xs',
    dark: 'bg-dark border-dark hover:bg-dark-dark hover:border-dark-dark focus:ring-dark-dark',
    accent:
      'bg-accent border-accent hover:bg-accent-dark hover:border-accent-dark focus:ring-accent-dark',
    error:
      'bg-error border-error hover:bg-error-dark hover:border-error-dark focus:ring-error-dark',
  },
  outline: {
    primary:
      'border-primary text-primary hover:bg-primary/20 focus:ring-primary focus:bg-primary/50',
    secondary: '',
    dark: 'border-dark text-dark hover:bg-dark/20 focus:ring-dark focus:bg-dark/50',
    accent: 'border-accent text-accent hover:bg-accent/20 focus:ring-accent focus:bg-accent/50',
    error: 'border-error text-error hover:bg-error/20 focus:ring-error focus:bg-error/50',
  },
  ghost: {
    primary: 'text-primary hover:bg-primary/20 focus:bg-primary/50 focus:ring-primary',
    secondary:
      'hover:bg-txt-secondary/15 focus:ring-txt-secondary focus:bg-txt-secondary/20 text-txt-secondary',
    dark: 'text-dark hover:bg-dark/20 focus:bg-dark/50 focus:ring-dark',
    accent: 'text-accent hover:bg-accent/20 focus:bg-accent/50 focus:ring-accent',
    error: 'text-error hover:bg-error/20 focus:bg-error/50 focus:ring-error',
  },
}

// Генерация уникального ID для ARIA (SSR-safe)
const buttonId = ref<string>()
const attrs = useAttrs()

onMounted(() => {
  buttonId.value = `button-${uuidv4()}`
})

const buttonClassName = computed(() =>
  twMerge(
    baseClasses,
    variants[props.variant],
    variantsColored[props.variant][props.color],
    props.className
  )
)

// Ripple-эффект с поддержкой prefers-reduced-motion
const rippleColors = {
  filled: 'rgba(255, 255, 255, 0.5)',
  rest: {
    primary: 'rgba(148, 182, 239, 0.5)',
    secondary: '',
    dark: 'rgba(33, 62, 96, 0.5)',
    accent: 'rgba(230, 140, 58, 0.5)',
    error: 'rgba(220, 38, 38, 0.5)', // Исправлено пустое значение
  },
}

const buttonRef = ref<HTMLButtonElement | null>(null)
const ripples = ref<IRipple[]>([])
const cleanupRipplesTimer = ref<number | null>(null)

// Отключение анимаций при prefers-reduced-motion
const prefersReducedMotion = ref(false)

onMounted(() => {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

function clearRipples() {
  ripples.value = []
  if (cleanupRipplesTimer.value) {
    clearTimeout(cleanupRipplesTimer.value)
    cleanupRipplesTimer.value = null
  }
}

function handleClick(e: MouseEvent | KeyboardEvent) {
  // Полная блокировка при отключенном состоянии
  if (props.disabled || props.loading) {
    e.preventDefault()
    e.stopPropagation()
    return
  }

  // Ripple только для мыши и только если разрешены анимации
  if (e instanceof MouseEvent && !prefersReducedMotion.value && buttonRef.value) {
    const rect = buttonRef.value.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ripples.value = [
      ...ripples.value,
      {
        x,
        y,
        key: Date.now(),
        // size: Math.max(rect.width, rect.height) * 1.5, // Адаптивный размер
      },
    ]

    if (cleanupRipplesTimer.value) clearTimeout(cleanupRipplesTimer.value)
    cleanupRipplesTimer.value = setTimeout(clearRipples, 1000)
  }

  emit('click', e)
}

// Обработка клавиатуры (Enter/Space)
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault() // Предотвращаем прокрутку при Space
    handleClick(e)
  }
}

onBeforeUnmount(() => {
  if (cleanupRipplesTimer.value) clearTimeout(cleanupRipplesTimer.value)
})

// ARIA-атрибуты для доступности
const ariaAttributes = computed(() => {
  const attrs: Record<string, string | boolean | undefined> = {
    'aria-busy': props.loading,
    'aria-disabled': props.disabled || props.loading,
    'data-loading': props.loading ? 'true' : undefined,
  }

  // Динамический aria-label при загрузке
  if (props.loading) {
    attrs['aria-label'] = props.loadingText
  } else if (props.ariaLabel) {
    attrs['aria-label'] = props.ariaLabel
  }

  return attrs
})

const _contentClassName = computed(() =>
  twMerge(
    props.contentClassName,
    `items-center transition-opacity duration-200 ${props.loading ? 'pointer-events-none opacity-0' : 'opacity-100'}`
  )
)
</script>

<template>
  <!-- Семантически правильная кнопка с полным набором ARIA -->
  <button
    :type="props.type"
    ref="buttonRef"
    :id="buttonId"
    :class="buttonClassName"
    :disabled="disabled || loading"
    v-bind="{ ...ariaAttributes, ...attrs }"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <!-- Визуальное содержимое -->
    <span :class="_contentClassName" aria-hidden="true">
      <slot />
    </span>

    <!-- Доступное состояние загрузки -->
    <div
      v-if="loading"
      class="absolute inset-0 flex items-center justify-center"
      aria-live="polite"
    >
      <Loader :aria-label="loadingText" class="size-5 animate-spin text-current" />
      <span class="sr-only">{{ loadingText }}</span>
    </div>

    <!-- Ripple-эффекты с семантическим скрытием -->
    <span
      v-for="ripple in ripples"
      :key="ripple.key"
      class="ripple"
      :style="{
        left: ripple.x + 'px',
        top: ripple.y + 'px',
        background: props.ripplesColor
          ? props.ripplesColor
          : props.variant === 'filled'
            ? rippleColors.filled
            : rippleColors.rest[props.color],
        // animation: prefersReducedMotion ? 'none' : `ripple ${ripple.size / 150}s linear forwards`,
      }"
    />
  </button>
</template>

<style scoped>
.ripple {
  position: absolute;
  width: 5px;
  height: 5px;
  pointer-events: none;
  transform: scale(0);
  border-radius: 50%;
  animation: ripple-animation 600ms linear;
  transform-origin: center;
}
/* Анимация ряби с fallback для reduced motion */
@keyframes ripple-animation {
  to {
    transform: scale(30);
    opacity: 0;
  }
}

/* Скрытие визуального контента для скринридеров */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Фокус-стили для Windows High Contrast Mode */
/* @media (forced-colors: active) {
  button:focus-visible {
    outline-color: Highlight;
    outline-style: solid;
    outline-width: 2px;
    outline-offset: 2px;
  }
} */
</style>
