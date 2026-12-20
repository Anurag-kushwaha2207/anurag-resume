import { PROFILE } from '../data/resume';

const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();

/**
 * Zero-backend contact submission:
 * 1. If VITE_FORMSPREE_ENDPOINT is configured, posts JSON directly to Formspree.
 * 2. Else if VITE_WEB3FORMS_KEY is configured, posts JSON directly to Web3Forms.
 * 3. Otherwise opens a pre-filled mailto: draft to Anurag's email cleanly.
 */
export async function submitContactMessage({ name, email, subject, message }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();

  if (cleanName.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (cleanSubject.length < 2) {
    throw new Error('Please enter a subject.');
  }
  if (cleanMessage.length < 10) {
    throw new Error('Please write a message of at least 10 characters.');
  }

  if (FORMSPREE_ENDPOINT) {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data?.error || 'Could not send message via Formspree. Please try email directly.');
    }

    return {
      mode: 'formspree',
      message: 'Message sent successfully! Anurag will reply soon.',
    };
  }

  if (WEB3FORMS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        name: cleanName,
        email: cleanEmail,
        subject: `[Portfolio] ${cleanSubject}`,
        message: cleanMessage,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) {
      throw new Error(data?.message || 'Could not send message via Web3Forms. Please try email directly.');
    }

    return {
      mode: 'web3forms',
      message: 'Message sent successfully! Anurag will reply soon.',
    };
  }

  // Fallback: open pre-filled mailto compose window cleanly
  const mailtoBody = `Hi Anurag,\n\n${cleanMessage}\n\n---\nFrom: ${cleanName}\nReply-to: ${cleanEmail}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(mailtoBody)}`;

  window.location.href = mailtoUrl;

  return {
    mode: 'mailto',
    message: `Opening your email client to send directly to ${PROFILE.email}.`,
  };
}
