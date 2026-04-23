const USERS = {
  validUser: {
    email:    process.env.TEST_EMAIL    || 'yadavaashishsingh@gmail.com',
    password: process.env.TEST_PASSWORD || 'Shakuntala@198',
  },
  invalidUser: {
    email:    'fakeuser.notreal@test.com',
    password: 'WrongPassword999!',
  },
};

const JOB_DATA = {
  qaRole: {
    title:   'QA Automation Engineer',
    company: 'TechCorp Solutions',
    jobUrl:  'https://example.com/jobs/qa-engineer',
    status:  'Applied',
  },
  seniorRole: {
    title:   'Senior SDET',
    company: 'Innovate Ltd',
    jobUrl:  '',
    status:  'Interviewing',
  },
};

const URLS = {
  login:     'https://app.careerflow.ai/login',
  dashboard: 'https://app.careerflow.ai/dashboard',
  board:     'https://app.careerflow.ai/board',
};

module.exports = { USERS, JOB_DATA, URLS };