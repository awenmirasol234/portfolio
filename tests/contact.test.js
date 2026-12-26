import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveCtaLink } from '../src/lib/contact.js';

test('uses bookingUrl when provided', () => {
  const link = resolveCtaLink({
    email: 'test@example.com',
    cta: {
      bookingUrl: ' https://cal.com/example ',
      emailSubject: 'Hello',
    },
  });

  assert.deepEqual(link, {
    href: 'https://cal.com/example',
    target: '_blank',
    rel: 'noopener noreferrer',
  });
});

test('falls back to mailto when bookingUrl is empty', () => {
  const link = resolveCtaLink({
    email: 'test@example.com',
    cta: {
      bookingUrl: '   ',
      emailSubject: 'Project Inquiry',
    },
  });

  assert.deepEqual(link, {
    href: 'mailto:test@example.com?subject=Project%20Inquiry',
    target: undefined,
    rel: undefined,
  });
});
