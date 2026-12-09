import { useState } from 'react';
import { CONTACT_EMAIL } from '../config.js';

/**
 * Static-site inquiry form. There is no server, so on submit it opens the
 * visitor's email app with the details pre-filled (see CONTACT_EMAIL).
 */
export default function InquiryForm({
  idPrefix,
  subject,
  emailPlaceholder = 'name@company.com',
  companyLabel = 'Company',
  companyPlaceholder = 'Organisation name',
  messageLabel,
  messagePlaceholder,
  submitLabel,
  compact = false,
}) {
  const [status, setStatus] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `${companyLabel}: ${data.get('company')}`,
      `Email: ${data.get('email')}`,
      '',
      `${messageLabel}:`,
      data.get('message'),
    ].join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus('Opening your email app with your details. Please press send there.');
  }

  return (
    <form className={compact ? 'form form--compact' : 'form'} onSubmit={onSubmit}>
      <div className="form__row">
        <div className="field">
          <label htmlFor={`${idPrefix}-email`}>Work email</label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={emailPlaceholder}
          />
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-company`}>{companyLabel}</label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder={companyPlaceholder}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-message`}>{messageLabel}</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={3}
          required
          placeholder={messagePlaceholder}
        />
      </div>
      <div>
        <button type="submit" className="btn btn--primary btn--form">
          {submitLabel}
          <span aria-hidden="true">{'  ↗'}</span>
        </button>
      </div>
      {status && (
        <p className="form__status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}
