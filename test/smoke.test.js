// Baseline smoke test — proves the repo skeleton loads before the hive adds the feature.
// The hive's bees add the real engine + renderer/CLI tests alongside this one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);

test('package.json declares the node:test runner', () => {
  const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.scripts.test, 'node --test');
});

test('budget.sample.json is a valid budget file', () => {
  const budget = JSON.parse(readFileSync(new URL('budget.sample.json', root), 'utf8'));
  assert.equal(typeof budget.targetUsd, 'number');
  assert.ok(Array.isArray(budget.lineItems) && budget.lineItems.length > 0);
  for (const item of budget.lineItems) {
    assert.equal(typeof item.category, 'string');
    assert.equal(typeof item.amountUsd, 'number');
  }
  // The sample is intentionally over the $45k target (drives the over-budget beat).
  const total = budget.lineItems.reduce((s, i) => s + i.amountUsd, 0);
  assert.ok(total > budget.targetUsd, 'sample budget should exceed the target');
});
