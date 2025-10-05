import nodemailer from "nodemailer";

export type SendEmailOptions = {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
};

function parseBool(value: string | undefined, defaultValue: boolean): boolean {
  if (value == null) return defaultValue;
  return /^(true|1|yes)$/i.test(value);
}

export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = parseBool(process.env.SMTP_SECURE, port === 465);

  if (!host || !user || !pass) {
    console.warn("SMTP env vars are missing; skipping sendEmail");
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const data1 = await transporter.sendMail({
    to: options.to,
    from: options.from || user,
    subject: options.subject,
    text: options.text,
    html: options.html,
  });
}
