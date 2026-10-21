import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contrastRatio, contrastingText } from '../ui/src/utils/contrast.ts';

test('blue metric cards choose the actual text color that passes WCAG AA', () => {
  assert.ok(contrastRatio('#111', '#126ff7') < 4.5);
  assert.ok(contrastRatio('#fff', '#126ff7') >= 4.5);
  assert.equal(contrastingText('#126ff7'), '#fff');
});

test('WCAG reference ratios, shorthand and light/dark surfaces', () => {
  assert.equal(contrastRatio('#000', '#fff'), 21);
  assert.equal(contrastRatio('#fff', '#000'), 21);
  assert.equal(contrastRatio('#111', '#111111'), 1);
  assert.equal(contrastingText('#fff'), '#111');
  assert.equal(contrastingText('#000'), '#fff');
  assert.equal(contrastingText('invalid'), '#fff');
});
