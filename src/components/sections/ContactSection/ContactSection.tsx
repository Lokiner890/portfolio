'use client';

import { type FormEvent, useState } from 'react';

import { Text } from '@/components/ui';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const fieldClassName =
  'w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-white/70 disabled:opacity-50';

export const ContactSection = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isLoading = status === 'loading';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity() || isLoading) return;

    const formData = new FormData(form);

    const data = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
      website: String(formData.get('website') ?? ''),
    };

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      form.reset();
      setStatus('success');
    }
    catch {
      setErrorMessage(
        'Something went wrong. Please try again or contact me by email.',
      );
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 pt-24 pb-28 lg:px-12"
    >
      <Text as="h2" size="xxxl" weight="semibold">
        Contact Me
      </Text>

      <Text size="lg" color="muted" className="mt-6 max-w-xl text-center">
        Have a project, a role, or a question? Send a note and I will get back
        to you.
      </Text>

      <form
        onSubmit={handleSubmit}
        className="mt-14 flex w-full max-w-2xl flex-col gap-6 rounded-3xl border border-white/15 bg-[#141414] p-8 sm:p-10"
      >
        {/* Name */}
        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Name
          </Text>

          <input
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            disabled={isLoading}
            className={fieldClassName}
          />
        </label>

        {/* Email */}
        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Email
          </Text>

          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@email.com"
            disabled={isLoading}
            className={fieldClassName}
          />
        </label>

        {/* Message */}
        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Message
          </Text>

          <textarea
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            placeholder="Tell me about the project"
            disabled={isLoading}
            className={`${fieldClassName} resize-none`}
          />
        </label>

        {/* Honeypot */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>

          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 cursor-pointer self-start rounded-full border border-white bg-white px-8 py-3 text-base font-semibold text-[#161616] transition-colors hover:bg-transparent hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? 'Sending...' : 'Send Message'}
        </button>

        {/* Success */}
        {status === 'success' && (
          <Text size="md" role="status" className="text-green-400">
            Message sent successfully! Thank you for reaching out.
          </Text>
        )}

        {/* Error */}
        {status === 'error' && (
          <Text size="md" role="alert" className="text-red-400">
            {errorMessage}
          </Text>
        )}
      </form>
    </section>
  );
};
