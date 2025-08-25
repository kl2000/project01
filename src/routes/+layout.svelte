<script lang="ts">
  import '../app.css';
</script>

<div class="min-h-screen flex flex-col relative isolate">

  <picture aria-hidden="true" class="pointer-events-none select-none fixed inset-0 z-[-1]">
    <source srcset="/images/bg.avif" type="image/avif" />
    <img
      src="/images/bg.webp"
      alt=""
      class="w-full h-full object-cover"
      loading="lazy"
      decoding="async"
    />
  </picture>

  <main class="flex-1">
    <slot />
  </main>

</div>
