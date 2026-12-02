const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Main Landing Page - Venue & Travel
  console.log('Navigating to http://localhost:5173/#venue ...');
  await page.goto('http://localhost:5173/#venue', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  const venueEl = await page.$('#venue');
  if (venueEl) {
    await venueEl.screenshot({
      path: '/Users/anushka/.gemini/antigravity/brain/ac97df15-9f47-41f6-903b-5e5466c03b8b/live_venue_cardless_monolith.png'
    });
    console.log('Saved live_venue_cardless_monolith.png');
  }

  // 2. Main Landing Page - Blessings Section
  console.log('Navigating to http://localhost:5173/#blessings ...');
  await page.goto('http://localhost:5173/#blessings', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  const blessingsEl = await page.$('#blessings');
  if (blessingsEl) {
    await blessingsEl.screenshot({
      path: '/Users/anushka/.gemini/antigravity/brain/ac97df15-9f47-41f6-903b-5e5466c03b8b/live_blessings_warm_cream.png'
    });
    console.log('Saved live_blessings_warm_cream.png');
  }

  // 3. Mockups Page - Standalone Blueprint View (Astrolabe-Monolith)
  console.log('Navigating to http://localhost:5173/mockups.html ...');
  await page.goto('http://localhost:5173/mockups.html', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));

  // Switch to Blueprint View
  await page.evaluate(() => {
    if (typeof showMockupView === 'function') {
      showMockupView('blueprint');
    }
  });
  await new Promise(r => setTimeout(r, 800));

  const bpPanel = await page.$('#bp-panel-astrolabe-monolith');
  if (bpPanel) {
    await bpPanel.screenshot({
      path: '/Users/anushka/.gemini/antigravity/brain/ac97df15-9f47-41f6-903b-5e5466c03b8b/mockups_blueprint_flagship.png'
    });
    console.log('Saved mockups_blueprint_flagship.png');
  }

  // Switch to Blessings View
  await page.evaluate(() => {
    if (typeof showMockupView === 'function') {
      showMockupView('blessings');
    }
  });
  await new Promise(r => setTimeout(r, 800));

  const blessView = await page.$('#view-blessings');
  if (blessView) {
    await blessView.screenshot({
      path: '/Users/anushka/.gemini/antigravity/brain/ac97df15-9f47-41f6-903b-5e5466c03b8b/mockups_blessings_warm.png'
    });
    console.log('Saved mockups_blessings_warm.png');
  }

  await browser.close();
  console.log('Done captures!');
})();

