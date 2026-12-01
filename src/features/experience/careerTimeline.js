const MONTHS = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function parseMonthYear(label) {
  const match = /^([A-Za-z]{3})\s+(\d{4})$/.exec(String(label || '').trim());
  if (!match) return Number.NaN;
  const month = MONTHS[match[1]];
  if (month === undefined) return Number.NaN;
  return Date.UTC(Number(match[2]), month, 1);
}

// Dates already supplied by portfolio.js determine the career bars; no invented tenure counts.
export const careerRange = (item) => {
  if (item.timeline === false || !item.dates) return null;
  const [from, to] = item.dates.split(' - ');
  const start = parseMonthYear(from);
  const max = Date.now();
  const end = to === 'Present' ? max : parseMonthYear(to);
  const min = parseMonthYear('Nov 2019');
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start || max <= min) return null;
  const left = Math.min(100, Math.max(0, (100 * (start - min)) / (max - min)));
  const width = Math.min(Math.max(2, 100 - left), Math.max(2, (100 * (end - start)) / (max - min)));
  return {
    left: `${left}%`,
    width: `${width}%`,
  };
};
