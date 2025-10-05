import { NextResponse } from "next/server";
import { saveSubmission } from "@/server/storage/saveSubmission";
import { sendEmail } from "@/server/email/sendEmail";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = (body?.name || body?.fullName || "").trim();
    const email = (body?.email || "").trim();
    const phone = (body?.phone || "").trim();
    const productDetails = (
      body?.productDetails ||
      body?.products ||
      ""
    ).trim();
    const offer = (body?.offer || body?.campaign || "Free Amazon Audit").trim();
    const subject = (body?.subject || `${offer} Request`).trim();
    const message = (body?.message || "").trim();

    if (!name || !email || (!message && !productDetails)) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: name, email, (message or productDetails)",
        },
        { status: 400 }
      );
    }

    const saved = await saveSubmission({
      name,
      email,
      phone,
      productDetails,
      offer,
      subject,
      message,
    });

    const lines = [
      `Offer: ${offer}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      productDetails ? `Products: ${productDetails}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);

    await sendEmail({
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || "",
      from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER || "",
      subject: subject,
      text: lines.join("\n"),
      html: lines
        .map((l) => `<p>${String(l).replace(/\n/g, "<br/>")}</p>`)
        .join(""),
    });

    return NextResponse.json({ ok: true, submission: saved }, { status: 200 });
  } catch (error: any) {
    console.error("/api/contact POST error", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
