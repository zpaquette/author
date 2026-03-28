<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  book: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="card group hover:border-zinc-700 transition-colors duration-200 flex flex-col">
    <!-- Cover image -->
    <RouterLink :to="`/books/${book.slug}`" class="block aspect-[2/3] bg-zinc-800 overflow-hidden">
      <img
        v-if="book.cover"
        :src="book.cover"
        :alt="book.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
    </RouterLink>

    <!-- Info -->
    <div class="p-5 flex flex-col flex-1">
      <div class="flex items-center gap-2 mb-2">
        <span
          v-if="book.status === 'coming-soon'"
          class="text-xs px-2 py-0.5 bg-amber-600/20 text-amber-400 border border-amber-600/30 rounded"
        >
          Coming Soon
        </span>
        <span class="text-zinc-600 text-xs">{{ book.published }}</span>
      </div>

      <h3 class="font-serif text-zinc-100 text-lg font-semibold leading-snug mb-1 group-hover:text-amber-400 transition-colors">
        {{ book.title }}
      </h3>
      <p v-if="book.subtitle" class="text-zinc-500 text-sm mb-3">{{ book.subtitle }}</p>

      <div class="flex flex-wrap gap-1.5 mb-4">
        <span
          v-for="g in book.genre"
          :key="g"
          class="text-xs px-2.5 py-0.5 border border-zinc-700 text-zinc-500 rounded-full"
        >
          {{ g }}
        </span>
      </div>

      <p class="text-zinc-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
        {{ book.synopsis.split('\n\n')[0] }}
      </p>

      <RouterLink
        :to="`/books/${book.slug}`"
        class="text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors flex items-center gap-1 mt-auto"
      >
        View book
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </RouterLink>
    </div>
  </article>
</template>
