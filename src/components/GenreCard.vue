<template>
  <button 
    :class="[
      'group relative overflow-hidden rounded-2xl cursor-pointer w-[170px] h-[170px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-105 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
      colorClass
    ]"
    @click="$emit('select', genre)"
  >
    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/30 group-hover:from-black/20 group-hover:to-black/40 transition-all duration-300"></div>
    
    <!-- Content -->
    <div class="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
      <!-- Icon -->
      <div class="w-14 h-14 mb-3 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
        <component :is="genreIcon" class="w-full h-full" />
      </div>
      
      <!-- Genre Name -->
      <h3 class="font-bold text-lg leading-[27px] drop-shadow-lg text-center">{{ genre.name }}</h3>
    </div>
  </button>
</template>

<script setup>
import { computed, h } from 'vue'

const props = defineProps({
  genre: {
    type: Object,
    required: true
  }
})

defineEmits(['select'])

const colors = {
  Jazz: 'bg-gradient-to-br from-[#8b5a3c] to-[#6b4423]',
  Rock: 'bg-gradient-to-br from-[#6b4423] to-[#4a2f1a]',
  Electronic: 'bg-gradient-to-br from-[#9b7653] to-[#8b5a3c]',
  'Hip Hop': 'bg-gradient-to-br from-[#7a4a2f] to-[#5a3a1f]',
  Classical: 'bg-gradient-to-br from-[#5a3a1f] to-[#3a2a15]',
  Indie: 'bg-gradient-to-br from-[#a0826d] to-[#8b5a3c]',
  Pop: 'bg-gradient-to-br from-[#c98b6e] to-[#a0826d]',
  'R&B': 'bg-gradient-to-br from-[#8b6b5c] to-[#6b4423]',
  Country: 'bg-gradient-to-br from-[#b08968] to-[#8b5a3c]',
  Metal: 'bg-gradient-to-br from-[#4a4a4a] to-[#2a2a2a]',
  'Lo-fi': 'bg-gradient-to-br from-[#9c8b7a] to-[#7a6a5a]',
  EDM: 'bg-gradient-to-br from-[#7a5a8c] to-[#5a3a6c]',
  Folk: 'bg-gradient-to-br from-[#8b7355] to-[#6b5335]',
  Soul: 'bg-gradient-to-br from-[#a06050] to-[#804030]'
}

const colorClass = computed(() => colors[props.genre.name] || 'bg-gradient-to-br from-[#8b5a3c] to-[#6b4423]')

// Jazz - Piano keys icon
const JazzIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Piano body
      h('rect', { x: 6, y: 10, width: 36, height: 28, rx: 3, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }),
      // White keys
      h('rect', { x: 8, y: 12, width: 6, height: 24 }),
      h('rect', { x: 15, y: 12, width: 6, height: 24 }),
      h('rect', { x: 22, y: 12, width: 6, height: 24 }),
      h('rect', { x: 29, y: 12, width: 6, height: 24 }),
      h('rect', { x: 36, y: 12, width: 6, height: 24 }),
      // Black keys
      h('rect', { x: 12, y: 12, width: 4, height: 14, fill: '#000', opacity: 0.6 }),
      h('rect', { x: 19, y: 12, width: 4, height: 14, fill: '#000', opacity: 0.6 }),
      h('rect', { x: 33, y: 12, width: 4, height: 14, fill: '#000', opacity: 0.6 })
    ])
  }
}

// Rock - Electric guitar icon
const RockIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Guitar body
      h('ellipse', { cx: 30, cy: 32, rx: 12, ry: 10 }),
      // Sound hole
      h('circle', { cx: 30, cy: 32, r: 4, fill: '#000', opacity: 0.4 }),
      // Neck
      h('rect', { x: 8, y: 18, width: 20, height: 5, rx: 1 }),
      // Headstock
      h('rect', { x: 4, y: 16, width: 6, height: 9, rx: 2 }),
      // Tuning pegs
      h('circle', { cx: 3, cy: 17, r: 2 }),
      h('circle', { cx: 3, cy: 24, r: 2 })
    ])
  }
}

