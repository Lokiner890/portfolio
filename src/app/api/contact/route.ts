import type { NextRequest } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

import { isSameOrigin } from '@/lib/request';

export const runtime = 'nodejs';

const NO_STORE = {
  'Cache-Control': 'private, no-store',
};

const MAX_BODY_BYTES = 16_384;

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional(),
});

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;

  console.log('RESEND API KEY CHECK:', {
    exists: !!apiKey,
    length: apiKey?.length,
    startsCorrectly: apiKey?.startsWith('re_'),
    hasWhitespace: apiKey !== apiKey?.trim(),
  });
  // CSRF protection
  if (!isSameOrigin(request)) {
    return Response.json(
      { message: 'Forbidden' },
      { status: 403, headers: NO_STORE },
    );
  }

  // Limit request size
  const contentLength = Number(request.headers.get('content-length'));

  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { message: 'Request too large' },
      { status: 413, headers: NO_STORE },
    );
  }

  try {
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
      return Response.json(
        { message: 'Request too large' },
        { status: 413, headers: NO_STORE },
      );
    }

    const body = JSON.parse(rawBody);
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          message: 'Invalid form data',
          errors: z.flattenError(result.error).fieldErrors,
        },
        { status: 400, headers: NO_STORE },
      );
    }

    const { name, email, message, website } = result.data;

    // Honeypot
    if (website) {
      return Response.json({ success: true }, { headers: NO_STORE });
    }

    const recipient = process.env.CONTACT_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      console.error('Resend environment variables are missing');

      return Response.json(
        { message: 'Email service unavailable' },
        { status: 503, headers: NO_STORE },
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, '', 'Message:', message].join(
        '\n',
      ),
    });

    if (error || !data?.id) {
      console.error('Resend error:', error);

      return Response.json(
        {
          message: 'Failed to send email',
          ...(process.env.NODE_ENV === 'development' ? { details: error } : {}),
        },
        { status: 502, headers: NO_STORE },
      );
    }

    return Response.json({ success: true }, { status: 200, headers: NO_STORE });
  }
  catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json(
        { message: 'Invalid JSON' },
        { status: 400, headers: NO_STORE },
      );
    }

    console.error('Contact API error:', error);

    return Response.json(
      { message: 'Internal server error' },
      { status: 500, headers: NO_STORE },
    );
  }
}
