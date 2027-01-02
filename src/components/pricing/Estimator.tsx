import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Button from '../ui/Button';
import {
  PRICING,
  SUPPORT,
  COUNTRY_OPTIONS,
  SIZE_OPTIONS,
  MODULE_OPTIONS,
  USER_OPTIONS,
  SITE_OPTIONS,
  CONNECTION_OPTIONS,
  RECORD_OPTIONS,
  DEFAULT_ANSWERS,
  answersFromQuery,
  answersToQuery,
  breakdown,
  canShowDollars,
  estimate,
  formatLine,
  formatRange,
  usualTime,
  type Answers,
  type Currency,
} from '../../lib/pricing';

const cardClasses = 'rounded-3xl border border-brown-900/10 bg-white p-6 shadow-card md:p-8';

type ChoiceProps = {
  legend: string;
  name: string;
  options: Record<string, string>;
  selected: string[];
  multiple?: boolean;
  onChange: (next: string[]) => void;
};

// Native radios and checkboxes, drawn as pills, so keyboard behaviour comes free.
const Choice = ({ legend, name, options, selected, multiple = false, onChange }: ChoiceProps) => (
  <fieldset>
    <legend className="mb-2.5 text-sm font-medium text-brown-800">
      {legend}
      {multiple && <span className="font-normal text-brown-500"> (choose any)</span>}
    </legend>
    <div className="flex flex-wrap gap-2">
      {Object.entries(options).map(([value, label]) => {
        const checked = selected.includes(value);
        return (
          <label
            key={value}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-yellow-500 has-[:focus-visible]:ring-offset-2 ${
              checked
                ? 'border-yellow-500 bg-yellow-50 text-brown-950'
                : 'border-brown-900/15 text-brown-700 hover:border-brown-900/30'
            }`}
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={value}
              checked={checked}
              onChange={() =>
                onChange(
                  !multiple
                    ? [value]
                    : checked
                      ? selected.filter((v) => v !== value)
                      : [...selected, value],
                )
              }
              className="sr-only"
            />
            {label}
          </label>
        );
      })}
    </div>
  </fieldset>
);

const Estimator = () => {
  const [searchParams] = useSearchParams();
  const [answers, setAnswers] = useState<Answers>(
    () => answersFromQuery(searchParams) ?? DEFAULT_ANSWERS,
  );
  const [chosenCurrency, setChosenCurrency] = useState<Currency>('TZS');

  const dollarsAllowed = canShowDollars(answers.country);
  const currency: Currency = dollarsAllowed ? chosenCurrency : 'TZS';
  const full = answers.size === 'full';
  const result = estimate(answers);
  const lines = breakdown(answers);
  // Each figure stays on one line; the range may only wrap between them.
  const range = result ? (
    <>
      <span className="whitespace-nowrap">{formatRange(result.low, currency)}</span> to{' '}
      <span className="whitespace-nowrap">{formatRange(result.high, currency)}</span>
    </>
  ) : (
    'Choose what the system should handle to see a price.'
  );

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) =>
    setAnswers((prev) => ({ ...prev, [key]: value }));

  const changeCountry = (country: Answers['country']) => {
    set('country', country);
    // Leaving dollars selected would bring them back on the next country change.
    if (!canShowDollars(country)) setChosenCurrency('TZS');
  };

  const included = [
    'The code, data and documentation are yours',
    'Training and handover',
    `Faults in what we built are fixed free for ${SUPPORT.warrantyDays} days after handover`,
    full
      ? `${SUPPORT.fullHoursPerYear} support hours a year for ${SUPPORT.fullYears} years`
      : `${SUPPORT.automationHours} support hours in the first year`,
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
      <form className={`${cardClasses} space-y-7 lg:col-span-7`} onSubmit={(e) => e.preventDefault()}>
        <Choice
          legend="Where is your company?"
          name="country"
          options={COUNTRY_OPTIONS}
          selected={[answers.country]}
          onChange={([v]) => changeCountry(v as Answers['country'])}
        />
        <Choice
          legend="What do you need?"
          name="size"
          options={SIZE_OPTIONS}
          selected={[answers.size]}
          onChange={([v]) => set('size', v as Answers['size'])}
        />
        {full && (
          <>
            <Choice
              legend="What should the system handle?"
              name="modules"
              multiple
              options={MODULE_OPTIONS}
              selected={answers.modules}
              onChange={(v) => set('modules', v as Answers['modules'])}
            />
            <Choice
              legend="How many people will use it?"
              name="users"
              options={USER_OPTIONS}
              selected={[answers.users]}
              onChange={([v]) => set('users', v as Answers['users'])}
            />
            <Choice
              legend="How many sites or branches?"
              name="sites"
              options={SITE_OPTIONS}
              selected={[answers.sites]}
              onChange={([v]) => set('sites', v as Answers['sites'])}
            />
            <Choice
              legend="What must it connect to?"
              name="connections"
              multiple
              options={CONNECTION_OPTIONS}
              selected={answers.connections}
              onChange={(v) => set('connections', v as Answers['connections'])}
            />
            <Choice
              legend="Are there old records to move in?"
              name="records"
              options={RECORD_OPTIONS}
              selected={[answers.records]}
              onChange={([v]) => set('records', v as Answers['records'])}
            />
          </>
        )}
      </form>

      <div className={`${cardClasses} lg:col-span-5`}>
        <div role="group" aria-label="Currency" className="flex flex-wrap gap-2">
          {(
            [
              ['TZS', 'Shillings (TZS)'],
              ['USD', 'US dollars'],
            ] as const
          ).map(([code, label]) => (
            <button
              key={code}
              type="button"
              aria-pressed={currency === code}
              disabled={code === 'USD' && !dollarsAllowed}
              onClick={() => setChosenCurrency(code)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${
                currency === code
                  ? 'border-brown-950 bg-brown-950 text-white'
                  : 'border-brown-900/15 text-brown-700 enabled:hover:border-brown-900/30'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-brown-500">
          {dollarsAllowed
            ? `Converted at TZS ${PRICING.rate.toLocaleString('en-US')} to the dollar, ${PRICING.rateDate}.`
            : 'Prices for companies in Tanzania are shown in shillings.'}
        </p>

        <p
          role="status"
          aria-atomic="true"
          className={
            result
              ? 'mt-6 text-3xl font-semibold tracking-[-0.04em] text-brown-950 sm:text-4xl'
              : 'mt-6 text-lg text-brown-700'
          }
        >
          {range}
        </p>

        {result && (
          <>
            <p className="mt-3 text-brown-700">
              Usual time from signing to handover:{' '}
              <strong className="text-brown-950">{usualTime(answers.size, result.low)}</strong>
            </p>

            <dl className="mt-6 divide-y divide-brown-900/10 border-y border-brown-900/10 text-sm">
              {(full
                ? lines.map((line) => [line.label, formatLine(line.usd, currency)])
                : [
                    'Connects tools you already use',
                    'Testing with your real work',
                    'Short training, done online',
                  ].map((label) => [label, 'Included'])
              ).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-brown-600">{label}</dt>
                  <dd className="whitespace-nowrap font-medium text-brown-900">{value}</dd>
                </div>
              ))}
            </dl>
            {full && (
              <p className="mt-2 text-xs text-brown-500">
                The parts make up the lower figure. Rounding can cause small differences.
              </p>
            )}

            <p className="mt-5 text-sm leading-relaxed text-brown-600">
              {full
                ? 'This is an estimate before tax, not a quote. A free one-hour discovery session and brief narrow it down, and the contract fixes the price.'
                : 'This is an estimate before tax, not a quote. Describe the task to us in writing and we reply with a fixed quote.'}
            </p>

            <Button to={`/quote?${answersToQuery(answers)}`} size="lg" className="mt-6 w-full">
              {full ? 'Request a discovery session' : 'Ask for a fixed quote'}
              <ArrowRight size={18} />
            </Button>
          </>
        )}

        <h2 className="mt-8 text-lg text-brown-950">What is included</h2>
        <ul className="mt-4 space-y-2.5">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-brown-700">
              <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-yellow-500/20 text-yellow-800">
                <Check size={11} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Estimator;
