import React, { memo } from 'react';
import { SECTION_IDS } from '@/data/navigation';
import EducationPanel from '@/components/sections/EducationPanel';
import FaqPanel from '@/components/sections/FaqPanel';

function EducationFaqSection() {
  return (
    <section
      id={SECTION_IDS.EDUCATION}
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 md:pt-20 border-t border-paper-border dark:border-carbon-border scroll-mt-28 md:scroll-mt-32"
    >
      <EducationPanel />
      <FaqPanel />
    </section>
  );
}

export default memo(EducationFaqSection);
