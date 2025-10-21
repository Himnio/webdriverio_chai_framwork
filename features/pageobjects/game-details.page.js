import Page from './page.js';

/**
 * Game Details page object
 */
class GameDetailsPage extends Page {
    /**
     * Define selectors
     */
    get gameTitle() {
        return $('.game_title');
    }

    get moreInfoSection() {
        return $('.more_information_toggle');
    }

    get moreInfoTable() {
        return $('.game_info_panel_widget table');
    }

    get authorInMoreInfo() {
        return $('//td[contains(text(),"Author")]/following-sibling::td/a');
    }

    get genreInMoreInfo() {
        return $('//td[contains(text(),"Genre")]/following-sibling::td');
    }

    get gamePrice() {
        return $('.buy_btn .price_value');
    }

    get buyNowButton() {
        return $('.buy_btn');
    }

    get purchaseForm() {
        return $('.purchase_form');
    }

    get priceNotification() {
        return $('.payment_message');
    }

    get priceInputField() {
        return $('input[name="price"]');
    }

    get supportButton() {
        return $('button[data-price="5"]');
    }

    /**
     * Verify game page is displayed
     */
    async isDisplayed() {
        await this.waitForDisplayed(this.gameTitle);
        return await this.gameTitle.isDisplayed();
    }

    /**
     * Expand More Information section
     */
    async expandMoreInformation() {
        await this.waitForDisplayed(this.moreInfoSection);
        const isExpanded = await this.moreInfoTable.isDisplayed().catch(() => false);
        
        if (!isExpanded) {
            await this.click(this.moreInfoSection);
            await this.waitForDisplayed(this.moreInfoTable);
        }
    }

    /**
     * Get author from More Information
     */
    async getAuthor() {
        return await this.getText(this.authorInMoreInfo);
    }

    /**
     * Get genre from More Information
     */
    async getGenre() {
        return await this.getText(this.genreInMoreInfo);
    }

    /**
     * Get game price
     */
    async getGamePrice() {
        const priceText = await this.getText(this.gamePrice);
        return priceText.trim();
    }

    /**
     * Click Buy Now button
     */
    async clickBuyNow() {
        await this.click(this.buyNowButton);
    }

    /**
     * Verify purchase form is displayed
     */
    async isPurchaseFormDisplayed() {
        await this.waitForDisplayed(this.purchaseForm);
        return await this.purchaseForm.isDisplayed();
    }

    /**
     * Get price from notification
     */
    async getPriceFromNotification() {
        const notificationText = await this.getText(this.priceNotification);
        const priceMatch = notificationText.match(/\$[\d.]+/);
        return priceMatch ? priceMatch[0] : null;
    }

    /**
     * Get value from price input field
     */
    async getPriceInputValue() {
        await this.waitForDisplayed(this.priceInputField);
        return await this.priceInputField.getValue();
    }

    /**
     * Click Add $5.00 support button
     */
    async clickSupportButton() {
        await this.click(this.supportButton);
    }
}

export default new GameDetailsPage();

