<script setup>
import { RouterLink } from 'vue-router'
import { books } from '@/content/books.js'
import { useSeo } from '@/composables/useSeo.js'

useSeo({ title: 'About', description: 'Learn about Zachary — fantasy and grimdark author.' })
</script>

<template>
  <div class="pt-24 pb-24">
    <!-- Page header -->
    <div class="max-w-6xl mx-auto px-6 py-16 text-center">
      <p class="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">The Author</p>
      <h1 class="section-heading text-4xl md:text-5xl mb-4">About</h1>
      <div class="accent-line mx-auto mt-4"></div>
    </div>

    <!-- Bio section -->
    <div class="max-w-4xl mx-auto px-6">
      <div class="grid md:grid-cols-[auto_1fr] gap-12 md:gap-16 items-start">
        <!-- Photo -->
        <div class="mx-auto md:mx-0 shrink-0">
          <div
            class="w-48 h-48 md:w-56 md:h-56 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden flex items-center justify-center shadow-xl shadow-black/40"
          >
            <!-- Replace this src with your actual photo path (place image in /public/images/) -->
            <img
              :src="'/images/author-photo.jpg'"
              alt="Zachary Paquette"
              class="w-full h-full object-cover"
              @error="(e) => (e.target.style.display = 'none')"
            />
            <svg
              class="w-20 h-20 text-zinc-600 absolute"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        </div>

        <!-- Bio text -->
        <div>
          <h2 class="font-serif text-3xl md:text-4xl text-zinc-100 font-semibold mb-2">Zachary Paquette</h2>
          <p class="text-amber-500/70 text-sm tracking-wide mb-6">Fantasy &amp; Grimdark Author</p>
          <div class="accent-line mb-8"></div>

          <div class="space-y-5 text-zinc-400 leading-relaxed text-lg">
            <p>
              Replace this with your actual biography. Talk about your background, how you came to write
              fantasy and grimdark fiction, and what drives your work. This is the place to be authentic and
              specific — readers connect with real stories about why you write.
            </p>
            <p>
              You might talk about the books, authors, or worlds that shaped your sense of what good fantasy
              can do. What makes grimdark meaningful to you? What are you trying to explore with your fiction?
            </p>
            <p>
              A third paragraph might cover where you live, other interests, or what you're working on now.
              Keep it grounded and genuine — spare the marketing language.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Books quick-links -->
    <div class="max-w-4xl mx-auto px-6 mt-20 pt-16 border-t border-zinc-800">
      <h2 class="font-serif text-2xl text-zinc-100 font-semibold mb-2">The Books</h2>
      <div class="accent-line mb-8"></div>

      <div class="grid sm:grid-cols-2 gap-4">
        <RouterLink
          v-for="book in books"
          :key="book.slug"
          :to="`/books/${book.slug}`"
          class="card group hover:border-zinc-700 transition-colors duration-200 p-5 flex items-center gap-5"
        >
          <div
            class="w-14 h-20 bg-zinc-800 border border-zinc-700 rounded overflow-hidden shrink-0"
          >
            <img
              v-if="book.cover"
              :src="book.cover"
              :alt="book.title"
              class="w-full h-full object-cover"
              @error="(e) => (e.target.style.display = 'none')"
            />
          </div>
          <div>
            <span
              v-if="book.status === 'coming-soon'"
              class="text-xs text-amber-400 block mb-1"
            >Coming Soon</span>
            <p class="font-serif text-zinc-100 group-hover:text-amber-400 transition-colors leading-snug">
              {{ book.title }}
            </p>
            <p class="text-zinc-600 text-xs mt-1">{{ book.genre.join(' · ') }}</p>
          </div>
        </RouterLink>
      </div>
    </div>

    <!-- Contact / Connect -->
    <div class="max-w-4xl mx-auto px-6 mt-20 pt-16 border-t border-zinc-800">
      <h2 class="font-serif text-2xl text-zinc-100 font-semibold mb-2">Get in Touch</h2>
      <div class="accent-line mb-8"></div>
      <p class="text-zinc-400 leading-relaxed mb-6">
        For book club inquiries, review copies, or general correspondence — reach me at:
      </p>
      <a
        href="mailto:zacwritesbooks@gmail.com"
        class="text-amber-500 hover:text-amber-400 transition-colors font-medium"
      >
        zacwritesbooks@gmail.com
      </a>
    </div>
  </div>
</template>
