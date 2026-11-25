import {
  assistantIntents,
  type AssistantIntent,
  type AssistantIntentId,
} from "./chatbotKnowledge";

export interface IntentMatch {
  intent: AssistantIntent;
  score: number;
}

export const MAX_QUESTION_LENGTH = 1000;

export function normalizeQuestion(question: string): string {
  return question
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function includesPhrase(question: string, phrase: string): boolean {
  const normalizedPhrase = normalizeQuestion(phrase);
  return (
    normalizedPhrase.length > 0 &&
    ` ${question} `.includes(` ${normalizedPhrase} `)
  );
}

export function scoreIntent(question: string, intent: AssistantIntent): number {
  const normalizedQuestion = normalizeQuestion(question);
  if (!normalizedQuestion) return 0;

  let score = 0;
  for (const phrase of intent.phrases) {
    if (includesPhrase(normalizedQuestion, phrase)) {
      score += 4 + Math.min(normalizeQuestion(phrase).split(" ").length, 4);
    }
  }

  for (const keyword of intent.keywords) {
    const normalizedKeyword = normalizeQuestion(keyword);
    if (
      normalizedKeyword &&
      includesPhrase(normalizedQuestion, normalizedKeyword)
    ) {
      score += normalizedKeyword.includes(" ") ? 2 : 1;
    }
  }

  return score;
}

export function matchIntent(question: string): IntentMatch | null {
  const normalizedQuestion = normalizeQuestion(question);
  if (!normalizedQuestion || normalizedQuestion.length > MAX_QUESTION_LENGTH) {
    return null;
  }

  const ranked = assistantIntents
    .map((intent) => ({
      intent,
      score: scoreIntent(normalizedQuestion, intent),
    }))
    .filter((match) => match.score > 0)
    .sort((left, right) => right.score - left.score);

  if (ranked.length === 0) return null;
  if (ranked.length > 1 && ranked[0].score === ranked[1].score) return null;

  return ranked[0];
}

export function isFollowUpQuestion(question: string): boolean {
  const normalized = normalizeQuestion(question);
  return [
    "what about",
    "how about",
    "tell me more",
    "and its",
    "and it",
    "what does it",
    "what is its",
    "which database",
    "what database",
    "what technologies",
    "what features",
    "is it",
  ].some((phrase) => includesPhrase(normalized, phrase));
}

export function isProjectIntent(
  intentId: AssistantIntentId | null | undefined,
): intentId is "suschool" | "gleynr" {
  return intentId === "suschool" || intentId === "gleynr";
}
