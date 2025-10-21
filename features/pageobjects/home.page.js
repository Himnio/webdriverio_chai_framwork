import Page from './page.js';

/**
 * Home page object
 */
class HomePage extends Page {
    /**
     * Define selectors
     */
    get searchInput() {
        return $('input.search_input[name="q"]');
    }

    get searchButton() {
        return $('button.icon-search');
    }

    /**
     * Search for a game
     * @param {string} gameName - name of the game to search
     */
    async searchForGame(gameName) {
        await this.setValue(this.searchInput, gameName);
        await this.click(this.searchButton);
    }

    /**
     * Open itch.io homepage
     */
    open() {
        return super.open('/');
    }
}

export default new HomePage();

