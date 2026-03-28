<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const navLinks = [
  { name: 'Books', to: '/books' },
  { name: 'Blog', to: '/blog' },
  { name: 'About', to: '/about' },
]
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800/60 shadow-lg shadow-black/40'
        : 'bg-transparent',
    ]"
  >
    <nav class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
      <!-- Logo / Author Name -->
      <RouterLink
        to="/"
        class="font-serif text-xl text-amber-400 hover:text-amber-300 transition-colors tracking-wide"
        @click="mobileOpen = false"
      >
        Zachary Paquette
      </RouterLink>

      <!-- Desktop links -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            :class="[
              'nav-link',
              route.path.startsWith(link.to) ? 'nav-link-active' : '',
            ]"
          >
            {{ link.name }}
          </RouterLink>
        </li>
      </ul>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden text-zinc-400 hover:text-zinc-100 transition-colors p-1"
        :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
        @click="mobileOpen = !mobileOpen"
      >
        <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="md:hidden bg-zinc-900/98 backdrop-blur-sm border-b border-zinc-800"
      >
        <ul class="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink
              :to="link.to"
              :class="[
                'nav-link block py-1 text-base',
                route.path.startsWith(link.to) ? 'nav-link-active' : '',
              ]"
              @click="mobileOpen = false"
            >
              {{ link.name }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
