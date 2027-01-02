import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import TurnstileWidget from '../ui/TurnstileWidget';
import Button from '../ui/Button';
import {
  COUNTRY_OPTIONS,
  SIZE_OPTIONS,
  answersFromQuery,
  answersToQuery,
} from '../../lib/pricing';
import {
  BUDGET_OPTIONS,
  EMPLOYEE_OPTIONS,
  JOIN_OPTIONS,
  NEED_OPTIONS,
  TIMING_OPTIONS,
  type RequestDetails,
} from '../../lib/request';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

const inputClasses =
  'block w-full rounded-xl border border-brown-900/15 bg-white px-4 py-3 text-brown-950 placeholder:text-brown-400 transition-shadow focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/20';
const labelClasses = 'mb-1.5 block text-sm font-medium text-brown-800';
const cardClasses = 'rounded-3xl border border-brown-900/10 bg-white p-6 shadow-card md:p-8';
const legendClasses = 'px-2 text-lg font-semibold tracking-tight text-brown-950';

type Change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;

type FieldProps = {
  name: keyof RequestDetails;
  label: string;
  value: string;
  onChange: Change;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  rows?: number;
  options?: Record<string, string>;
  wide?: boolean;
};

const Field = ({ name, label, options, rows, optional, wide, type = 'text', ...props }: FieldProps) => {
  const shared = { id: name, name, required: !optional, className: inputClasses, ...props };
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <label htmlFor={name} className={labelClasses}>
        {label}
        {optional && <span className="font-normal text-brown-500"> (optional)</span>}
      </label>
      {options ? (
        <select {...shared}>
          <option value="">Choose one</option>
          {Object.entries(options).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...shared} rows={rows} />
      ) : (
        <input {...shared} type={type} />
      )}
    </div>
  );
};

const QuoteForm = () => {
  const [formStartedAt] = useState(() => Date.now());
  const [searchParams] = useSearchParams();
  const fromEstimator = answersFromQuery(searchParams);

  const [details, setDetails] = useState<RequestDetails>(() => ({
    company: '',
    website: '',
    location:
      fromEstimator && fromEstimator.country !== 'other' ? COUNTRY_OPTIONS[fromEstimator.country] : '',
    name: '',
    role: '',
    email: '',
    employees: '',
    need: fromEstimator?.size ?? '',
    problem: '',
    currentTools: '',
    approver: '',
    canJoin: '',
    timing: '',
    budget: '',
  }));

  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketRef, setTicketRef] = useState('');

  const onVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const onChange: Change = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const field = (name: keyof RequestDetails) => ({ name, value: details[name], onChange });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg('Please complete the verification challenge, then try again.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/submit-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          details,
          estimate: fromEstimator ? answersToQuery(fromEstimator) : undefined,
          turnstileToken,
          formStartedAt,
          companyWebsite,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Request failed. Please try again.');
      }
      setTicketRef(data.ticketRef);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or email info@gahitwen.com.',
      );
      // Tokens are single-use: reset Turnstile after a failed attempt.
      setTurnstileToken('');
      setTurnstileKey((prev) => prev + 1);
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketRef) {
    return (
      <div
        role="status"
        className="mx-auto max-w-2xl rounded-3xl border border-brown-900/10 bg-white p-8 text-center shadow-lift md:p-12"
      >
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 size={36} />
        </div>
        <p className="mb-4 text-xl text-brown-900">
          Thank you. We read every request ourselves and will reply by email.
        </p>
        <p className="mb-6 text-sm text-brown-500">
          Reference <span className="font-mono font-semibold text-brown-900">{ticketRef}</span>
        </p>
        <Button to="/" variant="outline">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={handleSubmit} className="space-y-8">
        {fromEstimator && (
          <p className="rounded-2xl border border-yellow-500/40 bg-yellow-50 px-5 py-4 text-sm text-brown-800">
            Your price estimator answers ({SIZE_OPTIONS[fromEstimator.size].toLowerCase()}) will be sent
            with this request.{' '}
            <Link to={`/pricing?${answersToQuery(fromEstimator)}`} className="font-medium underline">
              Change them
            </Link>
          </p>
        )}

        <fieldset className={cardClasses}>
          <legend className={legendClasses}>Your company</legend>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field {...field('company')} label="Company name" autoComplete="organization" />
            <Field {...field('website')} label="Website" optional autoComplete="url" />
            <Field {...field('location')} label="Location (town and country)" />
            <Field {...field('employees')} label="Number of employees" options={EMPLOYEE_OPTIONS} />
          </div>
        </fieldset>

        <fieldset className={cardClasses}>
          <legend className={legendClasses}>About you</legend>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field {...field('name')} label="Your name" autoComplete="name" />
            <Field {...field('role')} label="Your role" autoComplete="organization-title" />
            <Field {...field('email')} label="Work email" type="email" autoComplete="email" wide />
          </div>
        </fieldset>

        <fieldset className={cardClasses}>
          <legend className={legendClasses}>The problem</legend>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field {...field('need')} label="What do you need?" options={NEED_OPTIONS} wide />
            <Field
              {...field('problem')}
              label="What is going wrong, and what is it costing you?"
              rows={5}
              wide
            />
            <Field {...field('currentTools')} label="What do you use today?" rows={3} optional wide />
            <Field {...field('approver')} label="Who approves a project like this?" optional />
            <Field {...field('canJoin')} label="Can they join a session?" options={JOIN_OPTIONS} />
            <Field {...field('timing')} label="When do you need it solved?" options={TIMING_OPTIONS} />
            <Field {...field('budget')} label="Budget range" options={BUDGET_OPTIONS} />
          </div>

          {/* Honeypot — hidden from humans, often filled by bots */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">Company website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <div className="mt-6">
            {TURNSTILE_SITE_KEY ? (
              <TurnstileWidget
                resetKey={turnstileKey}
                sitekey={TURNSTILE_SITE_KEY}
                onVerify={onVerify}
                theme="light"
              />
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
                <ShieldAlert size={16} />
                Verification is not configured. Set VITE_TURNSTILE_SITE_KEY in your environment.
              </div>
            )}
          </div>

          <div className="mt-6">
            <Button
              type="submit"
              disabled={submitting || (!!TURNSTILE_SITE_KEY && !turnstileToken)}
              className="flex w-full items-center justify-center"
            >
              {submitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Sending request...
                </>
              ) : (
                <>
                  <Send size={20} /> Send request
                </>
              )}
            </Button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {errorMsg}
            </div>
          )}
        </fieldset>
      </form>
    </div>
  );
};

export default QuoteForm;
