<script setup>
defineProps({
  links: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <div v-if="links.length" class="flex flex-wrap gap-3">
    <a
      v-for="link in links"
      :key="link.label"
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-primary text-sm px-5 py-2.5"
    >
      Buy on {{ link.label }}
    </a>
  </div>
  <div v-else class="inline-block bg-zinc-800 border border-zinc-700 text-zinc-500 text-sm px-5 py-2.5 rounded cursor-default">
    Coming Soon
  </div>
</template>
