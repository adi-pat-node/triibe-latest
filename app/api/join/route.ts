import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, roles, whyTriibe, socialsFeedback } = body;

    if (!name?.trim() || !email?.trim() || !Array.isArray(roles) || roles.length === 0) {
      return NextResponse.json(
        { error: "Please fill out your name, email, and at least one role." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.JOIN_FORM_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("Missing JOIN_FORM_WEBHOOK_URL environment variable");
      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        roles,
        whyTriibe: whyTriibe?.trim() || "",
        socialsFeedback: socialsFeedback?.trim() || "",
      }),
    });

    if (!res.ok) {
      throw new Error(`Webhook responded with status ${res.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Join form submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}