// Working periods only. The break between them is not shown and not counted.
// End is exclusive: the first period runs Nov 2022 up to (not including) Nov 2023.
const PERIODS = [
  { start: new Date(2022, 10, 1), end: new Date(2023, 10, 1) }, // Nov 2022 – Oct 2023
  { start: new Date(2024, 7, 1), end: null }, // Aug 2024 – present
];

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

// Total years worked, rounded down to one decimal (3.41 -> 3.4), so it never shows more than was earned.
export function getExperienceYears(now = new Date()) {
  const totalMs = PERIODS.reduce((sum, { start, end }) => {
    const stop = end ?? now;
    return sum + Math.max(0, stop - start);
  }, 0);
  return Math.floor((totalMs / MS_PER_YEAR) * 10) / 10;
}
