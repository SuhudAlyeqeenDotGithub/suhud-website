import {
  assistantFallback,
  assistantIntents,
  assistantLongQuestionReply,
  assistantWelcomeSuggestions,
  chatbotKnowledge,
  type AssistantIntentId,
} from "./chatbotKnowledge";
import {
  isFollowUpQuestion,
  isProjectIntent,
  matchIntent,
  MAX_QUESTION_LENGTH,
  normalizeQuestion,
} from "./chatbotMatcher";

export interface AssistantReply {
  answer: string;
  intentId: AssistantIntentId | null;
  suggestions: readonly string[];
}

const fallbackReply = (
  intentId: AssistantIntentId | null = null,
): AssistantReply => ({
  answer: assistantFallback,
  intentId,
  suggestions: assistantWelcomeSuggestions,
});

function includesAny(question: string, terms: readonly string[]): boolean {
  const normalized = normalizeQuestion(question);
  return terms.some((term) => {
    const normalizedTerm = normalizeQuestion(term);
    return ` ${normalized} `.includes(` ${normalizedTerm} `);
  });
}

function getProjectFollowUp(
  question: string,
  previousIntent: AssistantIntentId | null | undefined,
): AssistantReply | null {
  if (!isProjectIntent(previousIntent) || !isFollowUpQuestion(question)) {
    return null;
  }

  const project = chatbotKnowledge.projects.saas.find(
    (item) => item.name.toLowerCase() === previousIntent,
  );
  if (!project) return null;

  let answer = project.description;
  if (includesAny(question, ["database", "databases", "data store"])) {
    const databaseTechnologies = project.technologies.filter((technology) =>
      ["MongoDB", "PostgreSQL", "SQLAlchemy", "Alembic"].includes(technology),
    );
    answer = databaseTechnologies.length
      ? `${project.name} lists ${databaseTechnologies.join(", ")} in its technology stack. ${project.statusNote}`
      : `${project.name}'s portfolio entry does not list a database technology. ${project.statusNote}`;
  } else if (
    includesAny(question, [
      "technology",
      "technologies",
      "tech stack",
      "framework",
    ])
  ) {
    answer = `${project.name}'s listed stack is ${project.technologies.join(", ")}. ${project.statusNote}`;
  } else if (
    includesAny(question, [
      "status",
      "launched",
      "complete",
      "implemented",
      "development",
    ])
  ) {
    answer = project.statusNote;
  } else {
    const relevantHighlights = project.highlights.filter((highlight) => {
      const highlightWords = normalizeQuestion(highlight);
      return normalizeQuestion(question)
        .split(" ")
        .some((word) => word.length > 3 && highlightWords.includes(word));
    });
    answer = relevantHighlights.length
      ? relevantHighlights.join(" ")
      : `${project.description} ${project.highlights.join(" ")} ${project.statusNote}`;
  }

  return {
    answer,
    intentId: previousIntent,
    suggestions: [
      `What technologies does ${project.name} use?`,
      `What is ${project.name}'s current development status?`,
    ],
  };
}

function contactAnswer(question: string): string {
  const normalized = normalizeQuestion(question);
  const links = chatbotKnowledge.contact;
  if (normalized.includes("github")) {
    return `GitHub: ${links.find((link) => link.icon === "github")?.href}`;
  }
  if (normalized.includes("linkedin")) {
    return `LinkedIn: ${links.find((link) => link.icon === "linkedin")?.href}`;
  }
  if (normalized.includes("email")) {
    return `Email: ${links.find((link) => link.icon === "email")?.href.replace("mailto:", "")}`;
  }

  return `You can email Suhud at ${links.find((link) => link.icon === "email")?.href.replace("mailto:", "")}, or connect through LinkedIn (${links.find((link) => link.icon === "linkedin")?.href}) and GitHub (${links.find((link) => link.icon === "github")?.href}).`;
}

export function getAssistantReply(
  rawQuestion: string,
  previousIntent: AssistantIntentId | null = null,
): AssistantReply {
  const question = rawQuestion.trim();
  if (!question) {
    return {
      answer:
        "Please enter a question about Suhud, his experience or his projects.",
      intentId: previousIntent,
      suggestions: assistantWelcomeSuggestions,
    };
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    return {
      answer: assistantLongQuestionReply,
      intentId: previousIntent,
      suggestions: assistantWelcomeSuggestions,
    };
  }

  const followUp = getProjectFollowUp(question, previousIntent);
  if (followUp) return followUp;

  const match = matchIntent(question);
  if (!match) return fallbackReply(previousIntent);

  return {
    answer:
      match.intent.id === "contact"
        ? contactAnswer(question)
        : match.intent.answer,
    intentId: match.intent.id,
    suggestions: match.intent.suggestions,
  };
}

export function getIntentAnswer(
  intentId: AssistantIntentId,
): string | undefined {
  return assistantIntents.find((intent) => intent.id === intentId)?.answer;
}
