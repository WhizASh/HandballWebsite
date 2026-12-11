'use client';

import { useRef, useState, type CSSProperties, type FormEvent } from 'react';

type FieldName = 'name' | 'email' | 'topic' | 'message';

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type FormTouched = Partial<Record<FieldName, boolean>>;

const TOPIC_OPTIONS = [
  'Official rules and affiliation',
  'Referee certification',
  'Competition approval',
  'School or club program',
] as const;

const FIELD_ORDER: readonly FieldName[] = ['name', 'email', 'topic', 'message'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Enter your full name.';
      if (trimmed.length < 2) return 'Enter at least 2 characters for your full name.';
      return undefined;
    case 'email':
      if (!trimmed) return 'Enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address with an @ and domain.';
      return undefined;
    case 'topic':
      if (!trimmed) return 'Select an inquiry area.';
      return undefined;
    case 'message':
      if (!trimmed) return 'Enter details about your inquiry.';
      if (trimmed.length < 10) return 'Enter at least 10 characters in your details.';
      return undefined;
  }
}

export default function SbfiInquiryForm() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: TOPIC_OPTIONS[0],
    message: '',
  });
  const [touched, setTouched] = useState<FormTouched>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const focusField = (field: FieldName) => {
    const refs: Record<FieldName, HTMLElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      topic: topicRef.current,
      message: messageRef.current,
    };
    refs[field]?.focus();
  };

  const handleChange = (field: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

    if (errors[field]) {
      const nextError = validateField(field, nextValue);
      if (!nextError) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          if (Object.keys(updated).length === 0) {
            setStatusMessage('');
          }
          return updated;
        });
      }
    }
  };

  const handleBlur = (field: FieldName) => {
    if (!touched[field] && !hasSubmitted) return;

    const nextError = validateField(field, values[field]);
    setErrors((prev) => {
      const updated = { ...prev };
      if (nextError) {
        updated[field] = nextError;
      } else {
        delete updated[field];
      }
      return updated;
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    setHasSubmitted(true);
    setTouched({ name: true, email: true, topic: true, message: true });

    const nextErrors: FormErrors = {};
    for (const field of FIELD_ORDER) {
      const fieldError = validateField(field, values[field]);
      if (fieldError) {
        nextErrors[field] = fieldError;
      }
    }

    const invalidFields = FIELD_ORDER.filter((field) => Boolean(nextErrors[field]));

    if (invalidFields.length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      setStatusMessage(
        invalidFields.length === 1
          ? '1 field to fix before opening your email client.'
          : `${invalidFields.length} fields to fix before opening your email client.`
      );
      focusField(invalidFields[0]);
      return;
    }

    setErrors({});
    setStatusMessage('');
  };

  return (
    <form
      className="sbfi-form"
      method="POST"
      action="mailto:info@standball-sbfi.example"
      encType="text/plain"
      noValidate
      onSubmit={handleSubmit}
      style={
        {
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr)',
          gap: 'var(--s-3)',
          '--error': 'color-mix(in oklab, #d92d20 72%, var(--ink))',
        } as CSSProperties
      }
    >
      <div className="field">
        <label htmlFor="sbfi-name">Full name</label>
        <input
          ref={nameRef}
          id="sbfi-name"
          name="name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          enterKeyHint="next"
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'sbfi-name-error' : undefined}
        />
        <p id="sbfi-name-error" className="field__error" hidden={!errors.name}>
          {errors.name ?? ''}
        </p>
      </div>

      <div className="field">
        <label htmlFor="sbfi-email">Email address</label>
        <input
          ref={emailRef}
          id="sbfi-email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'sbfi-email-error' : undefined}
        />
        <p id="sbfi-email-error" className="field__error" hidden={!errors.email}>
          {errors.email ?? ''}
        </p>
      </div>

      <div className="field">
        <label htmlFor="sbfi-topic">Inquiry area</label>
        <select
          ref={topicRef}
          id="sbfi-topic"
          name="topic"
          required
          value={values.topic}
          onChange={(e) => handleChange('topic', e.target.value)}
          onBlur={() => handleBlur('topic')}
          aria-invalid={errors.topic ? 'true' : 'false'}
          aria-describedby={errors.topic ? 'sbfi-topic-error' : undefined}
        >
          {TOPIC_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <p id="sbfi-topic-error" className="field__error" hidden={!errors.topic}>
          {errors.topic ?? ''}
        </p>
      </div>

      <div className="field">
        <label htmlFor="sbfi-message">Details</label>
        <textarea
          ref={messageRef}
          id="sbfi-message"
          name="message"
          rows={2}
          required
          minLength={10}
          enterKeyHint="send"
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'sbfi-message-error' : undefined}
          style={{ minHeight: '64px' }}
        />
        <p id="sbfi-message-error" className="field__error" hidden={!errors.message}>
          {errors.message ?? ''}
        </p>
      </div>

      <div className="btn-row">
        <button type="submit" className="btn btn--secondary">
          Send SBFI inquiry
        </button>
      </div>

      <p className="form__status" role="status" aria-live="polite" data-form-status>
        {statusMessage}
      </p>
    </form>
  );
}
