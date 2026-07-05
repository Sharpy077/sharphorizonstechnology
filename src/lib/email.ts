import { Resend } from "resend";

let resendClient: Resend | null = null;

function resend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

const FROM = process.env.EMAIL_FROM ?? "Sharp Horizons <hello@sharphorizons.tech>";

export async function sendEmail(input: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean; error?: string }> {
  const client = resend();
  if (!client) {
    console.warn(`Email not sent (RESEND_API_KEY missing): ${input.subject} -> ${input.to}`);
    return { sent: false, error: "email-not-configured" };
  }
  try {
    await client.emails.send({
      from: FROM,
      to: input.to,
      subject: input.subject,
      html: input.html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Email send failed", err);
    return { sent: false, error: String(err) };
  }
}
