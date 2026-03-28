<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { books } from '@/content/books.js'
import { getAllPosts } from '@/composables/useBlogPosts.js'
import { useSeo } from '@/composables/useSeo.js'

useSeo()

const posts = ref([])
const sliderBooks = computed(() => books.slice(0, 3))
const currentIndex = ref(0)
let autoSlideTimer = null

function startAutoSlide() {
  if (sliderBooks.value.length <= 1) return
  autoSlideTimer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % sliderBooks.value.length
  }, 6000)
}

function stopAutoSlide() {
  clearInterval(autoSlideTimer)
  autoSlideTimer = null
}

function prev() {
  currentIndex.value = (currentIndex.value - 1 + sliderBooks.value.length) % sliderBooks.value.length
}

function next() {
  currentIndex.value = (currentIndex.value + 1) % sliderBooks.value.length
}

function goTo(index) {
  currentIndex.value = index
}

onMounted(async () => {
  const all = await getAllPosts()
  posts.value = all.slice(0, 3)
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<template>
  <!-- ─── HERO ─────────────────────────────────────────────────────── -->
  <section
    class="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    style="background: radial-gradient(ellipse at 50% 0%, #1c1208 0%, #09090b 65%)"
  >
    <!-- Decorative grain overlay -->
    <div
      class="absolute inset-0 opacity-[0.03]"
      style="background-image: url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E')"
    ></div>

    <!-- Subtle top glow -->
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-amber-500/20"
    ></div>

    <div class="relative z-10 max-w-3xl mx-auto pt-24 pb-16">
      <!-- Genre tag -->
      <p class="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-medium mb-6">
        Fantasy &nbsp;·&nbsp; Dark Fantasy &nbsp;·&nbsp; Grimdark
      </p>

      <!-- Author name -->
      <h1 class="font-serif text-5xl md:text-7xl lg:text-8xl text-zinc-100 font-semibold leading-tight mb-6">
        Zachary Paquette
      </h1>

      <!-- Tagline -->
      <p class="text-zinc-400 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed">
        Stories carved from shadow and iron.
        Worlds where hope is a blade, and every victory leaves a scar.
      </p>

      <!-- CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <RouterLink to="/books" class="btn-primary text-base px-8 py-3.5">
          Explore the Books
        </RouterLink>
        <RouterLink to="/about" class="btn-outline text-base px-8 py-3.5">
          About the Author
        </RouterLink>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
      <span class="text-zinc-600 text-xs tracking-widest uppercase">Scroll</span>
      <svg class="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>

  <!-- ─── BOOK SLIDER ──────────────────────────────────────────────── -->
  <section
    class="max-w-6xl mx-auto px-6 py-24"
    @mouseenter="stopAutoSlide"
    @mouseleave="startAutoSlide"
  >
    <!-- Slides stacked in the same grid cell for fade transition -->
    <div class="grid">
      <div
        v-for="(book, i) in sliderBooks"
        :key="book.slug"
        style="grid-area: 1 / 1"
        class="grid md:grid-cols-2 gap-12 md:gap-16 items-center transition-opacity duration-700"
        :class="i === currentIndex ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'"
      >
        <!-- Book cover -->
        <div class="flex justify-center md:justify-end">
          <div class="relative">
            <div
              class="absolute inset-0 blur-3xl opacity-20 rounded-lg"
              style="background: radial-gradient(ellipse, #f59e0b 0%, transparent 70%)"
            ></div>
            <div
              class="relative w-64 md:w-72 aspect-[2/3] bg-zinc-800 border border-zinc-700 rounded-lg overflow-hidden shadow-2xl shadow-black/60"
            >
              <img
                v-if="book.cover"
                :src="book.cover"
                :alt="book.title"
                class="w-full h-full object-cover"
                @error="(e) => (e.target.style.display = 'none')"
              />
              <div
                v-else
                class="w-full h-full flex flex-col items-center justify-center p-6 text-center"
                style="background: linear-gradient(160deg, #1c1208 0%, #09090b 100%)"
              >
                <div class="w-8 h-0.5 bg-amber-500/40 mb-4"></div>
                <p class="font-serif text-zinc-300 text-lg leading-snug">{{ book.title }}</p>
                <div class="w-8 h-0.5 bg-amber-500/40 mt-4"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Book info -->
        <div>
          <p class="text-amber-500/70 text-xs tracking-[0.25em] uppercase font-medium mb-3">
            {{ book.status === 'coming-soon' ? 'Coming Soon' : 'Available Now' }}
          </p>
          <h2 class="font-serif text-3xl md:text-4xl text-zinc-100 font-semibold mb-2 leading-tight">
            {{ book.title }}
          </h2>
          <p v-if="book.subtitle" class="text-zinc-500 text-lg mb-4 font-light">
            {{ book.subtitle }}
          </p>
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="g in book.genre"
              :key="g"
              class="text-xs px-3 py-1 border border-zinc-700 text-zinc-400 rounded-full"
            >
              {{ g }}
            </span>
          </div>
          <p class="text-zinc-400 leading-relaxed mb-8 whitespace-pre-line">
            {{ book.synopsis.split('\n\n')[0] }}
          </p>
          <RouterLink :to="`/books/${book.slug}`" class="btn-primary">
            Learn More
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Controls: prev · dots · next -->
    <div v-if="sliderBooks.length > 1" class="flex items-center justify-center gap-6 mt-12">
      <!-- Prev arrow -->
      <button
        @click="prev"
        aria-label="Previous book"
        class="w-10 h-10 flex items-center justify-center border border-zinc-700 rounded-full text-zinc-400 hover:border-amber-500/60 hover:text-amber-500 transition-colors duration-200"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <!-- Dot indicators -->
      <div class="flex items-center gap-2">
        <button
          v-for="(_, i) in sliderBooks"
          :key="i"
          @click="goTo(i)"
          :aria-label="`Go to slide ${i + 1}`"
          class="transition-all duration-300 rounded-full"
          :class="i === currentIndex
            ? 'w-6 h-1.5 bg-amber-500'
            : 'w-1.5 h-1.5 bg-zinc-600 hover:bg-zinc-400'"
        ></button>
      </div>

      <!-- Next arrow -->
      <button
        @click="next"
        aria-label="Next book"
        class="w-10 h-10 flex items-center justify-center border border-zinc-700 rounded-full text-zinc-400 hover:border-amber-500/60 hover:text-amber-500 transition-colors duration-200"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </section>

  <!-- ─── DIVIDER ───────────────────────────────────────────────────── -->
  <div class="max-w-6xl mx-auto px-6">
    <div class="border-t border-zinc-800/60"></div>
  </div>

  <!-- ─── LATEST FROM THE BLOG ──────────────────────────────────────── -->
  <section class="max-w-6xl mx-auto px-6 py-24">
    <div class="flex items-end justify-between mb-12">
      <div>
        <h2 class="section-heading">From the Blog</h2>
        <div class="accent-line mt-3"></div>
      </div>
      <RouterLink to="/blog" class="text-amber-500 hover:text-amber-400 transition-colors text-sm font-medium hidden sm:flex items-center gap-1">
        All posts
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </RouterLink>
    </div>

    <div v-if="posts.length" class="grid md:grid-cols-3 gap-6">
      <article
        v-for="post in posts"
        :key="post.slug"
        class="card group hover:border-zinc-700 transition-colors duration-200"
      >
        <div class="p-6 flex flex-col h-full">
          <time class="text-zinc-600 text-xs tracking-wide uppercase mb-3 block">
            {{ formatDate(post.date) }}
          </time>
          <h3 class="font-serif text-zinc-100 text-lg font-semibold leading-snug mb-3 group-hover:text-amber-400 transition-colors">
            {{ post.title }}
          </h3>
          <p class="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
            {{ post.excerpt }}
          </p>
          <RouterLink
            :to="`/blog/${post.slug}`"
            class="text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors flex items-center gap-1"
          >
            Read post
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </RouterLink>
        </div>
      </article>
    </div>

    <RouterLink to="/blog" class="mt-8 flex sm:hidden items-center gap-1 text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors">
      View all posts
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </RouterLink>
  </section>

  <!-- ─── ABOUT TEASER ─────────────────────────────────────────────── -->
  <section class="bg-zinc-900/50 border-y border-zinc-800/60">
    <div class="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10 md:gap-16">
      <!-- Author photo placeholder -->
      <div class="shrink-0">
        <div
          class="w-32 h-32 md:w-40 md:h-40 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden flex items-center justify-center"
        >
          <svg class="w-16 h-16 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      </div>

      <div class="text-center md:text-left max-w-xl">
        <p class="text-amber-500/70 text-xs tracking-[0.25em] uppercase font-medium mb-3">About the Author</p>
        <h2 class="font-serif text-2xl md:text-3xl text-zinc-100 font-semibold mb-4">Zachary Paquette</h2>
        <p class="text-zinc-400 leading-relaxed mb-6">
          Add a short, compelling author bio here. Talk about your background, what draws you to dark and grimdark fantasy, and what readers can expect from your work. Two or three sentences is plenty for this teaser.
        </p>
        <RouterLink to="/about" class="btn-outline text-sm px-5 py-2.5">
          Full Bio
        </RouterLink>
      </div>
    </div>
  </section>
</template>
