/**
 * Base Page class
 */
export default class Page {
    /**
     * Opens a sub page of the page
     * @param {string} path path of the sub page
     */
    open(path) {
        return browser.url(path);
    }

    /**
     * Wait for element to be displayed
     * @param {object} element - WebElement
     * @param {number} timeout - timeout in ms
     */
    async waitForDisplayed(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
    }

    /**
     * Get text from element
     * @param {object} element - WebElement
     */
    async getText(element) {
        await this.waitForDisplayed(element);
        return await element.getText();
    }

    /**
     * Click element
     * @param {object} element - WebElement
     */
    async click(element) {
        await this.waitForDisplayed(element);
        await element.click();
    }

    /**
     * Set value in input field
     * @param {object} element - WebElement
     * @param {string} value - value to set
     */
    async setValue(element, value) {
        await this.waitForDisplayed(element);
        await element.setValue(value);
    }

    /**
     * Navigate back in browser
     */
    async navigateBack() {
        await browser.back();
    }
}

