<script setup>
import { books } from '@/content/books.js'
import BookCard from '@/components/books/BookCard.vue'
import { useSeo } from '@/composables/useSeo.js'

useSeo({ title: 'Books', description: 'All published works by Zachary Paquette — fantasy and grimdark fiction.' })
</script>

<template>
  <div class="pt-24 pb-24">
    <!-- Page header -->
    <div class="max-w-6xl mx-auto px-6 py-16 text-center">
      <p class="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">The Works</p>
      <h1 class="section-heading text-4xl md:text-5xl mb-4">Books</h1>
      <div class="accent-line mx-auto mt-4 mb-6"></div>
      <p class="text-zinc-400 max-w-md mx-auto leading-relaxed">
        Dark worlds. Complicated heroes. Stories that don't flinch.
      </p>
    </div>

    <!-- Books grid -->
    <div class="max-w-6xl mx-auto px-6">
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <BookCard v-for="book in books" :key="book.slug" :book="book" />
      </div>
    </div>
  </div>
</template>
