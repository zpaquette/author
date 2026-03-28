<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getBookBySlug } from '@/content/books.js'
import BuyLinks from '@/components/books/BuyLinks.vue'
import NotifySignup from '@/components/books/NotifySignup.vue'
import { useSeo } from '@/composables/useSeo.js'

const route = useRoute()
const book = computed(() => getBookBySlug(route.params.slug))

watchEffect(() => {
  if (book.value) {
    useSeo({
      title: book.value.title,
      description: book.value.synopsis.split('\n\n')[0].slice(0, 155),
      image: book.value.cover,
    })
  }
})
</script>

<template>
  <div class="pt-24 pb-24">
    <!-- 404 state -->
    <div v-if="!book" class="max-w-6xl mx-auto px-6 py-24 text-center">
      <p class="font-serif text-3xl text-zinc-400 mb-4">Book not found.</p>
      <RouterLink to="/books" class="text-amber-500 hover:text-amber-400 transition-colors">
        ← Back to Books
      </RouterLink>
    </div>

    <template v-else>
      <!-- Back link -->
      <div class="max-w-6xl mx-auto px-6 pt-8 mb-12">
        <RouterLink
          to="/books"
          class="text-zinc-500 hover:text-zinc-300 transition-colors text-sm flex items-center gap-1"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          All Books
        </RouterLink>
      </div>

      <!-- Hero section: cover + core info -->
      <div class="max-w-6xl mx-auto px-6">
        <div class="grid md:grid-cols-[auto_1fr] gap-12 md:gap-16 items-start">
          <!-- Cover -->
          <div class="mx-auto md:mx-0">
            <div class="relative">
              <div
                class="absolute inset-0 blur-3xl opacity-15 rounded-lg"
                style="background: radial-gradient(ellipse, #f59e0b 0%, transparent 70%)"
              ></div>
              <div
                class="relative w-56 md:w-64 aspect-[2/3] bg-zinc-800 border border-zinc-700 rounded-lg overflow-hidden shadow-2xl shadow-black/60"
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
                  <p class="font-serif text-zinc-300 text-base leading-snug">{{ book.title }}</p>
                  <div class="w-8 h-0.5 bg-amber-500/40 mt-4"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Book info -->
          <div>
            <div class="flex items-center gap-3 mb-3">
              <span
                v-if="book.status === 'coming-soon'"
                class="text-xs px-2 py-0.5 bg-amber-600/20 text-amber-400 border border-amber-600/30 rounded"
              >
                Coming Soon
              </span>
              <span v-else class="text-xs px-2 py-0.5 bg-emerald-900/30 text-emerald-400 border border-emerald-800/40 rounded">
                Available Now
              </span>
              <span class="text-zinc-600 text-xs">{{ book.published }}</span>
            </div>

            <h1 class="font-serif text-3xl md:text-4xl lg:text-5xl text-zinc-100 font-semibold leading-tight mb-2">
              {{ book.title }}
            </h1>
            <p v-if="book.subtitle" class="text-zinc-500 text-xl mb-5 font-light">
              {{ book.subtitle }}
            </p>

            <div class="flex flex-wrap gap-2 mb-8">
              <span
                v-for="g in book.genre"
                :key="g"
                class="text-xs px-3 py-1 border border-zinc-700 text-zinc-400 rounded-full"
              >
                {{ g }}
              </span>
            </div>

            <BuyLinks :links="book.buyLinks" />
          </div>
        </div>
      </div>

      <!-- Synopsis -->
      <div class="max-w-3xl mx-auto px-6 mt-20">
        <h2 class="font-serif text-2xl text-zinc-100 font-semibold mb-6">About the Book</h2>
        <div class="accent-line mb-8"></div>
        <p
          v-for="(para, i) in book.synopsis.split('\n\n').filter(Boolean)"
          :key="i"
          class="text-zinc-400 leading-relaxed mb-5 text-lg"
        >
          {{ para }}
        </p>
      </div>

      <!-- Excerpt -->
      <div v-if="book.excerpt" class="max-w-3xl mx-auto px-6 mt-16">
        <h2 class="font-serif text-2xl text-zinc-100 font-semibold mb-6">Excerpt</h2>
        <div class="accent-line mb-8"></div>
        <blockquote
          class="border-l-2 border-amber-500/50 pl-6 text-zinc-300 leading-relaxed text-lg italic"
        >
          {{ book.excerpt }}
        </blockquote>
      </div>

      <!-- Bottom CTA -->
      <NotifySignup
        v-if="book.status === 'coming-soon'"
        :bookSlug="book.slug"
        :bookTitle="book.title"
      />
      <div v-else class="max-w-3xl mx-auto px-6 mt-16 pt-12 border-t border-zinc-800">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p class="text-zinc-400 text-sm">Ready to read?</p>
            <p class="font-serif text-zinc-100 text-xl mt-1">Get your copy today.</p>
          </div>
          <BuyLinks :links="book.buyLinks" />
        </div>
      </div>
    </template>
  </div>
</template>
