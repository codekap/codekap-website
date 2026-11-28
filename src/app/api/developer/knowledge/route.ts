import { NextRequest, NextResponse } from "next/server";
import { KnowledgeStore } from "@/lib/knowledge-store";

const DEVELOPER_SECRET = process.env.DEVELOPER_SECRET || "codekap_developer_secret";

function isAuthorized(req: NextRequest): boolean {
  const authHeader = req.headers.get("x-developer-secret");
  if (authHeader === DEVELOPER_SECRET) return true;
  
  const { searchParams } = new URL(req.url);
  return searchParams.get("secret") === DEVELOPER_SECRET;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const unanswered = KnowledgeStore.getUnansweredQuestions();
    const approved = KnowledgeStore.getApprovedAnswers();

    return NextResponse.json({
      success: true,
      unanswered,
      approved
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action } = body;

    if (action === "approve") {
      const { id, answer, category, keywords } = body;
      if (!id || !answer) {
        return NextResponse.json({ error: "Missing required fields for approval" }, { status: 400 });
      }
      const success = KnowledgeStore.approveAnswer(id, answer, category || "general", keywords || []);
      return NextResponse.json({ success });
    }

    if (action === "delete_unanswered") {
      const { id } = body;
      if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
      const success = KnowledgeStore.deleteUnansweredQuestion(id);
      return NextResponse.json({ success });
    }

    if (action === "delete_approved") {
      const { id } = body;
      if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
      const success = KnowledgeStore.deleteApprovedAnswer(id);
      return NextResponse.json({ success });
    }

    if (action === "add_approved") {
      const { question, answer, category, keywords } = body;
      if (!question || !answer) {
        return NextResponse.json({ error: "Missing question or answer" }, { status: 400 });
      }
      KnowledgeStore.saveApprovedAnswer(question, answer, category || "general", keywords || []);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action parameter" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
