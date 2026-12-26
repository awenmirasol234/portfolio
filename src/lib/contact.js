export function resolveCtaLink(bio) {
  let bookingUrl = '';
  if (bio && bio.cta && typeof bio.cta.bookingUrl === 'string') {
    bookingUrl = bio.cta.bookingUrl.trim();
  }

  if (bookingUrl) {
    return {
      href: bookingUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }

  const subject = encodeURIComponent(bio.cta.emailSubject);
  return {
    href: `mailto:${bio.email}?subject=${subject}`,
    target: undefined,
    rel: undefined,
  };
}
