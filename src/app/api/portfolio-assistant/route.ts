import OpenAI from "openai";
import responseInfo from "@/Al_Yeqeen_Bot_Assistant/ResponseInformation";

export const runtime = "nodejs";

const maxQuestionLength = 1200;

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "The assistant is not configured." },
      { status: 503 },
    );
  }

  let question: unknown;
  try {
    const body = await request.json();
    question = body?.question;
  } catch {
    return Response.json(
      { error: "A valid question is required." },
      { status: 400 },
    );
  }

  if (
    typeof question !== "string" ||
    !question.trim() ||
    question.length > maxQuestionLength
  ) {
    return Response.json(
      { error: "Enter a question of 1,200 characters or fewer." },
      { status: 400 },
    );
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "developer", content: responseInfo },
        { role: "user", content: question.trim() },
      ],
      max_tokens: 300,
      temperature: 0.3,
    });
    const answer = completion.choices[0]?.message?.content?.trim();
    return Response.json({
      answer: answer || "I do not have a verified answer to that question.",
    });
  } catch (error) {
    console.error("Portfolio assistant request failed:", error);
    return Response.json(
      { error: "The assistant is temporarily unavailable." },
      { status: 502 },
    );
  }
}