// Electronic - Sound wave / equalizer icon
const ElectronicIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Sound waves / bars
      h('rect', { x: 6, y: 20, width: 4, height: 8, rx: 2 }),
      h('rect', { x: 12, y: 14, width: 4, height: 20, rx: 2 }),
      h('rect', { x: 18, y: 8, width: 4, height: 32, rx: 2 }),
      h('rect', { x: 24, y: 12, width: 4, height: 24, rx: 2 }),
      h('rect', { x: 30, y: 16, width: 4, height: 16, rx: 2 }),
      h('rect', { x: 36, y: 10, width: 4, height: 28, rx: 2 }),
      h('rect', { x: 42, y: 18, width: 4, height: 12, rx: 2 })
    ])
  }
}

// Hip Hop - Microphone icon
const HipHopIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Mic head
      h('ellipse', { cx: 24, cy: 14, rx: 8, ry: 10 }),
      // Mesh pattern
      h('ellipse', { cx: 24, cy: 14, rx: 6, ry: 7, fill: 'none', stroke: '#000', 'stroke-width': 0.5, opacity: 0.3 }),
      // Handle
      h('rect', { x: 21, y: 24, width: 6, height: 16, rx: 2 }),
      // Base
      h('ellipse', { cx: 24, cy: 42, rx: 10, ry: 3 })
    ])
  }
}

// Classical - Violin / treble clef icon
const ClassicalIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Violin body
      h('ellipse', { cx: 24, cy: 32, rx: 10, ry: 8 }),
      h('ellipse', { cx: 24, cy: 20, rx: 8, ry: 6 }),
      // Waist
      h('path', { d: 'M16 26 Q24 24 32 26', fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }),
      // Neck
      h('rect', { x: 22, y: 8, width: 4, height: 10, rx: 1 }),
      // Scroll
      h('circle', { cx: 24, cy: 6, r: 3 }),
      // F-holes
      h('path', { d: 'M20 28 Q18 32 20 36', fill: 'none', stroke: '#000', 'stroke-width': 1.5, opacity: 0.4 }),
      h('path', { d: 'M28 28 Q30 32 28 36', fill: 'none', stroke: '#000', 'stroke-width': 1.5, opacity: 0.4 })
    ])
  }
}

// Indie - Acoustic guitar / vinyl icon
const IndieIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Vinyl record
      h('circle', { cx: 24, cy: 24, r: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }),
      h('circle', { cx: 24, cy: 24, r: 14 }),
      h('circle', { cx: 24, cy: 24, r: 10, fill: 'none', stroke: '#000', 'stroke-width': 0.5, opacity: 0.3 }),
      h('circle', { cx: 24, cy: 24, r: 6, fill: 'none', stroke: '#000', 'stroke-width': 0.5, opacity: 0.3 }),
      // Center label
      h('circle', { cx: 24, cy: 24, r: 4, fill: '#fff', opacity: 0.8 }),
      h('circle', { cx: 24, cy: 24, r: 1.5, fill: '#000', opacity: 0.6 })
    ])
  }
}

// Pop - Star icon
const PopIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      h('path', { d: 'M24 4l5.5 11.2L42 17l-9 8.8 2.1 12.2L24 32l-11.1 6 2.1-12.2-9-8.8 12.5-1.8L24 4z' })
    ])
  }
}

// R&B - Heart with music note
const RnBIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      h('path', { d: 'M24 42s-16-10.5-16-22c0-6.6 5.4-12 12-12 3.5 0 6.6 1.5 8.8 3.8L24 7l-4.8 4.8C21.4 9.5 24.5 8 28 8c6.6 0 12 5.4 12 12 0 11.5-16 22-16 22z' }),
      // Music note
      h('circle', { cx: 22, cy: 28, r: 3, fill: '#000', opacity: 0.3 }),
      h('rect', { x: 24, y: 18, width: 2, height: 10, fill: '#000', opacity: 0.3 }),
      h('path', { d: 'M26 18c0 0 4-1 4 2', fill: 'none', stroke: '#000', 'stroke-width': 2, opacity: 0.3 })
    ])
  }
}

