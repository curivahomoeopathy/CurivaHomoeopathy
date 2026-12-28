import { expect, test } from '@playwright/test';

const guardedRoutes = [
  '/',
  '/portal/1st-bhms',
  '/portal/3rd-bhms',
  '/portal/4th-bhms',
  '/disease-hub/infectious/typhoid-fever',
  '/anatomy/wrist-joint',
  '/conditions/acidity',
  '/flashcards',
];

async function openRoute(page: import('@playwright/test').Page, route: string) {
  await page.goto(route, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('main')).toBeVisible();
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => undefined);
}

async function brokenImages(page: import('@playwright/test').Page) {
  return page.evaluate(async () => {
    const images = Array.from(document.images);
    images.forEach((img) => {
      img.loading = 'eager';
      img.decoding = 'sync';
    });
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    return images
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src || '(image without source)');
  });
}

async function horizontalOverflow(page: import('@playwright/test').Page) {
  return page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    overflowingElements: Array.from(document.querySelectorAll<HTMLElement>('body *'))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return style.display !== 'none'
          && style.visibility !== 'hidden'
          && rect.width > 0
          && (rect.left < -1 || rect.right > window.innerWidth + 1);
      })
      .slice(0, 12)
      .map((element) => ({
        tag: element.tagName,
        className: typeof element.className === 'string' ? element.className.slice(0, 100) : '',
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
      })),
  }));
}

async function assertControlsFit(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const controls = Array.from(document.querySelectorAll<HTMLElement>(
      'button, input, select, textarea, [role="button"]',
    )).filter((element) => {
      const style = getComputedStyle(element);
      return style.display !== 'none'
        && style.visibility !== 'hidden'
        && element.getClientRects().length > 0;
    });

    return controls.flatMap((element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const clippedVertically = /(hidden|clip)/.test(style.overflowY)
        && element.scrollHeight > element.clientHeight + 2;
      const horizontalTextOverflow = element.scrollWidth > element.clientWidth + 2;

      // A control may sit outside the current viewport position inside an
      // intentionally horizontally scrollable rail (for example, Anatomy
      // section tabs). In that case the scroll container, not every child,
      // must fit the viewport; the child remains reachable by scrolling.
      let horizontalScrollRegion: HTMLElement | null = element.parentElement;
      let hasUsableHorizontalScrollRegion = false;
      while (horizontalScrollRegion && horizontalScrollRegion !== document.body) {
        const regionStyle = getComputedStyle(horizontalScrollRegion);
        if (
          /(auto|scroll)/.test(regionStyle.overflowX)
          && horizontalScrollRegion.scrollWidth > horizontalScrollRegion.clientWidth + 2
        ) {
          const regionRect = horizontalScrollRegion.getBoundingClientRect();
          hasUsableHorizontalScrollRegion =
            regionRect.left >= -1 && regionRect.right <= window.innerWidth + 1;
          break;
        }
        horizontalScrollRegion = horizontalScrollRegion.parentElement;
      }

      const outsideViewport = rect.left < -1
        || rect.right > window.innerWidth + 1
        || rect.width > window.innerWidth + 1;
      if (
        (outsideViewport && !hasUsableHorizontalScrollRegion)
        || clippedVertically
        || horizontalTextOverflow
      ) {
        return [{
          tag: element.tagName,
          label: (element.getAttribute('aria-label') || element.textContent || '').trim().slice(0, 80),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          clientWidth: element.clientWidth,
          scrollWidth: element.scrollWidth,
          clientHeight: element.clientHeight,
          scrollHeight: element.scrollHeight,
          overflowY: style.overflowY,
        }];
      }
      return [];
    });
  });
}

