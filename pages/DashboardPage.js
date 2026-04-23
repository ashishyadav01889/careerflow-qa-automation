const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    this.jobTrackerLink  = 'span.ant-menu-title-content:has-text("Job Tracker")';
    this.userNameDisplay = '.ant-dropdown-trigger';
    this.welcomeHeading  = 'h1';
    this.skipTutorialBtn = 'button[data-test-id="button-skip"]';
  }

  async closeTutorialIfExists() {
    try {
      await this.page.waitForSelector(this.skipTutorialBtn, {
        state: 'visible',
        timeout: 5000,
      });
      await this.waitAndClick(this.skipTutorialBtn);
      // Wait for popup to fully disappear
      await this.page.waitForSelector(this.skipTutorialBtn, {
        state: 'hidden',
        timeout: 5000,
      });
    } catch {
    }
  }

  async isLoaded() {
    await this.waitForURL('**/dashboard', 15000);
    await this.page.waitForSelector(
      'h1, .ant-dropdown-trigger, span.ant-menu-title-content',
      { state: 'visible', timeout: 15000 }
    );
    await this.closeTutorialIfExists();
    return true;
  }

  async goToJobTracker() {
    await this.closeTutorialIfExists();
    await this.waitAndClick(this.jobTrackerLink);
    await this.waitForURL('**/board', 15000);
  }

  async getWelcomeText() {
    return this.getText(this.welcomeHeading);
  }

  async isUserLoggedIn() {
    return this.isVisible(this.userNameDisplay);
  }
}

module.exports = { DashboardPage };