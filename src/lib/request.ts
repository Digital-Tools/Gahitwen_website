// Choices on the request form, shared with the function that receives it.

export const EMPLOYEE_OPTIONS = {
  under20: 'Under 20',
  from20to49: '20 to 49',
  from50to200: '50 to 200',
  over200: 'Over 200',
};
export const NEED_OPTIONS = {
  one: 'One task',
  two: 'Two tasks',
  threeToFive: 'Three to five tasks',
  full: 'A full system',
  notSure: 'Not sure',
};
export const JOIN_OPTIONS = { yes: 'Yes', no: 'No', notSure: 'Not sure' };
export const TIMING_OPTIONS = {
  threeMonths: 'Within 3 months',
  thisYear: 'This year',
  exploring: 'Just exploring',
};
export const BUDGET_OPTIONS = {
  b5to20: 'TZS 5.7 to 20 million',
  b20to51: 'TZS 20 to 51 million',
  b51to170: 'TZS 51 to 170 million',
  over170: 'Above TZS 170 million',
  notSet: 'Not set yet',
};

export type RequestDetails = {
  company: string;
  website: string;
  location: string;
  name: string;
  role: string;
  email: string;
  employees: string;
  need: string;
  problem: string;
  currentTools: string;
  approver: string;
  canJoin: string;
  timing: string;
  budget: string;
};
