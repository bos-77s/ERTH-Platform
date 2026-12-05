import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function validEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ message: "تم استلام الطلب." });
    const { fullName, email, phone, city, track, motivation, consent } = body;
    if (![fullName,email,phone,city,track,motivation].every(v => typeof v === "string" && v.trim())) return NextResponse.json({ error: "يرجى تعبئة جميع الحقول المطلوبة." }, { status: 400 });
    if (fullName.length > 100 || email.length > 254 || phone.length > 30 || city.length > 80 || motivation.length > 1500 || !validEmail(email)) return NextResponse.json({ error: "تحقق من البيانات المدخلة." }, { status: 400 });
    if (!["الأكاديمي","المجتمعي","كلاهما"].includes(track) || motivation.trim().length < 20 || consent !== "yes") return NextResponse.json({ error: "يرجى مراجعة إجاباتك والموافقة على سياسة الخصوصية." }, { status: 400 });
    const { data, error } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { autoRefreshToken: false, persistSession: false } })
      .from("join_applications").insert({ full_name: fullName.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), city: city.trim(), track, motivation: motivation.trim(), status: "pending" }).select("id").single();
    if (error) throw error;
    return NextResponse.json({ message: "وصل طلبك بنجاح. شكرًا لاهتمامك بإرث.", reference: data.id });
  } catch (error) {
    console.error("Join submission failed:", error);
    return NextResponse.json({ error: "استقبال الطلبات غير مفعّل بعد. يرجى المحاولة لاحقًا أو التواصل عبر البريد الإلكتروني." }, { status: 503 });
  }
}
