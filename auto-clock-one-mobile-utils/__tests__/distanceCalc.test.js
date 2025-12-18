import { metersToKm } from '../src/distanceCalc';

test('metersToKm converts meters to kilometers', () => {
  expect(metersToKm(1500)).toBeCloseTo(1.5);
});
