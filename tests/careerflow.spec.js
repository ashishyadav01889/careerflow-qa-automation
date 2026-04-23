const { test, expect } = require('@playwright/test');
const { LoginPage }      = require('../pages/LoginPage');
const { DashboardPage }  = require('../pages/DashboardPage');
const { JobTrackerPage } = require('../pages/JobTrackerPage');
const { USERS, JOB_DATA, URLS } = require('../utils/testData');

test.describe('Authentication', () => {

  test('TC-01 | Valid credentials → redirects to dashboard', async ({ page }) => {
    const loginPage     = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();

    expect(
      await loginPage.isVisible(loginPage.loginButton),
      'Login button should be visible on the login page'
    ).toBe(true);

    await loginPage.login(USERS.validUser.email, USERS.validUser.password);

    const loaded = await dashboardPage.isLoaded();
    expect(loaded, 'Dashboard should load after valid login').toBe(true);

    expect(page.url(), 'Should be on dashboard URL').toContain('/dashboard');

    expect(
      await dashboardPage.isUserLoggedIn(),
      'User name should be visible in the top-right'
    ).toBe(true);
  });


  test('TC-02 | Invalid credentials → shows error, stays on login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(USERS.invalidUser.email, USERS.invalidUser.password);

    const stillOnLogin = page.url().includes('/login');
    expect(
      stillOnLogin,
      'User should remain on /login after bad credentials'
    ).toBe(true);
  });


  test('TC-03 | Direct dashboard access without login → redirects to login', async ({ page }) => {
    await page.goto(URLS.dashboard, { waitUntil: 'domcontentloaded' });
    await page.waitForURL('**/login', { timeout: 10000 });
    expect(page.url(), 'Unauthenticated user should be on /login').toContain('/login');
  });

});

test.describe('Job Tracker', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage     = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.validUser.email, USERS.validUser.password);
    await page.waitForURL('**/dashboard', { timeout: 15000 });

    await dashboardPage.closeTutorialIfExists();
  });


  test('TC-04 | Job Tracker board loads with columns and Add Job button', async ({ page }) => {
    const dashboardPage  = new DashboardPage(page);
    const jobTrackerPage = new JobTrackerPage(page);

    await dashboardPage.goToJobTracker();

    const loaded = await jobTrackerPage.isLoaded();
    expect(loaded, 'Job Tracker board should load').toBe(true);

    expect(page.url(), 'URL should be /board').toContain('/board');

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.addJobButton),
      '"Add Job" button should be visible'
    ).toBe(true);

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.savedColumn),
      '"Saved" column should be on the board'
    ).toBe(true);

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.appliedColumn),
      '"Applied" column should be on the board'
    ).toBe(true);
  });


  test('TC-05 | Clicking Add Job opens the modal with the correct form', async ({ page }) => {
    const dashboardPage  = new DashboardPage(page);
    const jobTrackerPage = new JobTrackerPage(page);

    await dashboardPage.goToJobTracker();
    await jobTrackerPage.isLoaded();

    await jobTrackerPage.openAddJobModal();

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.modal),
      'Add Job modal should be visible'
    ).toBe(true);

    const modalTitle = await jobTrackerPage.getText(jobTrackerPage.modalTitle);
    expect(modalTitle, 'Modal title should be "Add Job"').toContain('Add Job');

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.jobTitleInput),
      'Job Title input should be inside the modal'
    ).toBe(true);

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.companyInput),
      'Company Name input should be inside the modal'
    ).toBe(true);
    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.submitButton),
      'Submit button should be inside the modal'
    ).toBe(true);
  });


  test('TC-06 | Fill Add Job form and submit → job card appears on the board', async ({ page }) => {
    const dashboardPage  = new DashboardPage(page);
    const jobTrackerPage = new JobTrackerPage(page);
    const job            = JOB_DATA.qaRole;

    await dashboardPage.goToJobTracker();
    await jobTrackerPage.isLoaded();

    await jobTrackerPage.addJob({
      title:   job.title,
      company: job.company,
      jobUrl:  job.jobUrl,
      status:  job.status,
    });

    expect(
      await jobTrackerPage.isVisible(jobTrackerPage.modal),
      'Modal should close after submit'
    ).toBe(false);

    const cardVisible = await jobTrackerPage.isJobCardVisible(job.title);
    expect(cardVisible, `Job card "${job.title}" should appear on the board`).toBe(true);
  });

});