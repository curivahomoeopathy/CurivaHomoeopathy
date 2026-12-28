import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HomoeopathicFlashcards, validateFlashcardDeck } from '../src/data/flashcards_data';

test('the built-in deck is populated and has unique stable IDs', () => {
  assert.ok(HomoeopathicFlashcards.length >= 100);
  const ids = HomoeopathicFlashcards.map(card => card.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('all built-in cards satisfy the normalized JSON schema fields', () => {
  for (const card of HomoeopathicFlashcards) {
    assert.ok(card.front.trim());
    assert.ok(card.back.trim());
    assert.ok(card.remedyOrTopic.trim());
    assert.ok(card.category.trim());
    assert.ok(['unrated', 'easy', 'medium', 'hard'].includes(card.difficulty));
    assert.ok(card.syllabusCode === null || typeof card.syllabusCode === 'string');
    assert.ok(card.reviewDueAt === null || !Number.isNaN(Date.parse(card.reviewDueAt)));
    assert.equal(card.term, card.front);
    assert.equal(card.definition, card.back);
  }
});

test('the validator rejects duplicate IDs and malformed review dates', () => {
  const sample = {
    id: 'card-one',
    front: 'What is the proving source?',
    back: 'A remedy proving record.',
    remedyOrTopic: 'Materia Medica',
    category: 'Materia Medica',
    difficulty: 'unrated',
    syllabusCode: null,
    reviewDueAt: null,
    clinicalSignificance: '',
  };
  assert.throws(() => validateFlashcardDeck([sample, sample]), /Duplicate flashcard id/);
  assert.throws(() => validateFlashcardDeck([{ ...sample, reviewDueAt: 'not-a-date' }]), /invalid reviewDueAt/);
});
