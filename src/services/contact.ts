/**
 * Contact delivery abstraction.
 *
 * In local / placeholder mode nothing is transmitted — the form clearly tells
 * the visitor that delivery integration activates at deployment. To enable real
 * delivery later, set the relevant env vars (see .env.example) and the matching
 * provider branch is used automatically. No keys are required to build or run.
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactResult =
  | { status: 'sent'; provider: 'formspree' | 'emailjs' }
  | { status: 'prepared'; provider: 'placeholder' };

const env = import.meta.env;
const FORMSPREE = env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const EMAILJS_SERVICE = env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE = env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC = env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export function isDeliveryConfigured(): boolean {
  return Boolean(FORMSPREE || (EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_PUBLIC));
}

export const PLACEHOLDER_NOTICE =
  'Message prepared. Email delivery integration will be activated during deployment.';

async function sendViaFormspree(payload: ContactPayload): Promise<ContactResult> {
  const res = await fetch(FORMSPREE as string, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
  return { status: 'sent', provider: 'formspree' };
}

async function sendViaEmailJS(payload: ContactPayload): Promise<ContactResult> {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE,
      template_id: EMAILJS_TEMPLATE,
      user_id: EMAILJS_PUBLIC,
      template_params: {
        from_name: payload.name,
        reply_to: payload.email,
        subject: payload.subject,
        message: payload.message,
      },
    }),
  });
  if (!res.ok) throw new Error(`EmailJS responded ${res.status}`);
  return { status: 'sent', provider: 'emailjs' };
}

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  if (FORMSPREE) return sendViaFormspree(payload);
  if (EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_PUBLIC) return sendViaEmailJS(payload);

  // Placeholder mode — simulate a short async without claiming delivery.
  await new Promise((r) => setTimeout(r, 900));
  return { status: 'prepared', provider: 'placeholder' };
}
