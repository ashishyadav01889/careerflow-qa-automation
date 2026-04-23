# Careerflow QA Automation — Playwright

End-to-end test suite for [Careerflow.ai](https://app.careerflow.ai) built with **Playwright** and structured using the **Page Object Model (POM)**.

## Flow Under Test
```
Login Page → Submit Credentials → Dashboard Loads
     → Click Job Tracker (sidebar) → Board Opens
          → Click Add Job → Fill Modal Form
               → Submit → Job Card Appears on Board
```

This flow was chosen because it covers the single most critical path a Careerflow user takes — authentication, navigation, and creating a job. Any regression here directly blocks the product's core value.

---

## Project Structure

```
careerflow-qa-automation/
│
├── pages/
│   ├── BasePage.js          ← Shared helpers (waitAndClick, fill, getText)
│   ├── LoginPage.js         ← Login page selectors + actions
│   ├── DashboardPage.js     ← Dashboard selectors + sidebar navigation
│   └── JobTrackerPage.js    ← Board + Add Job modal selectors + actions
│
├── tests/
│   └── careerflow.spec.js   ← All 6 test cases
│
├── utils/
│   └── testData.js          ← Credentials and job fixture data
│
├── .github/
│   └── workflows/
│       └── playwright.yml   ← GitHub Actions CI pipeline
│
├── playwright.config.js
├── package.json
└── .gitignore
```

---

## Test Cases

| ID | Suite | Description |
|----|-------|-------------|
| TC-01 | Auth | Valid login redirects to dashboard |
| TC-02 | Auth | Invalid login shows error, stays on login page |
| TC-03 | Auth | Direct /dashboard access without auth redirects to /login |
| TC-04 | Job Tracker | Board loads with correct columns and Add Job button |
| TC-05 | Job Tracker | Clicking Add Job opens modal with correct form fields |
| TC-06 | Job Tracker | Fill form + submit → job card appears on the board |

---

## Requirements

- Node.js >= 18
- npm

---

## Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/careerflow-qa-automation.git
cd careerflow-qa-automation
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Playwright browsers
```bash
npx playwright install --with-deps
```

### 4. Set credentials as environment variables

**Windows (Command Prompt):**
```cmd
set TEST_EMAIL=yadavaashishsingh@gmail.com
set TEST_PASSWORD=Shakuntala@198
```

**Mac / Linux:**
```bash
export TEST_EMAIL=yadavaashishsingh@gmail.com
export TEST_PASSWORD=Shakuntala@198
```

### 5. Run the tests
```bash
# Run all tests (headless)
npm test

# Run with the browser visible
npm run test:headed

# Run only on Chrome
npm run test:chrome

# Open the HTML report after a run
npm run report
```

---

## CI — GitHub Actions

Tests run automatically on every push to `main` and on all pull requests.

To set credentials on GitHub:
1. Go to your repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add `TEST_EMAIL` and `TEST_PASSWORD`

The HTML report is uploaded as a GitHub Actions artifact after every run (retained for 14 days). Screenshots are uploaded on failure.

---

## Assumptions

1. A valid Careerflow account exists — tests do not create new accounts.
2. Selectors use `id` attributes (`#basic_jobtitle`, `#basic_companyName`) and stable classes confirmed from DevTools — if Careerflow updates their markup, only the POM files need updating.
3. The Submit button class `_save_btn_1dza3_156` is stable between deploys. If it changes, update `submitButton` in `JobTrackerPage.js`.
4. Tests run with `workers: 1` to avoid write conflicts on the shared test account.
