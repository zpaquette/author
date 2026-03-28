<script setup>
import { ref, onMounted } from 'vue'
import { getAllPosts } from '@/composables/useBlogPosts.js'
import PostCard from '@/components/blog/PostCard.vue'
import { useSeo } from '@/composables/useSeo.js'

useSeo({ title: 'Blog', description: 'Writing process, craft notes, and dispatches from the work.' })

const posts = ref([])
const loading = ref(true)

onMounted(async () => {
  posts.value = await getAllPosts()
  loading.value = false
})
</script>

<template>
  <div class="pt-24 pb-24">
    <!-- Page header -->
    <div class="max-w-6xl mx-auto px-6 py-16 text-center">
      <p class="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">Words & Craft</p>
      <h1 class="section-heading text-4xl md:text-5xl mb-4">Blog</h1>
      <div class="accent-line mx-auto mt-4 mb-6"></div>
      <p class="text-zinc-400 max-w-md mx-auto leading-relaxed">
        Writing process, worldbuilding, craft notes, and dispatches from the work.
      </p>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="max-w-6xl mx-auto px-6 py-12 text-center">
      <p class="text-zinc-600 text-sm animate-pulse">Loading posts…</p>
    </div>

    <!-- Posts grid -->
    <div v-else-if="posts.length" class="max-w-6xl mx-auto px-6">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PostCard v-for="post in posts" :key="post.slug" :post="post" />
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="max-w-6xl mx-auto px-6 py-12 text-center">
      <p class="text-zinc-600">No posts yet. Check back soon.</p>
    </div>
  </div>
</template>
