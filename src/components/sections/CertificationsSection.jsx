import { lazy, Suspense } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import { SECTION_IDS } from '@/data/navigation';
import { useNearViewport } from '@/hooks/useNearViewport';

const CertificateDeck = lazy(() => import('./CertificateDeck'));

export default function CertificationsSection() {
  const [sectionRef, ready] = useNearViewport();
  const placeholder = <div aria-hidden="true" className="h-[439px] sm:h-[538px] md:h-[648px]" />;

  let deckContent = placeholder;
  if (ready) {
    deckContent = <CertificateDeck />;
  }

  return (
    <section ref={sectionRef} id={SECTION_IDS.CERTIFICATIONS} className="space-y-4 sm:space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Credentials" title="Certifications" className="pb-3 sm:pb-4" />
      <Suspense fallback={placeholder}>
        {deckContent}
      </Suspense>
    </section>
  );
}
