<script setup>
import { ref } from 'vue'

const props = defineProps({
  bookSlug: {
    type: String,
    required: true,
  },
  bookTitle: {
    type: String,
    required: true,
  },
})

const name = ref('')
const email = ref('')
const status = ref('idle')
const errorMessage = ref('')

async function handleSubmit() {
  if (!import.meta.env.VITE_BREVO_API_KEY || !import.meta.env.VITE_BREVO_LIST_ID) {
    status.value = 'error'
    errorMessage.value = 'Signup is not configured yet. Please try again later.'
    return
  }

  status.value = 'loading'
  errorMessage.value = ''

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': import.meta.env.VITE_BREVO_API_KEY,
      },
      body: JSON.stringify({
        email: email.value,
        attributes: {
          FIRSTNAME: name.value,
          BOOK_SLUG: props.bookSlug,
        },
        listIds: [Number(import.meta.env.VITE_BREVO_LIST_ID)],
        updateEnabled: true,
      }),
    })

    if (res.status === 201 || res.status === 204) {
      status.value = 'success'
    } else {
      let message = 'Something went wrong. Please try again.'
      try {
        const data = await res.json()
        if (data.message) message = data.message
      } catch {}
      status.value = 'error'
      errorMessage.value = message
    }
  } catch {
    status.value = 'error'
    errorMessage.value = 'Something went wrong. Please try again.'
  }
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 mt-16 pt-12 border-t border-zinc-800">
    <div
      v-if="status !== 'success'"
      class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
    >
      <div>
        <p class="text-zinc-400 text-sm">Interested?</p>
        <p class="font-serif text-zinc-100 text-xl mt-1">Be the first to know when it releases.</p>
      </div>
      <form
        @submit.prevent="handleSubmit"
        class="flex flex-col gap-2 w-full sm:w-auto sm:min-w-[280px]"
      >
        <input
          v-model="name"
          type="text"
          placeholder="Your name"
          required
          class="bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded px-3 py-2.5 text-sm focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
        />
        <input
          v-model="email"
          type="email"
          placeholder="Your email"
          required
          class="bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded px-3 py-2.5 text-sm focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
        />
        <button
          type="submit"
          :disabled="status === 'loading'"
          class="btn-primary text-sm px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ status === 'loading' ? 'Submitting...' : 'Notify Me' }}
        </button>
        <p v-if="status === 'error'" class="text-rose-400 text-xs mt-1">{{ errorMessage }}</p>
      </form>
    </div>

    <div v-else class="flex items-start gap-3">
      <div class="w-8 h-0.5 bg-amber-500 mt-3 shrink-0"></div>
      <p class="font-serif text-amber-400/90 text-lg leading-snug">
        You're on the list! We'll notify you when <em>{{ bookTitle }}</em> releases.
      </p>
    </div>
  </div>
</template>
