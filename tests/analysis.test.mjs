import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeText } from '../src/analysis.js';

test('flight requests classify correctly and do not duplicate month names as locations', () => {
  const result = analyzeText('I want to book a flight from Delhi to Mumbai on 25 December.');
  assert.equal(result.intent.key, 'book_flight');
  assert.ok(result.intent.confidence >= 0.5);
  assert.deepEqual(result.entities, [
    { text: '25 December', label: 'DATE' },
    { text: 'Delhi', label: 'GPE / PROPER' },
    { text: 'Mumbai', label: 'GPE / PROPER' },
  ]);
});

test('technical support and negative sentiment are detected', () => {
  const result = analyzeText('My application is not working and I keep seeing an error when I try to log in.');
  assert.equal(result.intent.key, 'technical_support');
  assert.equal(result.sentiment.label, 'Negative');
  assert.ok(result.keywords.some((keyword) => keyword.text === 'application'));
});

test('unknown text is handled without forcing a supported intent', () => {
  const result = analyzeText('The blue moon is above the quiet garden.');
  assert.equal(result.intent.key, 'unknown');
  assert.equal(result.intent.label, 'Unknown intent');
  assert.equal(result.intent.confidence, 0.34);
});
