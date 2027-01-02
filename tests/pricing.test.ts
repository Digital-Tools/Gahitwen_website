import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ANSWERS,
  answersFromQuery,
  answersToQuery,
  breakdown,
  canShowDollars,
  estimate,
  formatRange,
  shillings,
  PRICING,
  type Answers,
} from '../src/lib/pricing.ts';
import { labelRequest } from '../netlify/lib/label.ts';

const answers = (change: Partial<Answers>): Answers => ({ ...DEFAULT_ANSWERS, ...change });

const show = (a: Answers, currency: 'USD' | 'TZS') => {
  const r = estimate(a);
  return r && `${formatRange(r.low, currency)} to ${formatRange(r.high, currency)}`;
};

const smallest = answers({
  modules: ['reporting'],
  users: 'under20',
  connections: [],
  records: 'none',
});

const table: [string, Answers, string, string][] = [
  ['one task', answers({ size: 'one' }), 'US$2,000 to US$2,700', 'TZS 5.7 million to TZS 7.6 million'],
  ['two tasks', answers({ size: 'two' }), 'US$3,500 to US$4,700', 'TZS 9.9 million to TZS 13.3 million'],
  ['three to five tasks', answers({ size: 'threeToFive' }), 'US$7,000 to US$9,500', 'TZS 19.8 million to TZS 26.7 million'],
  ['starting answers', DEFAULT_ANSWERS, 'US$36,000 to US$48,500', 'TZS 102 million to TZS 137 million'],
  ['smallest full system', smallest, 'US$18,000 to US$24,500', 'TZS 51 million to TZS 69 million'],
];

for (const [name, a, usd, tzs] of table) {
  test(`price: ${name}`, () => {
    assert.equal(show(a, 'USD'), usd);
    assert.equal(show(a, 'TZS'), tzs);
  });
}

test('a full system with nothing to handle has no price', () => {
  assert.equal(estimate(answers({ modules: [] })), null);
});

test('the parts add up to the low figure, including when the minimum applies', () => {
  for (const a of [DEFAULT_ANSWERS, smallest]) {
    const sum = breakdown(a).reduce((total, line) => total + line.usd, 0);
    assert.ok(Math.abs(sum - estimate(a)!.low) < 0.01);
  }
  assert.equal(breakdown(smallest).at(-1)?.label, 'Smallest full system');
});

test('Tanzania is shillings only', () => {
  assert.equal(canShowDollars('tanzania'), false);
  assert.equal(canShowDollars('kenya'), true);
});

test('extra support hour', () => {
  assert.equal(shillings(PRICING.extraHour), 'TZS 170,000');
});

test('answers survive the trip to the request form', () => {
  const a = answers({ country: 'kenya', modules: ['finance'], connections: [], sites: 'from2to5' });
  assert.deepEqual(answersFromQuery(new URLSearchParams(answersToQuery(a))), a);
  assert.equal(answersFromQuery(new URLSearchParams('service=cloud-devops')), null);
});

test('request labels', () => {
  const ready = { need: 'full', employees: 'from50to200', canJoin: 'yes', budget: 'b51to170' };
  assert.equal(labelRequest(ready), 'Discovery session');
  assert.equal(labelRequest({ ...ready, employees: 'from20to49' }), 'Review');
  assert.equal(labelRequest({ ...ready, canJoin: 'notSure' }), 'Review');
  assert.equal(labelRequest({ ...ready, budget: 'b20to51' }), 'Review');
  assert.equal(labelRequest({ need: 'two', budget: 'b5to20' }), 'Fixed quote');
  assert.equal(labelRequest({ need: 'two', budget: 'notSet' }), 'Review');
  assert.equal(labelRequest({ need: 'notSure', budget: 'over170' }), 'Review');
});
