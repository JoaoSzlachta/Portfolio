import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/portfolio';

export function useActiveSection(
  sectionIds: readonly NavSectionId[],
  enabled: boolean,
): NavSectionId {
  const [activeId, setActiveId] = useState<NavSectionId>(sectionIds[0]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return activeId;
}
