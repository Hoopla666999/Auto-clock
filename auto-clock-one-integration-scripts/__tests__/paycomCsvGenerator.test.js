import { rowsToCsv } from '../src/paycomCsvGenerator';

test('rowsToCsv returns CSV string for rows', () => {
  const rows = [{ a: 1, b: 2 }, { a: 3, b: 4 }];
  const csv = rowsToCsv(rows);
  expect(csv).toContain('a,b');
  expect(csv.split('\n').length).toBe(3);
});
