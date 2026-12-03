<script lang="ts">
  import About from '#lib/components/sections/About.svelte';
  import Accreditation from '#lib/components/sections/Accreditation.svelte';
  import FeaturedContent from '#lib/components/sections/FeaturedContent.svelte';
  import Join from '#lib/components/sections/Join.svelte';
  import { about, accreditation, featuredContent, join } from '#velite';
</script>

<About {...about} />
<Accreditation {...accreditation} />
<FeaturedContent {...featuredContent} />
<Join {...join} />
