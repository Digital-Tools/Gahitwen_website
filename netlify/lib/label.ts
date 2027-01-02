// Sorts a request for the team. A person makes the final decision: nothing is
// rejected automatically.

export type RequestLabel = 'Discovery session' | 'Fixed quote' | 'Review';

export const labelRequest = (r: {
  need?: string;
  employees?: string;
  canJoin?: string;
  budget?: string;
}): RequestLabel => {
  const is = (value: string | undefined, ...allowed: string[]) => allowed.includes(value ?? '');

  if (
    r.need === 'full' &&
    is(r.employees, 'from50to200', 'over200') &&
    r.canJoin === 'yes' &&
    is(r.budget, 'b51to170', 'over170')
  ) {
    return 'Discovery session';
  }
  if (
    is(r.need, 'one', 'two', 'threeToFive') &&
    is(r.budget, 'b5to20', 'b20to51', 'b51to170', 'over170')
  ) {
    return 'Fixed quote';
  }
  return 'Review';
};
