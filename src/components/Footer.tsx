import React from 'react';
import {
  BookOpen,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  ShieldAlert,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import BrandIcon from './BrandIcon';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import LeadCapture from './LeadCapture';

type FooterLinkItem = {
  label: string;
  to: string;
  tone?: 'default' | 'featured' | 'warning';
};

type FooterLinkGroup = {
  title: string;
  icon: LucideIcon;
  columnClass: string;
  items: FooterLinkItem[];
};

const footerGroups: FooterLinkGroup[] = [
  {
    title: 'Study Center Subjects',
    icon: GraduationCap,
    columnClass: 'lg:col-span-3',
    items: [
      { label: 'Organon of Medicine', to: '/subject/organon' },
      { label: 'Materia Medica', to: '/subject/materia-medica' },
      { label: 'Repertory', to: '/subject/repertory' },
      { label: 'Homoeopathic Pharmacy', to: '/subject/pharmacy' },
      { label: 'Anatomy', to: '/subject/anatomy' },
      { label: 'Physiology & Biochemistry', to: '/subject/physiology' },
      { label: 'Forensic Medicine & Toxicology', to: '/subject/forensic-medicine' },
      { label: 'Pathology & Microbiology', to: '/subject/pathology' },
      { label: 'Surgery & Therapeutics', to: '/subject/surgery' },
      { label: 'Gynecology & Obst.', to: '/subject/gynecology-obstetrics' },
      { label: 'Practice of Medicine', to: '/subject/practice-of-medicine' },
    ],
  },
  {
    title: 'BHMS Portals & Tools',
    icon: HeartPulse,
    columnClass: 'lg:col-span-2',
    items: [
      { label: '1st BHMS Portal', to: '/portal/1st-bhms' },
      { label: '2nd BHMS Portal', to: '/portal/2nd-bhms' },
      { label: '3rd BHMS Portal', to: '/portal/3rd-bhms' },
      { label: '4th BHMS Portal', to: '/portal/4th-bhms' },
      { label: 'University Blueprints & Answers', to: '/university-blueprints', tone: 'featured' },
      { label: '100+ Homoeopathic Flashcards', to: '/flashcards', tone: 'featured' },
      { label: '5000+ AIAPGET MCQ Simulator', to: '/aiapget-mcq-simulator', tone: 'featured' },
      { label: 'Examination Centre', to: '/exam-centre', tone: 'featured' },
      { label: 'Clinical Therapeutics', to: '/clinical-therapeutics', tone: 'featured' },
    ],
  },
  {
    title: 'Resources & Legal',
    icon: BookOpen,
    columnClass: 'lg:col-span-3',
    items: [
      { label: 'Our Philosophy', to: '/about' },
      { label: 'Public Learning Hub', to: '/public-education' },
      { label: 'Support & Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms of Service', to: '/terms-of-service' },
      { label: 'Medical Disclaimer', to: '/disclaimer', tone: 'warning' },
    ],
  },
];

function FooterLinkList({ items }: { items: FooterLinkItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 text-sm font-medium leading-6 font-sans">
      {items.map((item) => (
        <li key={item.to}>
          <Link
            to={item.to}
            className={
              item.tone === 'featured'
                ? 'text-primary hover:underline underline-offset-4 transition-colors'
                : item.tone === 'warning'
                  ? 'inline-flex items-center gap-2 text-xs font-semibold text-red-600 hover:text-red-700 transition-colors'
                  : 'text-text-secondary hover:text-primary transition-colors'
            }
          >
            {item.tone === 'warning' && <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span>{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterLinkSection({ group }: { group: FooterLinkGroup }) {
  const Icon = group.icon;

  return (
    <section className={`min-w-0 ${group.columnClass}`}>
      <details className="group rounded-2xl border border-border bg-bg-secondary/35 md:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-left text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          <span className="flex min-w-0 items-center gap-3">
            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-sm font-bold">{group.title}</span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-text-tertiary transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="border-t border-border px-4 py-4">
          <FooterLinkList items={group.items} />
        </div>
      </details>

      <div className="hidden space-y-5 md:block">
        <div className="flex items-center gap-2 text-text-tertiary">
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] font-sans">{group.title}</h4>
        </div>
        <FooterLinkList items={group.items} />
      </div>
    </section>
  );
}

const Footer: React.FC = () => {
  return (
    <footer className="curiva-mobile-bottom-clearance relative overflow-hidden border-t border-border bg-bg-primary pt-16 pb-12 transition-colors duration-300 sm:pt-20" id="curiva-footer">
      <div className="pointer-events-none absolute top-0 right-0 h-full w-1/3 bg-gradient-radial from-primary/[0.03] to-transparent opacity-50" />
      <div className="relative z-10 curiva-shell-container">
        <div className="mb-12 sm:mb-16">
          <LeadCapture />
        </div>

        <div className="mb-12 grid grid-cols-1 gap-3 md:mb-16 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-6 lg:col-span-4">
            <Link to="/" className="inline-block transform transition-transform hover:scale-[1.02]" aria-label="Curiva Homoeopathy home">
              <Logo size="sm" />
            </Link>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-text-secondary opacity-90">
              Supporting BHMS education and clinical learning through structured academic resources, digital handbooks, and focused study tools.
            </p>
            <div className="flex gap-3 pt-1">
              {[
                { brand: 'facebook' as const, href: 'https://www.facebook.com/curivahomoeopathy/', label: 'Facebook' },
                { brand: 'instagram' as const, href: 'https://www.instagram.com/curivahomoeopathy/', label: 'Instagram' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-secondary text-text-tertiary transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
                >
                  <BrandIcon brand={social.brand} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <FooterLinkSection key={group.title} group={group} />
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-border pt-8 lg:flex-row lg:items-center lg:gap-8">
          <p className="text-center font-sans text-[11px] font-extrabold uppercase tracking-[0.16em] text-text-tertiary lg:text-left">
            © {new Date().getFullYear()} Curiva Homoeopathy. Built for clinical learning.
          </p>
          <div className="w-full max-w-2xl rounded-2xl border border-border/80 bg-bg-secondary/40 p-5 sm:p-6">
            <p className="text-left font-serif text-xs font-medium italic leading-[1.7] text-text-secondary opacity-90">
              <strong className="mb-1 block font-sans text-[11px] font-black not-italic uppercase tracking-widest text-primary">Academic Disclosure:</strong>
              Curiva is an informational learning portal designed and maintained by BHMS students. We catalog academic material for syllabus education and pattern-based research. We do not deliver medical diagnoses, physical examinations, treatment recommendations, or clinical consultations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
