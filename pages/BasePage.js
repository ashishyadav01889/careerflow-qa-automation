class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async waitAndClick(selector) {
    await this.page.waitForSelector(selector, { state: 'visible' });
    await this.page.click(selector);
  }

  async waitAndFill(selector, value) {
    await this.page.waitForSelector(selector, { state: 'visible' });
    await this.page.fill(selector, value);
  }

  async getText(selector) {
    await this.page.waitForSelector(selector, { state: 'visible' });
    const text = await this.page.textContent(selector);
    return text.trim();
  }

  async isVisible(selector) {
    return this.page.isVisible(selector);
  }

  async waitForURL(urlPattern, timeout = 15000) {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  async waitForResponse(urlSubstring, timeout = 15000) {
    return this.page.waitForResponse(
      (response) =>
        response.url().includes(urlSubstring) && response.status() === 200,
      { timeout }
    );
  }
}

module.exports = { BasePage };