// Country - Cowboy hat / acoustic guitar
const CountryIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Hat crown
      h('ellipse', { cx: 24, cy: 18, rx: 8, ry: 10 }),
      // Hat brim
      h('ellipse', { cx: 24, cy: 28, rx: 18, ry: 6 }),
      // Band
      h('rect', { x: 16, y: 24, width: 16, height: 3, fill: '#000', opacity: 0.2 })
    ])
  }
}

// Metal - Lightning bolt / skull
const MetalIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      h('path', { d: 'M28 4L14 26h10l-4 18 16-24H26l6-16h-4z' })
    ])
  }
}

// Lo-fi - Headphones with tape
const LofiIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Headband
      h('path', { d: 'M10 24c0-7.7 6.3-14 14-14s14 6.3 14 14', fill: 'none', stroke: 'currentColor', 'stroke-width': 4, 'stroke-linecap': 'round' }),
      // Left ear cup
      h('rect', { x: 6, y: 22, width: 8, height: 14, rx: 3 }),
      // Right ear cup
      h('rect', { x: 34, y: 22, width: 8, height: 14, rx: 3 }),
      // Cushions
      h('rect', { x: 4, y: 24, width: 4, height: 10, rx: 2, fill: '#000', opacity: 0.2 }),
      h('rect', { x: 40, y: 24, width: 4, height: 10, rx: 2, fill: '#000', opacity: 0.2 })
    ])
  }
}

// EDM - DJ deck / speaker
const EDMIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Outer circle
      h('circle', { cx: 24, cy: 24, r: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }),
      // Speaker cone
      h('circle', { cx: 24, cy: 24, r: 12 }),
      h('circle', { cx: 24, cy: 24, r: 8, fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: 0.3 }),
      h('circle', { cx: 24, cy: 24, r: 4, fill: '#000', opacity: 0.4 }),
      // Sound waves
      h('path', { d: 'M40 24c0 8.8-7.2 16-16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, opacity: 0.5 }),
      h('path', { d: 'M44 24c0 11-9 20-20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, opacity: 0.3 })
    ])
  }
}

// Folk - Acoustic guitar
const FolkIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Guitar body
      h('ellipse', { cx: 28, cy: 34, rx: 12, ry: 10 }),
      // Sound hole
      h('circle', { cx: 28, cy: 34, r: 4, fill: '#000', opacity: 0.3 }),
      // Neck
      h('rect', { x: 6, y: 14, width: 24, height: 5, rx: 1 }),
      // Headstock
      h('rect', { x: 2, y: 12, width: 6, height: 9, rx: 2 }),
      // Strings hint
      h('line', { x1: 8, y1: 16, x2: 28, y2: 30, stroke: '#000', 'stroke-width': 0.5, opacity: 0.3 })
    ])
  }
}

// Soul - Heart / vintage mic
const SoulIcon = {
  render() {
    return h('svg', { viewBox: '0 0 48 48', fill: 'currentColor' }, [
      // Vintage mic head
      h('circle', { cx: 24, cy: 16, r: 10 }),
      // Mic grille pattern
      h('circle', { cx: 24, cy: 16, r: 7, fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: 0.2 }),
      h('circle', { cx: 24, cy: 16, r: 4, fill: 'none', stroke: '#000', 'stroke-width': 1, opacity: 0.2 }),
      // Stand
      h('rect', { x: 22, y: 26, width: 4, height: 14, rx: 1 }),
      // Base
      h('ellipse', { cx: 24, cy: 42, rx: 8, ry: 3 })
    ])
  }
}

const icons = {
  Jazz: JazzIcon,
  Rock: RockIcon,
  Electronic: ElectronicIcon,
  'Hip Hop': HipHopIcon,
  Classical: ClassicalIcon,
  Indie: IndieIcon,
  Pop: PopIcon,
  'R&B': RnBIcon,
  Country: CountryIcon,
  Metal: MetalIcon,
  'Lo-fi': LofiIcon,
  EDM: EDMIcon,
  Folk: FolkIcon,
  Soul: SoulIcon
}

const genreIcon = computed(() => icons[props.genre.name] || JazzIcon)
</script>
