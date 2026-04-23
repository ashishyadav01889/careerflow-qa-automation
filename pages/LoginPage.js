const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.emailInput    = 'input[placeholder="example@email.com"]';
    this.passwordInput = 'input[placeholder="Password"]';
    this.loginButton   = 'button#login_submit';
  }

  async goto() {
    await super.goto('https://app.careerflow.ai/login');
    await this.page.waitForSelector(this.loginButton, { state: 'visible' });
  }

  async login(email, password) {
    await this.waitAndFill(this.emailInput, email);
    await this.waitAndFill(this.passwordInput, password);
    await this.waitAndClick(this.loginButton);
  }

  async hasError() {
    try {
      await this.page.waitForSelector(
        '.ant-form-item-explain-error, ' +
        '.ant-message-error, ' +
        '.ant-notification-notice-error, ' +
        '.ant-alert-error, ' +
        '[class*="error"], ' +
        '[class*="Error"]',
        { state: 'visible', timeout: 8000 }
      );
      return true;
    } catch {
      return this.page.url().includes('/login');
    }
  }

  async getErrorText() {
    try {
      const el = await this.page.$(
        '.ant-form-item-explain-error, .ant-message-error, [class*="error"]'
      );
      if (el) return (await el.textContent()).trim();
      return 'Login failed';
    } catch {
      return 'Login failed';
    }
  }
}

module.exports = { LoginPage };