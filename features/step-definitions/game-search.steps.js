import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'chai';

import HomePage from '../pageobjects/home.page.js';
import SearchResultsPage from '../pageobjects/search-results.page.js';
import GameDetailsPage from '../pageobjects/game-details.page.js';

// Shared state for test data
let searchQuery = '';
let firstGameName = '';
let firstGameAuthor = '';
let firstGameGenre = '';

Given('I am on the itch.io homepage', async () => {
    await HomePage.open();
});

When('I type {string} in the search field', async (gameName) => {
    searchQuery = gameName;
    await HomePage.setValue(HomePage.searchInput, gameName);
});

When('I click the search button', async () => {
    await HomePage.click(HomePage.searchButton);
});

Then('the Search Results page is displayed', async () => {
    const isDisplayed = await SearchResultsPage.isDisplayed();
    expect(isDisplayed).to.be.true;
});

Then('the header contains the search query {string}', async (query) => {
    const headerText = await SearchResultsPage.getSearchQuery();
    expect(headerText.toLowerCase()).to.include(query.toLowerCase());
});

Then('the 1st game name matches the search query', async () => {
    firstGameName = await SearchResultsPage.getFirstGameName();
    expect(firstGameName.toLowerCase()).to.include(searchQuery.toLowerCase());
});

Then('the 1st game author is {string}', async (expectedAuthor) => {
    firstGameAuthor = await SearchResultsPage.getFirstGameAuthor();
    expect(firstGameAuthor).to.equal(expectedAuthor);
});

Then('the 1st game genre is {string}', async (expectedGenre) => {
    firstGameGenre = await SearchResultsPage.getFirstGameGenre();
    expect(firstGameGenre).to.equal(expectedGenre);
});

When('I open the 1st game from the search results', async () => {
    await SearchResultsPage.openFirstGame();
});

Then('the Game page is displayed', async () => {
    const isDisplayed = await GameDetailsPage.isDisplayed();
    expect(isDisplayed).to.be.true;
});

When('I expand the More Information section', async () => {
    await GameDetailsPage.expandMoreInformation();
});

Then('the author and genre match the Search Results page', async () => {
    const authorInDetails = await GameDetailsPage.getAuthor();
    const genreInDetails = await GameDetailsPage.getGenre();
    
    expect(authorInDetails).to.equal(firstGameAuthor);
    expect(genreInDetails).to.equal(firstGameGenre);
});

When('I return to the previous page using browser navigation', async () => {
    await GameDetailsPage.navigateBack();
});

Then('the first game matches the game from the initial search', async () => {
    const currentFirstGame = await SearchResultsPage.getFirstGameName();
    expect(currentFirstGame).to.equal(firstGameName);
});

