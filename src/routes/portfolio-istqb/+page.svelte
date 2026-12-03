<script lang="ts">
  import Section from '#lib/components/Section.svelte';
  import Dictionary from '#lib/components/sections/Portfolio/Dictionary.svelte';
  import Register from '#lib/components/sections/Portfolio/SCR.svelte';
  import { istqbDictionary, istqbPortfolio, istqbScr } from '#velite';

  const { heading: headingTitle, anchor, body } = istqbPortfolio;
</script>

<Section level={1} class="bg-gray-50">
  {#snippet heading()}{headingTitle}{/snippet}

  <div class="text-gray-600 mb-10 space-y-4">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html body}
  </div>

  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <a
    href={anchor.href}
    target="_blank"
    rel="noopener noreferrer"
    title={anchor.title}
    class="block w-full mb-12"
  >
    <enhanced:img
      src="#lib/assets/istqb-portfolio.svg"
      alt={anchor.image.alt}
      class="w-full h-auto block object-contain max-h-150"
    />
  </a>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->

  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
    <Dictionary {...istqbDictionary} />
    <Register {...istqbScr} />
  </div>
</Section>
