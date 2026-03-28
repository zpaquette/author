<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getPostBySlug } from '@/composables/useBlogPosts.js'
import { useSeo } from '@/composables/useSeo.js'

const route = useRoute()
const post = ref(null)
const loading = ref(true)
const notFound = ref(false)

async function loadPost(slug) {
  loading.value = true
  notFound.value = false
  const result = await getPostBySlug(slug)
  if (result) {
    post.value = result
    useSeo({ title: result.title, description: result.excerpt })
  } else {
    notFound.value = true
  }
  loading.value = false
}

onMounted(() => loadPost(route.params.slug))
watch(() => route.params.slug, (slug) => slug && loadPost(slug))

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
  <div class="pt-24 pb-24">
    <!-- Loading -->
    <div v-if="loading" class="max-w-6xl mx-auto px-6 py-24 text-center">
      <p class="text-zinc-600 text-sm animate-pulse">Loading…</p>
    </div>

    <!-- 404 -->
    <div v-else-if="notFound" class="max-w-6xl mx-auto px-6 py-24 text-center">
      <p class="font-serif text-3xl text-zinc-400 mb-4">Post not found.</p>
      <RouterLink to="/blog" class="text-amber-500 hover:text-amber-400 transition-colors">
        ← Back to Blog
      </RouterLink>
    </div>

    <template v-else-if="post">
      <!-- Back link -->
      <div class="max-w-3xl mx-auto px-6 pt-8 mb-10">
        <RouterLink
          to="/blog"
          class="text-zinc-500 hover:text-zinc-300 transition-colors text-sm flex items-center gap-1"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          All Posts
        </RouterLink>
      </div>

      <!-- Article header -->
      <header class="max-w-3xl mx-auto px-6 mb-12">
        <time class="text-zinc-600 text-xs tracking-wide uppercase block mb-4">
          {{ formatDate(post.date) }}
        </time>
        <h1 class="font-serif text-3xl md:text-4xl lg:text-5xl text-zinc-100 font-semibold leading-tight mb-5">
          {{ post.title }}
        </h1>
        <div class="accent-line mb-6"></div>
        <p class="text-zinc-400 text-lg leading-relaxed">{{ post.excerpt }}</p>

        <div class="flex flex-wrap gap-2 mt-6">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="text-xs px-2.5 py-0.5 border border-zinc-800 text-zinc-600 rounded-full"
          >
            {{ tag }}
          </span>
        </div>
      </header>

      <!-- Divider -->
      <div class="max-w-3xl mx-auto px-6 mb-12">
        <div class="border-t border-zinc-800"></div>
      </div>

      <!-- Article body -->
      <article
        class="max-w-3xl mx-auto px-6 prose-dark"
        v-html="post.html"
      ></article>

      <!-- Bottom nav -->
      <div class="max-w-3xl mx-auto px-6 mt-16 pt-10 border-t border-zinc-800">
        <RouterLink
          to="/blog"
          class="text-amber-500 hover:text-amber-400 transition-colors text-sm font-medium flex items-center gap-1"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to all posts
        </RouterLink>
      </div>
    </template>
  </div>
</template>
