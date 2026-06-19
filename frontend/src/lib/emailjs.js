import emailjs from '@emailjs/browser';

/**
 * EmailJS wrapper for the contact form (frontend-only — no backend needed).
 *
 * Credentials are read from Vite env vars at build time:
 *   VITE_EMAILJS_PUBLIC_KEY
 *   VITE_EMAILJS_SERVICE_ID
 *   VITE_EMAILJS_TEMPLATE_ID
 *
 * The contact form sends these fields to the EmailJS template:
 *   name, email, subject, message
 *
 * EmailJS is designed for client-side use: the public key is rate-limited
 * and can only send emails via the templates you whitelist in the dashboard.
 */

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

let initialised = false;
function ensureInit() {
  if (initialised) return;
  if (!PUBLIC_KEY) {
    console.warn(
      '[EmailJS] VITE_EMAILJS_PUBLIC_KEY is not set. The contact form will not work. ' +
      'Copy .env.example to .env and fill in your EmailJS credentials.',
    );
    return;
  }
  emailjs.init({ publicKey: PUBLIC_KEY });
  initialised = true;
}

/**
 * Send a contact-form submission via EmailJS.
 *
 * @param {{name:string,email:string,subject:string,message:string}} payload
 * @returns {Promise<{success:boolean,status:number,message:string,error?:string}>}
 */
export async function sendContact(payload) {
  ensureInit();

  if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID) {
    return {
      success: false,
      status: 0,
      error:
        'EmailJS is not configured. Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, ' +
        'and VITE_EMAILJS_TEMPLATE_ID in your .env file. See README.md for setup.',
    };
  }

  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      // Include a timestamp + reply-to so the template can render them if desired.
      time: new Date().toLocaleString(),
      reply_to: payload.email,
    });

    return {
      success: true,
      status: response.status,
      message: 'Your message has been sent. Thank you! We will get back to you within 1-2 business days.',
    };
  } catch (err) {
    console.error('[EmailJS] send failed:', err);
    return {
      success: false,
      status: err?.status || 0,
      error:
        err?.text ||
        err?.message ||
        'Failed to send your message. Please try again later or email us directly at mjprogrammers@gmail.com.',
    };
  }
}

/**
 * Build a mailto: link for the newsletter signup (no third-party service).
 * Opens the visitor's email client pre-filled with a subscribe request.
 *
 * @param {string} email
 * @returns {string} mailto URL
 */
export function buildNewsletterMailto(email) {
  const newsletterEmail = import.meta.env.VITE_NEWSLETTER_EMAIL || 'mjprogrammers@gmail.com';
  const subject = encodeURIComponent('New Subscriber for Offers');
  const body = encodeURIComponent(
    `Please subscribe me to the MJ Programmers newsletter.\n\nEmail: ${email}`,
  );
  return `mailto:${newsletterEmail}?subject=${subject}&body=${body}`;
}
