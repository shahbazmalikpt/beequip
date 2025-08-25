import { test, expect } from '@playwright/test';


test('Navigate to Beequip stating instance', async ({ page }) => {
  await page.setExtraHTTPHeaders({
    Authorization: 'Basic '+btoa('beequip-site-staging:X6T*JvQeKfYW6q*HCyFrUot9HRRm_Y-v')
  })

  // Open the staging instance of the application
  await page.goto('https://staging.beequip.com/');

  // ensure the page title is correct
  await expect(page).toHaveTitle(/Beequip MKB Equipment Lease/);

  await page.getByRole('link', { name: 'Marktplaats' }).nth(2).click();

    // Optionally, assert that the navigation occurred as expected
    await expect(page).toHaveURL('https://staging.beequip.com/marktplaats/');

    // Validate the marketplace page title
    await expect(page).toHaveTitle(/Marktplaats zwaar materieel | Gebruikt en nieuw | Beequips/);
  
    // Ensure Marktplaats heading appears on the page
    const pageHeading = page.locator('.sc-6599b18d-5');
    
    await expect(pageHeading).toContainText('Marktplaats');

    // Hover over first menu and select the desired option
    await expect(page.getByRole('button', { name: 'Alle categorieën' })).toBeVisible();

    //await expect(page.getByLabel('Main').getByRole('link', { name: 'Vrachtwagen' })).toBeVisible();
    //await expect(page.getByRole('link', { name: 'Schuifzeilen', exact: true })).toBeVisible();
    //await page.getByRole('link', { name: 'Schuifzeilen', exact: true }).click();

    
    // Open the schuifzeilen category directly as the navigation through menu is not working
    await page.goto('https://staging.beequip.com/marktplaats/vrachtwagen/subcategorie:schuifzeilen/');


    await page.getByText('Bouwjaar', { exact: true }).click();
    await page.getByPlaceholder('2002').click();
    await page.getByPlaceholder('2002').fill('2018');
    await page.getByPlaceholder('2025').click();
    await page.getByPlaceholder('2025').fill('2023');
    await page.getByRole('button', { name: 'Ok' }).click();
    await page.getByText('Kilometerstand').click();
    await page.getByPlaceholder('411549').click();
    await page.getByPlaceholder('411549').fill('300.000');
    await page.getByLabel('Kilometerstand').getByRole('button', { name: 'Ok' }).click();

    await page.goto('https://staging.beequip.com/marktplaats/vrachtwagen/subcategorie:schuifzeilen/bouwjaar:2018-2023/kilometerstand:-300/');  
    await page.getByRole('article').getByRole('link').filter({ hasText: /^$/ }).click();

    await page.setExtraHTTPHeaders({
      'x-vercel-protection-bypass': 'VreVj3DC9fVuVRcQzUoz3rtAgitcbX6M'})

    await page.getByRole('link', { name: 'Maandbedrag berekenen' }).click();

    // set header authentication to calculate monthly lease

  //  await page.goto('https://vercel.com/login?next=%2Fsso-api%3Furl%3Dhttps%253A%252F%252Fstaging.lease.beequip.com%252Fmarktplaats%253FcategoryId%253D13%2526equipmentBrand%253DMercedes-Benz%2526equipmentType%253DActros%2525202532%2525206X2%252520NEW%2525202000kg%252520Ladebordwand%252520Navi%252520Lenkachse%252520Euro%2525206%2526equipmentUsed%253Dtrue%2526equipmentYear%253D2023%2526purchasePrice%253D116400%2526intermediary%253DGvj9metDenDcGyywTgqGbxkP%2526referrer%253Dhttps%25253A%25252F%25252Fstaging.beequip.com%25252Fmarktplaats%25252Fobjecten%25252F119470-mercedes-actros-2532-6x2-new-2000kg-ladebordwand-navi-lenkachse-euro-6%25252F%26nonce%3D12250bed91545d370af70b70c8a8b33632d2a45e7670afc263b07f8a503430f8');
    
    await page.fill('#cocNumber', 'BEEQUIP B.V.');  
    // Step 2: Wait for the dropdown list to show up
    // (adjust selector based on actual DOM for list items)
    await page.waitForSelector('ul[role="listbox"] >> text=BEEQUIP B.V.');
    // Step 3: Click the matching option
    await page.click('ul[role="listbox"] >> text=BEEQUIP B.V.');

    // By data-hook (recommended for testing)
    await page.fill('[data-hook="contact-person-email"]', 'automationtest@mailinator.com');

    // click the submit form button
    await page.click('#submitCompanyForm');


    // Update value for Aanbetaling and Looptijd to reduce the monthly price
    const downPayment = page.locator('[data-hook="downpayment-input"]');
    await downPayment.click();            // focus the input
    await downPayment.press('Control+A'); // select all (or 'Meta+A' on Mac)
    await downPayment.press('Delete');    // clear
    await downPayment.fill('50000');      // type new value
    
    const tenure = page.locator('[data-hook="tenor-input"]');
    await tenure.click();            // focus the input
    await tenure.press('Control+A'); // select all (or 'Meta+A' on Mac)
    await tenure.press('Delete');    // clear
    await tenure.fill('24');         // type new value

    // get the current monthly value appearing on page
    const rawText = await page.innerText('[data-hook="monthly-payment"] h2');
    const price = rawText.replace('*', '').trim();

    // click the Ontvang offerte button
    await page.click('[data-hook="go-to-advice-page"]');




    
   // await page.getByRole('button', { name: 'Alle categorieën' }).hover();

      
    //await page.getByRole('button', { name: 'Alle categorieën' }).hover;
    //await page.getByLabel('Main').getByRole('link', { name: 'Vrachtwagen' }).hover;
    //await page.getByRole('link', { name: 'Vrachtwagen' }).click
    //await page.getByRole('link', { name: 'Schuifzeilen', exact: true }).click();
    //await page.getByRole('link', { name: 'Schuifzeilen', exact: true }).click();
    //await page.getByRole('link', { name: 'Schuifzeilen' }).click();



//    await page.goto('https://staging.beequip.com/nl/');
//    await page.getByRole('link', { name: 'Marktplaats' }).nth(2).click();
//    await page.getByRole('button', { name: 'Alle categorieën' }).click();
//    await page.getByRole('link', { name: 'Schuifzeilen' }).click();   // Validate the page heading marketplace is correct.



//   await expect(page.getByRole('heading', { name: 'Marktplaats' })).toBeVisible();

   
});




test('Open Marketplace', async ({ page }) => {

  await page.setExtraHTTPHeaders({
    Authorization: 'Basic '+btoa('beequip-site-staging:X6T*JvQeKfYW6q*HCyFrUot9HRRm_Y-v')
  })

  // Open the staging instance of the application
  await page.goto('https://staging.beequip.com/');
  
  const marketPlaceLink = page.getByRole('link', { name: 'Marktplaats' });

  // Click the hyperlink
  await marketPlaceLink.click();

  // Optionally, assert that the navigation occurred as expected
  await expect(page).toHaveURL('https://staging.beequip.com/marktplaats/');

  // Validate the marketplace page title
  await expect(page).toHaveTitle(/Marktplaats zwaar materieel | Gebruikt en nieuw | Beequips/);

 // Validate the page heading marketplace is correct.
 await expect(page.getByRole('heading', { name: 'Marktplaats voor machines en wegtransport' })).toBeVisible();
 
});
