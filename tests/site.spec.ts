import { expect, test } from '@playwright/test';

for (const [width,height] of [[320,660],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]]) {
  test(`reading and navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width,height});
    const errors: string[] = [];
    page.on('pageerror',e => errors.push(e.message));
    page.on('console',msg => { if (msg.type() === 'error') errors.push(msg.text()) });
    page.on('response',res => { if (res.status() >= 400) errors.push(res.url()) });
    page.on('requestfailed',req => errors.push(req.url()));
    await page.goto('/');
    await expect(page.locator('.panorama img')).toHaveAttribute('fetchpriority','high');
    await expect(page.locator('details img[loading="lazy"]')).toHaveCount(3);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, img => {
        img.loading = 'eager';
        return img.decode();
      }));
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if (width < 400) {
      expect(await page.locator('.panorama img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(756);
    }
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    await page.screenshot({path:`tmp/screens/${width}.png`,fullPage:true});
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip')).toBeFocused();
    const button = page.locator('header button');
    if (width < 701) {
      await button.press('Enter');
      await page.keyboard.press('Tab');
      await expect(page.locator('nav a').first()).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(button).toBeFocused();
    }
    for (const id of ['studio','approach','contact','works']) {
      if (width < 701) await button.click();
      await page.locator(`nav a[href="#${id}"]`).click();
      await expect(page.locator('#'+id)).toBeInViewport();
      if (width < 701) await expect(page.locator('nav')).toBeHidden();
    }
    for (const project of await page.locator('details').all()) {
      await project.locator('summary').press('Enter');
      await expect(project.locator('p')).toBeVisible();
      await project.locator('summary').press('Space');
      await expect(project.locator('p')).toBeHidden();
    }
    await page.locator('footer a[href="#top"]').click();
    await expect(page.locator('header')).toBeInViewport();
    expect(errors).toEqual([]);
  });
}

test('mobile content remains available without scripting', async ({browser, baseURL}) => {
  const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:390,height:844}});
  await page.goto(baseURL!);
  await page.getByRole('link',{name:'Works'}).click();
  await page.locator('summary').first().click();
  await expect(page.locator('details p').first()).toBeVisible();
  await page.close();
});

test('motion follows sections and preserves native disclosures', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const timings = await page.locator('h1 em span').evaluateAll(lines =>
    lines.map(line => getComputedStyle(line).animationDelay));
  expect(timings[0]).not.toEqual(timings[1]);
  const menu = page.locator('header button');
  await menu.press('Enter');
  await expect(page.locator('nav')).toHaveCSS('opacity','1');
  await page.getByRole('link',{name:'Works'}).click();
  await expect(page.locator('#works')).toBeInViewport();
  await expect(page.locator('nav')).toBeHidden();
  const frame = page.locator('.frame').first();
  await expect(frame).toHaveClass(/enter/);
  const summary = page.locator('summary').first();
  await summary.press('Enter');
  const opacity = () => summary.evaluate(s => getComputedStyle(s.parentElement!, '::details-content').opacity);
  await expect.poll(opacity).toBe('1');
  await summary.press('Space');
  await expect.poll(opacity).toBe('0');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect.poll(() => page.evaluate(() => document.getAnimations().length),{timeout:300, intervals:[40]}).toBe(0);
});
