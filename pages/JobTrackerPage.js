const { BasePage } = require('./BasePage');

class JobTrackerPage extends BasePage {
  constructor(page) {
    super(page);

    this.addJobButton       = 'button:has-text("Add Job")';
    this.savedColumn        = 'div:has-text("Saved")';
    this.appliedColumn      = 'div:has-text("Applied")';
    this.interviewingColumn = 'div:has-text("Interviewing")';

    this.modal           = '.ant-modal-content';
    this.modalTitle      = '.ant-modal-title';

    this.jobTitleInput   = 'input#basic_jobtitle';
    this.companyInput    = 'input#basic_companyName';
    this.jobUrlInput     = 'input[placeholder="Job Url"]';

    this.statusSelector  = '.ant-select-selector';
    this.statusOption    = (status) =>
      `div.ant-select-item-option-content:has-text("${status}")`;

    this.submitButton    = 'button._save_btn_1dza3_156';
    this.cancelButton    = 'button._cancel_button_1dza3_172';

    this.jobCard         = (title) => `div:has-text("${title}"):visible`;
  }

  async closeTutorialIfExists() {
    try {
      await this.page.waitForSelector(
        'button[data-test-id="button-skip"]',
        { state: 'visible', timeout: 5000 }
      );
      await this.waitAndClick('button[data-test-id="button-skip"]');
      await this.page.waitForSelector(
        'button[data-test-id="button-skip"]',
        { state: 'hidden', timeout: 5000 }
      );
    } catch {
  
    }
  }

  async isLoaded() {
    await this.waitForURL('**/board', 15000);
    await this.page.waitForSelector(this.addJobButton, { state: 'visible' });
    await this.closeTutorialIfExists();
    return true;
  }
  async openAddJobModal() {
    await this.waitAndClick(this.addJobButton);
    await this.page.waitForSelector(this.modal, { state: 'visible' });
  }

  async fillAndSubmitJobForm({ title, company, jobUrl = '', status = 'Applied' }) {
    await this.waitAndFill(this.jobTitleInput, title);

    await this.waitAndFill(this.companyInput, company);
    if (jobUrl) {
      await this.waitAndFill(this.jobUrlInput, jobUrl);
    }
    await this.waitAndClick(this.statusSelector);
    await this.page.waitForSelector('.ant-select-dropdown', { state: 'visible' });
    await this.waitAndClick(this.statusOption(status));
    await this.page.waitForSelector('.ant-select-dropdown', { state: 'hidden' });
    await this.waitAndClick(this.submitButton);
    await this.page.waitForSelector(this.modal, { state: 'hidden' });
  }
  async addJob(jobDetails) {
    await this.openAddJobModal();
    await this.fillAndSubmitJobForm(jobDetails);
  }
  async isJobCardVisible(title) {
    try {
      await this.page.waitForSelector(
        `div:has-text("${title}")`,
        { state: 'visible', timeout: 5000 }
      );
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { JobTrackerPage };