import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ message: "تم استلام الرسالة." });
    const { name,email,subject,message,consent } = body;
    if (![name,email,subject,message].every(v => typeof v === "string" && v.trim()) || consent !== "yes") return NextResponse.json({ error: "يرجى تعبئة الحقول والموافقة على سياسة الخصوصية." }, { status: 400 });
    if (name.length > 100 || email.length > 254 || subject.length > 160 || message.length > 2000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "تحقق من البيانات المدخلة." }, { status: 400 });
    const { error } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { autoRefreshToken: false, persistSession: false } })
      .from("contact_messages").insert({ name:name.trim(), email:email.trim().toLowerCase(), subject:subject.trim(), message:message.trim() });
    if (error) throw error;
    return NextResponse.json({ message: "وصلت رسالتك بنجاح. شكرًا لتواصلك." });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json({ error: "استقبال الرسائل غير مفعّل بعد. يمكنك التواصل عبر infor.erth@gmail.com." }, { status: 503 });
  }
}
