import React, { useEffect, useState } from 'react';

const tocItems = [
  { id: 'glance', label: '1. Disease at a Glance' },
  { id: 'definition', label: '2. Definition' },
  { id: 'epidemiology', label: '3. Epidemiology' },
  { id: 'etiology', label: '4. Etiology' },
  { id: 'risk-factors', label: '5. Risk Factors' },
  { id: 'pathophysiology', label: '6. Pathophysiology' },
  { id: 'classification', label: '7. Classification' },
  { id: 'clinical-features', label: '8. Clinical Features' },
  { id: 'red-flags', label: '9. Red Flags' },
  { id: 'investigations', label: '10. Investigations' },
  { id: 'diagnosis', label: '11. Diagnosis' },
  { id: 'differential-diagnosis', label: '12. Differential Diagnosis' },
  { id: 'complications', label: '13. Complications' },
  { id: 'management', label: '14. Conventional Management' },
  { id: 'homoeopathy', label: '15. Homoeopathic Approach' },
  { id: 'remedies', label: '16. Relevant Remedies' },
  { id: 'differentials', label: '17. Remedy Differentials' },
  { id: 'case', label: '18. Clinical Case' },
  { id: 'exam', label: '19. BHMS Exam Corner' },
  { id: 'revision', label: '20. One-Minute Revision' },
  { id: 'related', label: '21. Related Topics' },
];

type DiseaseTOCProps = { mobileOnly?: boolean; desktopOnly?: boolean };

export const DiseaseTOC: React.FC<DiseaseTOCProps> = ({ mobileOnly = false, desktopOnly = false }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const elements = tocItems
      .map(item => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top - 120) - Math.abs(b.boundingClientRect.top - 120));
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin: '-112px 0px -58% 0px', threshold: [0, 0.15, 0.35] });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const nextHash = `#${encodeURIComponent(id)}`;
    if (window.location.hash === nextHash) {
      // Re-open the active section when a user has manually collapsed it.
      window.dispatchEvent(new Event('hashchange'));
    } else {
      window.location.hash = id;
    }
    element.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
    setActiveId(id);
  };

  const links = (closeOnClick = false) => tocItems.map(item => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        onClick={(event) => {
          event.preventDefault();
          scrollToSection(item.id);
          if (closeOnClick) {
            const details = (event.currentTarget as HTMLAnchorElement).closest('details');
            if (details) details.open = false;
          }
        }}
        aria-current={activeId === item.id ? 'location' : undefined}
        className={`block rounded-lg px-3 py-2 text-[11px] font-bold transition-colors ${activeId === item.id ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'}`}
      >
        {item.label}
      </a>
    </li>
  ));

  if (mobileOnly) {
    return (
      <details className="mb-6 rounded-2xl border border-border bg-bg-secondary p-4 lg:hidden">
        <summary className="cursor-pointer list-none text-sm font-bold text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          On this page
          <span className="ml-2 text-xs font-medium text-text-tertiary">{tocItems.length} sections</span>
        </summary>
        <nav aria-label="On this page" className="mt-3 border-t border-border pt-3">
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">{links(true)}</ul>
        </nav>
      </details>
    );
  }

  if (desktopOnly) {
    return (
      <nav className="curiva-sticky-panel w-full rounded-2xl border border-border bg-zinc-50 p-5 dark:bg-zinc-900/50 hidden lg:block" aria-label="Disease study sections">
        <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Table of Contents
        </h3>
        <ul className="space-y-1">{links()}</ul>
      </nav>
    );
  }

  return <>{/* Unqualified use intentionally renders both compact and desktop variants. */}<DiseaseTOC mobileOnly /><DiseaseTOC desktopOnly /></>;
};
