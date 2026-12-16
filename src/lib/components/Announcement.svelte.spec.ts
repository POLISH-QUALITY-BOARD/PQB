import Announcement from '#lib/components/Announcement.svelte';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('Announcement.svelte', () => {
  it('renders', async () => {
    const istqb = 'Rada Krajowa ISTQB w Polsce';
    const ireb = 'Afiliowany członek IREB<';

    await render(Announcement, {
      props: { istqb, ireb }
    });

    await expect.element(page.getByTestId('announcement')).toHaveTextContent(`${istqb} ${ireb}`);
  });
});
