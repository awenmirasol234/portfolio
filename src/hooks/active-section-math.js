export function calculateReadingOffset(topOffset, viewportHeight) {
  const viewportOffset = Math.min(160, Math.round(viewportHeight * 0.2));
  return Math.max(topOffset + 16, viewportOffset);
}

export function pickActiveSection(sectionIds, headingDocTops, scrollY, activationLine) {
  let current = '';
  const length = sectionIds.length;

  for (let index = 0; index < length; index += 1) {
    const headingDocTop = headingDocTops[index];
    if (!Number.isFinite(headingDocTop)) continue;

    if (headingDocTop - scrollY <= activationLine) {
      current = sectionIds[index];
    } else {
      break;
    }
  }

  return current;
}
