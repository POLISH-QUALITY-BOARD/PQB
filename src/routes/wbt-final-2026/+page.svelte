<script lang="ts">
  import Section from '#lib/components/Section.svelte';
  import { wbtFinal2026Page } from '#velite';
</script>

<svelte:head>
  <title>{wbtFinal2026Page.heading}</title>
</svelte:head>

<Section level={1} class="bg-white">
  {#snippet heading()}{wbtFinal2026Page.heading}{/snippet}

  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <div class="text-gray-700 leading-relaxed mb-8">{@html wbtFinal2026Page.body}</div>

  <div class="aspect-video w-full overflow-hidden rounded-lg">
    <iframe
      class="w-full h-full"
      src="https://streamyard.com/watch/{wbtFinal2026Page.videoId}?embed=true"
      title={wbtFinal2026Page.videoTitle}
      frameborder="0"
      allowfullscreen
      loading="lazy"
    ></iframe>
  </div>
</Section>
