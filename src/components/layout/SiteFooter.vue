<script setup>
const year = new Date().getFullYear()

const socialLinks = [
  {
    label: 'Goodreads',
    href: 'https://www.goodreads.com',
    icon: 'goodreads',
  },
  {
    label: 'Amazon',
    href: 'https://www.amazon.com',
    icon: 'amazon',
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com',
    icon: 'x',
  },
]
</script>

<template>
  <footer class="border-t border-zinc-800 bg-zinc-950 mt-24">
    <div class="max-w-6xl mx-auto px-6 py-12">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <!-- Brand -->
        <div class="text-center md:text-left">
          <p class="font-serif text-lg text-amber-400">Zachary Paquette</p>
          <p class="text-zinc-500 text-sm mt-1">Fantasy &amp; Grimdark Fiction</p>
        </div>

        <!-- Social links -->
        <div class="flex items-center gap-5">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="text-zinc-500 hover:text-amber-400 transition-colors text-sm"
            :aria-label="link.label"
          >
            <!-- Goodreads icon -->
            <svg v-if="link.icon === 'goodreads'" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.494.099-.008 2.489 0 2.489 0 .208 1.814 1.622 3.08 3.959 3.31 3.603.355 5.786-1.812 5.786-5.26v-1.362h-.086c-1.081 2.230-3.05 3.566-5.782 3.566-4.256 0-7.352-3.348-7.352-8.05 0-4.927 3.104-8.27 7.352-8.27 2.722 0 4.629 1.257 5.755 3.46h.086v-3.207h2.499v13.854c.004 4.841-3.107 7.453-8.258 7.453zm.118-11.937c2.972 0 4.993-2.297 4.993-5.499 0-3.323-2.011-5.387-4.993-5.387-2.953 0-4.994 2.036-4.994 5.387 0 3.221 2.011 5.499 4.994 5.499z"/>
            </svg>
            <!-- Amazon icon -->
            <svg v-else-if="link.icon === 'amazon'" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.588 8.048-1.692l.357-.166c.387-.181.691-.32.993-.459.293-.136.596-.195.88-.06.285.135.36.407.258.76-.069.254-.2.54-.356.782-.175.274-.373.522-.585.75-.82.881-1.86 1.46-3.031 1.817-1.08.331-2.226.498-3.424.498-2.832 0-5.506-.693-7.98-2.042a21.12 21.12 0 0 1-6.36-5.368c-.154-.2-.204-.43-.173-.614zm20.832-6.24c.09-.29.162-.522.162-.7 0-.27-.11-.42-.33-.448-.205-.026-.526.11-.814.414l-1.02 1.08.148.168c.59.658 1.018 1.15 1.2 1.38.288.347.5.473.673.37.173-.104.3-.385.3-.754 0-.124-.09-.36-.319-.51zm.78-2.302c1.04 1.236 1.63 2.668 1.724 4.226.09 1.477-.35 2.817-1.29 3.867-.937 1.048-2.204 1.586-3.757 1.586h-.118c-.68-.02-1.348-.18-1.99-.472a12.267 12.267 0 0 1-1.74-1.003c-.52-.352-.977-.63-1.374-.83-.396-.2-.738-.182-.996.044-.26.225-.436.618-.524 1.173l-.03.188h-2.15l.002-.166c.01-.478.066-.902.165-1.274.1-.37.248-.703.448-.994.2-.29.456-.536.767-.73.31-.196.686-.322 1.126-.376.44-.053.944-.03 1.508.068.563.1 1.19.287 1.876.564.685.277 1.473.666 2.36 1.166.888.5 1.663.75 2.327.75.665 0 1.197-.265 1.602-.797.403-.53.605-1.253.605-2.167 0-.915-.273-1.742-.814-2.49l-.13-.17 1.18-1.304.09.12z"/>
            </svg>
            <!-- X/Twitter icon -->
            <svg v-else-if="link.icon === 'x'" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-zinc-800/60 text-center text-zinc-600 text-xs">
        &copy; {{ year }} Zachary Paquette. All rights reserved.
      </div>
    </div>
  </footer>
</template>
