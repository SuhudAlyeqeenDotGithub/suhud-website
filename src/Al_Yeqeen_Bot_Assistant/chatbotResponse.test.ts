import assert from "node:assert/strict";
import test from "node:test";
import { getAssistantReply } from "./chatbotResponse";
import { matchIntent } from "./chatbotMatcher";

test("recognises identity questions with different wording", () => {
  assert.equal(matchIntent("Who is Suhud?")?.intent.id, "background");
  assert.equal(
    matchIntent("Tell me about his background")?.intent.id,
    "background",
  );
});

test("selects the most relevant intent for a multi-keyword question", () => {
  assert.equal(
    matchIntent("Which backend frameworks does he use with Python?")?.intent.id,
    "backend-skills",
  );
});

test("returns a useful fallback for unsupported questions", () => {
  const reply = getAssistantReply("What is Suhud's favourite film?");
  assert.match(reply.answer, /don't have that information/i);
  assert.ok(reply.suggestions.length > 0);
});

test("handles empty and overlong messages locally", () => {
  assert.match(getAssistantReply("   ").answer, /enter a question/i);
  assert.match(getAssistantReply("x".repeat(1001)).answer, /shorten it/i);
});

test("answers a project-specific database follow-up in context", () => {
  const firstReply = getAssistantReply("What is SuSchool?");
  const followUp = getAssistantReply(
    "Which database does it use?",
    firstReply.intentId,
  );

  assert.equal(followUp.intentId, "suschool");
  assert.match(followUp.answer, /MongoDB/);
});

test("keeps project status explicit in local answers", () => {
  const reply = getAssistantReply("Tell me about Gleynr");
  assert.match(reply.answer, /in[- ]development|active development/i);
  assert.match(reply.answer, /not.*launched|not presented as a launched/i);
});

test("does not return contact details beyond the published profile links", () => {
  const reply = getAssistantReply("How can I contact him?");
  assert.match(reply.answer, /alyekeeniy@gmail\.com/);
  assert.match(reply.answer, /linkedin\.com/);
  assert.doesNotMatch(reply.answer, /07840|whatsapp/i);
});

test("recognises frontend and backend skill questions", () => {
  assert.equal(
    matchIntent("Does he have experience with React and Next.js?")?.intent.id,
    "frontend-skills",
  );
  assert.equal(
    matchIntent("What backend frameworks does he use?")?.intent.id,
    "backend-skills",
  );
});

test("answers professional experience, analytics and automation questions", () => {
  assert.equal(
    matchIntent("Tell me about his work at Principle Cleaning Services")?.intent
      .id,
    "professional-experience",
  );
  assert.equal(
    matchIntent("What analytics systems has he built?")?.intent.id,
    "analytics-case-study",
  );
  assert.equal(
    matchIntent("What automation work has he done?")?.intent.id,
    "automation",
  );
});

test("recognises project comparisons and current development status", () => {
  assert.equal(
    matchIntent("What is the difference between SuSchool and Gleynr?")?.intent
      .id,
    "project-comparison",
  );
  assert.equal(
    matchIntent("Which projects are currently in development?")?.intent.id,
    "projects-in-development",
  );
});

test("returns the published GitHub URL for a direct profile question", () => {
  const reply = getAssistantReply("Where can I find his GitHub?");
  assert.match(reply.answer, /github\.com\/SuhudAlyeqeenDotGithub/);
});
