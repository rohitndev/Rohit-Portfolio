import { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { sendContactMessage, isDeliveryConfigured, PLACEHOLDER_NOTICE } from '@/services/contact';
import type { ContactPayload } from '@/services/contact';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'success' | 'prepared' | 'error';
type Field = keyof ContactPayload;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Accent emphasis matching the site's highlight language. */
function Em({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-accent">{children}</strong>;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactPayload>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const validate = (v: ContactPayload): Partial<Record<Field, string>> => {
    const e: Partial<Record<Field, string>> = {};
    if (!v.name.trim()) e.name = 'Name is required.';
    if (!v.email.trim()) e.email = 'Email is required.';
    else if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address.';
    if (!v.subject.trim()) e.subject = 'Subject is required.';
    if (v.message.trim().length < 12) e.message = 'Message should be at least 12 characters.';
    return e;
  };
  const updateField = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };
  const blur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate(values);
    setErrors(v);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(v).length > 0) return setStatus('error');
    setStatus('sending');
    try {
      const result = await sendContactMessage(values);
      setStatus(result.status === 'sent' ? 'success' : 'prepared');
    } catch {
      setStatus('error');
    }
  };
  const reset = () => { setValues({ name: '', email: '', subject: '', message: '' }); setErrors({}); setTouched({}); setStatus('idle'); };
  const done = status === 'success' || status === 'prepared';

  return (
    <SectionShell
      id="contact"
      index="13"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <span className="text-accent">intelligent</span>.
        </>
      }
      intro="For collaborations, roles or research conversations — reach out directly or send a message."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* A note of thanks — replaces the former Get-in-touch link cards. */}
        <Reveal>
          <div>
            <div className="data-label mb-4">A Note of Thanks</div>
            <div className="space-y-5">
              <p className="body-justify text-base leading-relaxed text-ink-soft">
                Thank you for visiting my portfolio. I genuinely appreciate you taking the time to learn about my
                journey, explore my work, and understand the experiences that have shaped my growth. Every project,
                achievement, and milestone featured here reflects my commitment to <Em>continuous learning</Em>,{' '}
                <Em>thoughtful problem-solving</Em>, and building solutions that create{' '}
                <Em>meaningful and lasting impact</Em>.
              </p>
              <p className="body-justify text-base leading-relaxed text-ink-soft">
                I believe the best ideas are born from <Em>curiosity, collaboration</Em>, and a shared ambition to
                solve challenging problems. I&apos;m always excited to connect with individuals and organizations that
                value <Em>innovation, high standards, and purposeful work</Em> whether the conversation begins with a
                new opportunity, an ambitious idea, a challenging problem, or a shared vision, I welcome the chance to
                learn, contribute, and grow together.
              </p>
              <p className="body-justify text-base leading-relaxed text-ink-soft">
                If my work resonates with you, I&apos;d be delighted to <Em>start a conversation</Em>. Feel free to
                reach out through any of the contact channels below. Thank you once again for your visit I look
                forward to connecting, exchanging ideas, and building solutions that make a{' '}
                <Em>meaningful difference</Em>.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.08}>
          <div className="card rounded-2xl p-6 sm:p-8">
            {done ? (
              <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-tint text-emerald">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {status === 'success' ? 'Message transmitted' : 'Message prepared'}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  {status === 'success' ? 'Thanks — your message is on its way.' : PLACEHOLDER_NOTICE}
                </p>
                <button onClick={reset} className="pill-control mt-6 rounded-full px-5 py-2 text-sm font-medium">Compose another</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field id="name" label="Name" error={touched.name ? errors.name : undefined}>
                    <input id="name" type="text" autoComplete="name" value={values.name} placeholder="Your name"
                      onChange={(e) => updateField('name', e.target.value)} onBlur={() => blur('name')}
                      className={inputClass(!!(touched.name && errors.name))} aria-invalid={!!(touched.name && errors.name)} />
                  </Field>
                  <Field id="email" label="Email" error={touched.email ? errors.email : undefined}>
                    <input id="email" type="email" autoComplete="email" value={values.email} placeholder="you@domain.com"
                      onChange={(e) => updateField('email', e.target.value)} onBlur={() => blur('email')}
                      className={inputClass(!!(touched.email && errors.email))} aria-invalid={!!(touched.email && errors.email)} />
                  </Field>
                </div>
                <Field id="subject" label="Subject" error={touched.subject ? errors.subject : undefined}>
                  <input id="subject" type="text" value={values.subject} placeholder="What's this about?"
                    onChange={(e) => updateField('subject', e.target.value)} onBlur={() => blur('subject')}
                    className={inputClass(!!(touched.subject && errors.subject))} aria-invalid={!!(touched.subject && errors.subject)} />
                </Field>
                <Field id="message" label="Message" error={touched.message ? errors.message : undefined}>
                  <textarea id="message" rows={5} value={values.message} placeholder="Tell me about the project or opportunity…"
                    onChange={(e) => updateField('message', e.target.value)} onBlur={() => blur('message')}
                    className={cn(inputClass(!!(touched.message && errors.message)), 'resize-none')} aria-invalid={!!(touched.message && errors.message)} />
                </Field>
                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-lg border border-rose/40 bg-rose/5 px-3 py-2.5 text-xs text-rose">
                    <AlertCircle className="h-4 w-4 shrink-0" /> Please correct the highlighted fields and try again.
                  </div>
                )}
                <button type="submit" disabled={status === 'sending'}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white shadow-sm transition-colors hover:bg-accent-deep disabled:opacity-60">
                  {status === 'sending' ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : (<><Send className="h-4 w-4" /> Send Message</>)}
                </button>
                {!isDeliveryConfigured() && import.meta.env.DEV && (
                  <p className="text-center text-[0.7rem] text-dim">Email delivery integration activates at deployment.</p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-dim transition-colors focus:outline-none focus:ring-2',
    hasError ? 'border-rose/60 focus:ring-rose/20' : 'border-edge focus:border-accent/60 focus:ring-accent/15',
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">{label}</label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose" role="alert">
          <AlertCircle className="h-3 w-3" /> {error}
        </p>
      )}
    </div>
  );
}
