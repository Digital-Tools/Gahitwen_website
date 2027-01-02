// Estimator prices and rules. Edit figures here; the interface reads from this file.
// Base prices are in US dollars.

export const PRICING = {
  rate: 2825, // shillings per US dollar
  rateDate: '1 January 2027',
  highFactor: 1.35, // high end = low end x 1.35
  extraHour: 60,
  automation: { one: 2000, two: 3500, threeToFive: 7000 },
  fullSystemMinimum: 18000,
  foundation: 8000, // logins, access, backups
  modules: { sales: 10000, stock: 9000, hrPayroll: 13000, finance: 14000, reporting: 6000, other: 9000 },
  users: { under20: 1, from20to100: 1.15, over100: 1.35 },
  sites: { one: 0, from2to5: 3000, moreThan5: 7000 },
  connections: { accounting: 3000, mobileMoney: 4000, bank: 5000, machines: 6000 },
  records: { none: 0, spreadsheets: 2000, otherSystem: 5000 },
};

// Companies in these countries are shown shillings only (Tanzania's 2025 foreign
// currency rules). Change this list if the legal advice changes.
export const SHILLINGS_ONLY_COUNTRIES: readonly string[] = ['tanzania'];

export const SUPPORT = {
  automationHours: 5,
  fullHoursPerYear: 20,
  fullYears: 3,
  warrantyDays: 90,
};

export const COUNTRY_OPTIONS = {
  tanzania: 'Tanzania',
  kenya: 'Kenya',
  uganda: 'Uganda',
  malawi: 'Malawi',
  other: 'Another country',
};
export const SIZE_OPTIONS = {
  one: 'Automate one task',
  two: 'Automate two tasks',
  threeToFive: 'Automate three to five tasks',
  full: 'A full system',
};
export const MODULE_OPTIONS = {
  sales: 'Sales',
  stock: 'Stock',
  hrPayroll: 'HR and payroll',
  finance: 'Finance',
  reporting: 'Reporting',
  other: 'Something else',
};
export const USER_OPTIONS = { under20: 'Under 20', from20to100: '20 to 100', over100: 'Over 100' };
export const SITE_OPTIONS = { one: 'One', from2to5: '2 to 5', moreThan5: 'More than 5' };
export const CONNECTION_OPTIONS = {
  accounting: 'Accounting software',
  mobileMoney: 'Mobile money',
  bank: 'Bank',
  machines: 'Machines',
};
export const RECORD_OPTIONS = { none: 'None', spreadsheets: 'Spreadsheets', otherSystem: 'Another system' };

export type Answers = {
  country: keyof typeof COUNTRY_OPTIONS;
  size: keyof typeof SIZE_OPTIONS;
  modules: (keyof typeof MODULE_OPTIONS)[];
  users: keyof typeof USER_OPTIONS;
  sites: keyof typeof SITE_OPTIONS;
  connections: (keyof typeof CONNECTION_OPTIONS)[];
  records: keyof typeof RECORD_OPTIONS;
};

export type Currency = 'TZS' | 'USD';

export const DEFAULT_ANSWERS: Answers = {
  country: 'tanzania',
  size: 'full',
  modules: ['sales', 'stock'],
  users: 'from20to100',
  sites: 'one',
  connections: ['accounting'],
  records: 'spreadsheets',
};

export function estimate(a: Answers): { low: number; high: number } | null {
  let low: number;
  if (a.size !== 'full') {
    low = PRICING.automation[a.size];
  } else {
    if (!a.modules.length) return null; // ask them to choose what it should handle
    low = Math.max(PRICING.fullSystemMinimum, partsTotal(a));
  }
  return { low, high: low * PRICING.highFactor };
}

