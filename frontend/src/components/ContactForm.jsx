import { useState } from 'react';
import { sendContact } from '../lib/emailjs.js';

/**
 * Contact form — frontend-only implementation using EmailJS.
 *
 * EmailJS sends the form straight from the browser to the owner's inbox via
 * an SMTP relay — no backend needed. See `src/lib/emailjs.js` and the README
 * for setup instructions.
 *
 * Validation runs both client-side (UX) and via EmailJS's own checks.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 2) e.name = 'Please enter your name (min 2 characters).';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject || form.subject.length < 2) e.subject = 'Please enter a subject.';
    if (!form.message || form.message.length < 10) e.message = 'Please enter a message (min 10 characters).';
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    const res = await sendContact(form);
    setSubmitting(false);
    if (res.success) {
      setStatus({ type: 'success', message: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus({ type: 'error', message: res.error || 'Something went wrong. Please try again later.' });
    }
  };

  return (
    <form className="php-email-form" onSubmit={onSubmit} noValidate>
      <div className="row">
        <div className={`col-md-6 form-group ${errors.name ? 'has-error' : ''}`}>
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Your Name"
            value={form.name}
            onChange={set('name')}
            required
            minLength={2}
            maxLength={120}
            aria-invalid={!!errors.name}
          />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>
        <div className={`col-md-6 form-group mt-3 mt-md-0 ${errors.email ? 'has-error' : ''}`}>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Your Email"
            value={form.email}
            onChange={set('email')}
            required
            maxLength={254}
            aria-invalid={!!errors.email}
          />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </div>
      </div>
      <div className={`form-group mt-3 ${errors.subject ? 'has-error' : ''}`}>
        <input
          type="text"
          name="subject"
          className="form-control"
          placeholder="Subject"
          value={form.subject}
          onChange={set('subject')}
          required
          minLength={2}
          maxLength={200}
          aria-invalid={!!errors.subject}
        />
        {errors.subject && <div className="field-error">{errors.subject}</div>}
      </div>
      <div className={`form-group mt-3 ${errors.message ? 'has-error' : ''}`}>
        <textarea
          className="form-control"
          name="message"
          rows={5}
          placeholder="Message"
          value={form.message}
          onChange={set('message')}
          required
          minLength={10}
          maxLength={5000}
          aria-invalid={!!errors.message}
        />
        {errors.message && <div className="field-error">{errors.message}</div>}
      </div>
      <div className="text-center">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send Message'}
        </button>
      </div>
      {status.message && <div className={`form-feedback ${status.type}`}>{status.message}</div>}
    </form>
  );
}
