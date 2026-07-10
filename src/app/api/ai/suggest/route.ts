import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { auth } from "@/lib/auth";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title } = await request.json();

    if (!title || typeof title !== "string") {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant that generates task descriptions and priority levels. "
            + "Given a task title, respond with a JSON object containing:\n"
            + "- `description`: a short, professional description (1-2 sentences) of what the task involves\n"
            + '- `priority`: one of "LOW", "MEDIUM", or "HIGH"\n'
            + "Respond with ONLY valid JSON, no markdown, no explanation.",
        },
        {
          role: "user",
          content: `Task title: "${title}"`,
        },
      ],
      temperature: 0.3,
      max_tokens: 200,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "AI returned empty response" },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(content);

    if (!parsed.description || !parsed.priority) {
      return NextResponse.json(
        { error: "AI returned invalid format" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      description: parsed.description,
      priority: ["LOW", "MEDIUM", "HIGH"].includes(parsed.priority)
        ? parsed.priority
        : "MEDIUM",
    });
  } catch (err) {
    if (err instanceof SyntaxError) {
      return NextResponse.json(
        { error: "AI returned invalid JSON" },
        { status: 502 }
      );
    }
      const msg = err instanceof Error ? err.message : "AI suggestion failed";
      return NextResponse.json(
        { error: msg },
        { status: 500 }
      );
  }
}
