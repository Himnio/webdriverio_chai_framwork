import Page from './page.js';

/**
 * Search Results page object
 */
class SearchResultsPage extends Page {
    /**
     * Define selectors
     */
    get pageHeader() {
        return $('.page_title_header h1');
    }

    get firstGameCard() {
        return $('.game_cell:first-child');
    }

    get firstGameTitle() {
        return $('.game_cell:first-child .game_title');
    }

    get firstGameAuthor() {
        return $('.game_cell:first-child .game_author a');
    }

    get firstGameGenre() {
        return $('.game_cell:first-child .game_genre');
    }

    get firstGamePrice() {
        return $('.game_cell:first-child .price_value');
    }

    /**
     * Get search query from header
     */
    async getSearchQuery() {
        return await this.getText(this.pageHeader);
    }

    /**
     * Get first game name
     */
    async getFirstGameName() {
        return await this.getText(this.firstGameTitle);
    }

    /**
     * Get first game author
     */
    async getFirstGameAuthor() {
        return await this.getText(this.firstGameAuthor);
    }

    /**
     * Get first game genre
     */
    async getFirstGameGenre() {
        return await this.getText(this.firstGameGenre);
    }

    /**
     * Get first game price
     */
    async getFirstGamePrice() {
        const priceText = await this.getText(this.firstGamePrice);
        return priceText.trim();
    }

    /**
     * Open first game from search results
     */
    async openFirstGame() {
        await this.click(this.firstGameTitle);
    }

    /**
     * Verify search results page is displayed
     */
    async isDisplayed() {
        await this.waitForDisplayed(this.pageHeader);
        return await this.pageHeader.isDisplayed();
    }
}

export default new SearchResultsPage();