test.describe('layout and reflow guards for key learning routes', () => {
  for (const route of guardedRoutes) {
    test(`${route} loads images and has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await openRoute(page, route);

      const broken = await brokenImages(page);
      expect(broken, `broken image assets on ${route}`).toEqual([]);

      const overflow = await horizontalOverflow(page);
      expect(overflow.document, `document overflows on ${route}: ${JSON.stringify(overflow.overflowingElements)}`)
        .toBeLessThanOrEqual(overflow.viewport + 1);
      expect(overflow.body).toBeLessThanOrEqual(overflow.viewport + 1);
    });

    test(`${route} reflows at 200 percent zoom and 320px without clipped controls`, async ({ page }) => {
      // A 640 CSS-pixel viewport is the effective layout width of a
      // 1280px desktop viewport at 200% browser zoom. CSS zoom is not used:
      // it visually scales the DOM without changing Chromium's layout viewport.
      await page.setViewportSize({ width: 640, height: 900 });
      await openRoute(page, route);
      const zoomOverflow = await horizontalOverflow(page);
      expect(zoomOverflow.document, `200% effective viewport overflow on ${route}`).toBeLessThanOrEqual(zoomOverflow.viewport + 1);
      expect(await assertControlsFit(page), `clipped controls at 200% effective viewport on ${route}`).toEqual([]);

      await page.setViewportSize({ width: 320, height: 900 });
      const mobileOverflow = await horizontalOverflow(page);
      expect(mobileOverflow.document, `320px overflow on ${route}`).toBeLessThanOrEqual(320 + 1);
      expect(mobileOverflow.body).toBeLessThanOrEqual(320 + 1);
      expect(await assertControlsFit(page), `clipped controls at 320px on ${route}`).toEqual([]);
    });

    test(`${route} keeps main printable and hides app chrome`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openRoute(page, route);
      await page.emulateMedia({ media: 'print' });

      const printState = await page.evaluate(() => {
        const main = document.querySelector('main');
        const mainStyle = main ? getComputedStyle(main) : null;
        const hiddenChrome = Array.from(document.querySelectorAll<HTMLElement>(
          '[data-print-hide], .curiva-site-header, .curiva-sticky-panel, #curiva-mobile-navigation, [role="dialog"]',
        )).filter((element) => {
          const style = getComputedStyle(element);
          return style.display !== 'none' && style.visibility !== 'hidden';
        });
        return {
          mainVisible: Boolean(main && mainStyle && mainStyle.display !== 'none' && mainStyle.visibility !== 'hidden'),
          hiddenChrome: hiddenChrome.map((element) => element.className || element.id || element.tagName),
        };
      });

      expect(printState.mainVisible, `main was hidden in print on ${route}`).toBe(true);
      expect(printState.hiddenChrome, `print chrome remained visible on ${route}`).toEqual([]);
      await page.emulateMedia({ media: 'screen' });
    });
  }
});

test('browser Back keeps inactive primary navigation branches collapsed', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openRoute(page, '/');

  const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' });
  await primaryNav.getByRole('button', { name: /Learn/ }).click();
  await expect(page.locator('#curiva-nav-panel-learn')).toBeVisible();

  await page.locator('#curiva-nav-panel-learn a[href="/my-study"]').click();
  await expect(page).toHaveURL(/\/my-study$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  await expect(primaryNav.locator('button[aria-expanded="true"]')).toHaveCount(0);
});

test('flashcard flip exposes one face, keeps the hidden face inert, and scrolls long answers', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openRoute(page, '/flashcards');

  const flip = page.getByTestId('flashcard-flip');
  const front = page.getByTestId('flashcard-front');
  const back = page.getByTestId('flashcard-back');
  await expect(flip).toHaveAttribute('aria-pressed', 'false');
  await expect(front).toHaveAttribute('aria-hidden', 'false');
  await expect(back).toHaveAttribute('aria-hidden', 'true');
  expect(await back.evaluate((element) => element.hasAttribute('inert'))).toBe(true);

  await flip.click();
  await expect(flip).toHaveAttribute('aria-pressed', 'true');
  await expect(front).toHaveAttribute('aria-hidden', 'true');
  await expect(back).toHaveAttribute('aria-hidden', 'false');
  expect(await front.evaluate((element) => element.hasAttribute('inert'))).toBe(true);

  const visibleFaces = await page.locator('[data-testid="flashcard-front"], [data-testid="flashcard-back"]').evaluateAll((faces) =>
    faces.filter((face) => {
      const style = getComputedStyle(face);
      return style.visibility === 'visible' && style.display !== 'none';
    }).length,
  );
  expect(visibleFaces).toBe(1);

  const faceLayout = await back.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      horizontalOverflow: element.scrollWidth > element.clientWidth + 1,
      verticalContentHasScrollContainer: element.scrollHeight <= element.clientHeight + 1
        || style.overflowY === 'auto'
        || style.overflowY === 'scroll',
    };
  });
  expect(faceLayout.horizontalOverflow).toBe(false);
  expect(faceLayout.verticalContentHasScrollContainer).toBe(true);
  await expect(page.locator('[aria-live="polite"]').filter({ hasText: /Card 1 of/ }).first()).toBeAttached();
});


test('disease hash navigation opens only the active accordion and Back restores the prior branch', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openRoute(page, '/disease-hub/infectious/typhoid-fever');

  const toc = page.locator('details').filter({ has: page.getByText('On this page', { exact: false }) }).first();
  await toc.locator('summary').click();
  await toc.getByRole('link', { name: /2\. Definition/ }).click();
  const definition = page.getByRole('button', { name: /Definition/ }).first();
  await expect(definition).toHaveAttribute('aria-expanded', 'true');

  await toc.locator('summary').click();
  await toc.getByRole('link', { name: /4\. Etiology/ }).click();
  const etiology = page.getByRole('button', { name: /Etiology/ }).first();
  await expect(etiology).toHaveAttribute('aria-expanded', 'true');
  await expect(definition).toHaveAttribute('aria-expanded', 'false');

  await page.goBack();
  await expect(page).toHaveURL(/#definition$/);
  await expect(definition).toHaveAttribute('aria-expanded', 'true');
  await expect(etiology).toHaveAttribute('aria-expanded', 'false');

  await page.getByRole('button', { name: /Collapse all sections/ }).click();
  const openAccordions = await page.locator('div.space-y-0 button[aria-expanded="true"]').count();
  expect(openAccordions).toBe(0);
});

test('learning sidebar mobile branch closes after browser Back', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openRoute(page, '/anatomy');

  const toggle = page.getByRole('button', { name: /Learning navigation/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await page.getByRole('link', { name: /Back to Dashboard/ }).click();
  await expect(page).toHaveURL(/\/student-resources$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/anatomy$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
