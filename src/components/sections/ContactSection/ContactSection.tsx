'use client';

import { type FormEvent, useState } from 'react';

import { Text } from '@/components/ui';

const fieldClassName =
  'w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-white/70';

export const ContactSection = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();

      return;
    }

    setSent(true);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="flex w-full max-w-360 flex-col items-center px-6 pt-24 pb-28 lg:px-12"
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
        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Name
          </Text>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClassName}
          />
        </label>

        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Email
          </Text>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={fieldClassName}
          />
        </label>

        <label className="flex flex-col gap-2">
          <Text as="span" size="sm" color="muted" weight="medium">
            Message
          </Text>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell me about the project"
            className={`${fieldClassName} resize-none`}
          />
        </label>

        <button
          type="submit"
          className="mt-2 cursor-pointer self-start rounded-full border border-white bg-white px-8 py-3 text-base font-semibold text-[#161616] transition-colors hover:bg-transparent hover:text-white"
        >
          Send message
        </button>

        {sent && (
          <Text size="md" color="muted" role="status">
            Thanks. I will get back to you soon.
          </Text>
        )}
      </form>
    </section>
  );
};
