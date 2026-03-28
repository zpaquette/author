<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  post: {
    type: Object,
    required: true,
  },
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
  <article class="card group hover:border-zinc-700 transition-colors duration-200">
    <div class="p-6 flex flex-col h-full">
      <time class="text-zinc-600 text-xs tracking-wide uppercase mb-3 block">
        {{ formatDate(post.date) }}
      </time>
      <h3
        class="font-serif text-zinc-100 text-xl font-semibold leading-snug mb-3 group-hover:text-amber-400 transition-colors"
      >
        {{ post.title }}
      </h3>
      <p class="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
        {{ post.excerpt }}
      </p>

      <div class="flex items-center justify-between">
        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="text-xs px-2.5 py-0.5 border border-zinc-800 text-zinc-600 rounded-full"
          >
            {{ tag }}
          </span>
        </div>
        <RouterLink
          :to="`/blog/${post.slug}`"
          class="text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors flex items-center gap-1 shrink-0 ml-4"
        >
          Read
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </article>
</template>