/** The parts of a full-system price. They add up to the low end of the range. */
export function breakdown(a: Answers): { label: string; usd: number }[] {
  if (a.size !== 'full' || !a.modules.length) return [];
  const moduleParts = a.modules.map((key) => ({ label: MODULE_OPTIONS[key], usd: PRICING.modules[key] }));
  const core = PRICING.foundation + moduleParts.reduce((total, part) => total + part.usd, 0);
  const lines = [
    { label: 'Logins, access and backups', usd: PRICING.foundation },
    ...moduleParts,
    { label: `Number of users: ${USER_OPTIONS[a.users].toLowerCase()}`, usd: core * (PRICING.users[a.users] - 1) },
    { label: `Sites or branches: ${SITE_OPTIONS[a.sites].toLowerCase()}`, usd: PRICING.sites[a.sites] },
    ...a.connections.map((key) => ({
      label: `Connection: ${CONNECTION_OPTIONS[key]}`,
      usd: PRICING.connections[key],
    })),
    { label: 'Moving in old records', usd: PRICING.records[a.records] },
  ].filter((line) => line.usd > 0.5);

  const short = PRICING.fullSystemMinimum - partsTotal(a);
  if (short > 0) lines.push({ label: 'Smallest full system', usd: short });
  return lines;
}

function partsTotal(a: Answers): number {
  const core = PRICING.foundation + a.modules.reduce((t, key) => t + PRICING.modules[key], 0);
  return (
    core * PRICING.users[a.users] +
    PRICING.sites[a.sites] +
    a.connections.reduce((t, key) => t + PRICING.connections[key], 0) +
    PRICING.records[a.records]
  );
}

export function formatRange(usd: number, currency: Currency): string {
  if (currency === 'USD') {
    const step = usd < 10000 ? 100 : 500;
    return 'US$' + (Math.round(usd / step) * step).toLocaleString('en-US');
  }
  const tzs = usd * PRICING.rate;
  const millions = tzs >= 30e6 ? Math.round(tzs / 1e6) : Math.round(tzs / 1e5) / 10;
  return 'TZS ' + millions + ' million';
}

/** One part of the price. Finer rounding than the range, so the parts add up. */
export function formatLine(usd: number, currency: Currency): string {
  if (currency === 'USD') return 'US$' + Math.round(usd).toLocaleString('en-US');
  return 'TZS ' + Math.round((usd * PRICING.rate) / 1e5) / 10 + ' million';
}

/** A US dollar figure as shillings, to the nearest thousand. */
export const shillings = (usd: number): string =>
  'TZS ' + (Math.round((usd * PRICING.rate) / 1000) * 1000).toLocaleString('en-US');

export const canShowDollars = (country: Answers['country']): boolean =>
  !SHILLINGS_ONLY_COUNTRIES.includes(country);

export function usualTime(size: Answers['size'], low: number): string {
  if (size === 'one') return '2 to 3 weeks';
  if (size === 'two') return '3 to 5 weeks';
  if (size === 'threeToFive') return '6 to 10 weeks';
  if (low < 30000) return '2 to 4 months';
  if (low < 60000) return '4 to 6 months';
  return '6 to 9 months';
}

// The answers travel between /pricing and /quote in the query string.
export function answersToQuery(a: Answers): string {
  const params = new URLSearchParams({ country: a.country, need: a.size });
  if (a.size === 'full') {
    params.set('modules', a.modules.join(','));
    params.set('users', a.users);
    params.set('sites', a.sites);
    params.set('connections', a.connections.join(','));
    params.set('records', a.records);
  }
  return params.toString();
}

/** Returns null when the query carries no estimate. Unknown values fall back to the defaults. */
export function answersFromQuery(params: URLSearchParams): Answers | null {
  const size = params.get('need');
  if (!size || !Object.hasOwn(SIZE_OPTIONS, size)) return null;

  const one = <T extends object>(options: T, key: string, fallback: keyof T): keyof T => {
    const value = params.get(key);
    return value && Object.hasOwn(options, value) ? (value as keyof T) : fallback;
  };
  const many = <T extends object>(options: T, key: string, fallback: (keyof T)[]): (keyof T)[] => {
    const value = params.get(key);
    if (value === null) return fallback;
    return [...new Set(value.split(','))].filter((v) => Object.hasOwn(options, v)) as (keyof T)[];
  };

  const d = DEFAULT_ANSWERS;
  return {
    country: one(COUNTRY_OPTIONS, 'country', d.country),
    size: size as Answers['size'],
    modules: many(MODULE_OPTIONS, 'modules', d.modules),
    users: one(USER_OPTIONS, 'users', d.users),
    sites: one(SITE_OPTIONS, 'sites', d.sites),
    connections: many(CONNECTION_OPTIONS, 'connections', d.connections),
    records: one(RECORD_OPTIONS, 'records', d.records),
  };
}
