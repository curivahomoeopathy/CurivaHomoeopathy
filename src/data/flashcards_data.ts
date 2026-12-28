import rawFlashcardDeck from './flashcards_data.json';

export type FlashcardCategory =
  | 'Materia Medica'
  | 'Philosophy & Organon'
  | 'Repertory'
  | 'Pharmacy';

export type FlashcardDifficulty = 'unrated' | 'easy' | 'medium' | 'hard';

export interface NormalizedFlashcard {
  id: string;
  front: string;
  back: string;
  clinicalSignificance: string;
  remedyOrTopic: string;
  syllabusCode: string | null;
  difficulty: FlashcardDifficulty;
  reviewDueAt: string | null;
  category: FlashcardCategory;
}

/** Backward-compatible view model while the JSON deck remains the single source of truth. */
export interface Flashcard extends NormalizedFlashcard {
  term: string;
  subType: FlashcardCategory;
  definition: string;
}

const categories = new Set<FlashcardCategory>([
  'Materia Medica',
  'Philosophy & Organon',
  'Repertory',
  'Pharmacy',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateFlashcardDeck(input: unknown): Flashcard[] {
  if (!Array.isArray(input)) throw new Error('Flashcard deck must be an array.');

  const ids = new Set<string>();
  return input.map((value, index) => {
    if (!isRecord(value)) throw new Error(`Flashcard ${index + 1} must be an object.`);
    const card = value;
    const requiredText = ['id', 'front', 'back', 'remedyOrTopic', 'category', 'difficulty'] as const;
    for (const field of requiredText) {
      if (typeof card[field] !== 'string' || !card[field].trim()) {
        throw new Error(`Flashcard ${index + 1} has an invalid ${field}.`);
      }
    }
    if (!categories.has(card.category as FlashcardCategory)) {
      throw new Error(`Flashcard ${index + 1} has an unsupported category.`);
    }
    if (!['unrated', 'easy', 'medium', 'hard'].includes(String(card.difficulty))) {
      throw new Error(`Flashcard ${index + 1} has an unsupported difficulty.`);
    }
    if (ids.has(card.id as string)) throw new Error(`Duplicate flashcard id: ${card.id}`);
    ids.add(card.id as string);

    const syllabusCode = card.syllabusCode;
    const reviewDueAt = card.reviewDueAt;
    if (syllabusCode !== null && typeof syllabusCode !== 'string') {
      throw new Error(`Flashcard ${index + 1} has an invalid syllabusCode.`);
    }
    if (reviewDueAt !== null && (typeof reviewDueAt !== 'string' || Number.isNaN(Date.parse(reviewDueAt)))) {
      throw new Error(`Flashcard ${index + 1} has an invalid reviewDueAt.`);
    }

    const normalized: NormalizedFlashcard = {
      id: card.id as string,
      front: card.front as string,
      back: card.back as string,
      clinicalSignificance: typeof card.clinicalSignificance === 'string' ? card.clinicalSignificance : '',
      remedyOrTopic: card.remedyOrTopic as string,
      syllabusCode: syllabusCode as string | null,
      difficulty: card.difficulty as FlashcardDifficulty,
      reviewDueAt: reviewDueAt as string | null,
      category: card.category as FlashcardCategory,
    };
    return {
      ...normalized,
      term: normalized.front,
      subType: normalized.category,
      definition: normalized.back,
    };
  });
}

export const HomoeopathicFlashcards = validateFlashcardDeck(rawFlashcardDeck);
