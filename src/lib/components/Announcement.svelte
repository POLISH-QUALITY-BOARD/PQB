<script lang="ts">
  import type { Announcement } from '#velite';

  let { istqb, ireb }: Announcement = $props();
</script>

<div class="bg-primary" data-testid="announcement">
  <div
    class="max-w-270 mx-auto px-6 py-2 text-xs font-medium text-gray-300 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between [&_a]:text-gray-300 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-white [&_strong]:font-medium [&_strong]:text-white"
  >
    <div class="text-center sm:text-left">
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html istqb}
    </div>
    <div class="shrink-0 text-center sm:text-right">
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html ireb}
    </div>
  </div>
</div>
