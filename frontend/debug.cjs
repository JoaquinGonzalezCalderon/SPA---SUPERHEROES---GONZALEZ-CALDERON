const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('requestfailed', request => {
    console.log(`BROWSER REQUEST FAILED: ${request.url()} - ${request.failure()?.errorText}`);
  });
  page.on('response', response => {
    if (!response.ok()) {
      console.log(`BROWSER RESPONSE FAILED: ${response.url()} ${response.status()}`);
    }
  });

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    console.log('Page loaded');
    
    // Click Add Hero
    await page.waitForSelector('button.btn-primary');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button.btn-primary'));
      const addBtn = buttons.find(b => b.textContent.includes('Add Hero'));
      if (addBtn) addBtn.click();
    });
    console.log('Clicked Add Hero');

    // Wait for modal
    await new Promise(r => setTimeout(r, 1000));
    
    // Fill form
    await page.type('input[name="nombre"]', 'Test Hero');
    await page.type('input[name="aparicion"]', '2024');
    await page.type('textarea[name="biografia"]', 'This is a test');
    await page.type('input[name="imagenes"]', 'http://example.com/a.jpg');
    console.log('Filled form');

    // Submit
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button[type="submit"]'));
      const createBtn = buttons.find(b => b.textContent.includes('Create Hero'));
      if (createBtn) createBtn.click();
    });
    console.log('Clicked Create Hero');

    // Wait for a few seconds to see logs
    await new Promise(r => setTimeout(r, 3000));
    
  } catch(e) {
    console.error('SCRIPT CRASHED:', e);
  } finally {
    await browser.close();
  }
})();
