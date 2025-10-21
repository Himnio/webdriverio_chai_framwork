import { When, Then } from '@wdio/cucumber-framework';
import { expect } from 'chai';

import SearchResultsPage from '../pageobjects/search-results.page.js';
import GameDetailsPage from '../pageobjects/game-details.page.js';

// Shared state for price comparison
let priceInSearchResults = '';
let priceInGameDetails = '';
let initialPrice = 0;

Then('the price on the Game page matches the price from the Search Results page', async () => {
    // Get price from search results (stored from previous scenario)
    priceInSearchResults = await SearchResultsPage.getFirstGamePrice();
    
    // Get price from game details
    priceInGameDetails = await GameDetailsPage.getGamePrice();
    
    expect(priceInGameDetails).to.equal(priceInSearchResults);
});

When('I click the Buy Now button', async () => {
    await GameDetailsPage.clickBuyNow();
});

Then('the purchase form is displayed', async () => {
    const isDisplayed = await GameDetailsPage.isPurchaseFormDisplayed();
    expect(isDisplayed).to.be.true;
});

Then('the notification contains the game price matching previous pages', async () => {
    const priceInNotification = await GameDetailsPage.getPriceFromNotification();
    expect(priceInNotification).to.equal(priceInGameDetails);
});

Then('the same price is inserted in the text field', async () => {
    const priceInputValue = await GameDetailsPage.getPriceInputValue();
    initialPrice = parseFloat(priceInputValue);
    
    // Extract numeric value from price string
    const expectedPrice = parseFloat(priceInGameDetails.replace('$', ''));
    
    expect(initialPrice).to.equal(expectedPrice);
});

When('I click Add $5.00 button to support the developer', async () => {
    await GameDetailsPage.clickSupportButton();
});

Then('the price in the text field is increased correspondingly', async () => {
    // Wait a moment for price to update
    await browser.pause(1000);
    
    const updatedPriceValue = await GameDetailsPage.getPriceInputValue();
    const updatedPrice = parseFloat(updatedPriceValue);
    
    expect(updatedPrice).to.equal(initialPrice + 5.00);
});

