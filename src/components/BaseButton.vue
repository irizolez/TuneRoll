<template>
  <component
    :is="tag"
    :to="to"
    :href="href"
    :type="type"
    :class="buttonClasses"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <span v-if="icon" class="flex-shrink-0">
      <slot name="icon" />
    </span>
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  to: {
    type: String,
    default: null
  },
  href: {
    type: String,
    default: null
  },
  type: {
    type: String,
    default: 'button'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  icon: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])

const tag = computed(() => {
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

const baseClasses = 'inline-flex items-center justify-center gap-2 font-normal rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]'

const variantClasses = {
  primary: 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] focus:ring-[#8b5a3c]/50',
  secondary: 'bg-white/70 border border-[#8b5a3c]/30 text-[#101828] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:bg-white focus:ring-[#8b5a3c]/30',
  outline: 'border-2 border-white text-white bg-white/20 hover:bg-white/30 focus:ring-white/50',
  ghost: 'text-[#6b4423] hover:bg-[#6b4423]/10 focus:ring-[#6b4423]/30'
}

const sizeClasses = {
  sm: 'px-4 h-9 text-sm min-h-[36px]',
  md: 'px-6 h-11 text-base min-h-[44px]',
  lg: 'px-8 h-[52px] text-lg min-h-[52px]'
}

const buttonClasses = computed(() => {
  return [
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size]
  ].join(' ')
})
</script>
