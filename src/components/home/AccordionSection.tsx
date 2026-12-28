import React, { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface AccordionSectionProps {
  title: string;
  icon?: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  id?: string;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
  className = '',
  id,
}) => {
  const location = useLocation();
  const initialHash = decodeURIComponent(location.hash.replace(/^#/, ''));
  const [isOpen, setIsOpen] = useState(defaultOpen || Boolean(id && initialHash === id));
  const panelId = useId();
  const initialLocation = useRef(true);

  useEffect(() => {
    if (initialLocation.current) {
      initialLocation.current = false;
      return;
    }
    const activeHash = decodeURIComponent(location.hash.replace(/^#/, ''));
    setIsOpen(Boolean(activeHash && id && activeHash === id));
  }, [location.key, location.pathname, location.hash, id]);

  useEffect(() => {
    const syncFromBrowserHash = () => {
      const activeHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      setIsOpen(Boolean(activeHash && id && activeHash === id));
    };
    window.addEventListener('hashchange', syncFromBrowserHash);
    window.addEventListener('popstate', syncFromBrowserHash);
    return () => {
      window.removeEventListener('hashchange', syncFromBrowserHash);
      window.removeEventListener('popstate', syncFromBrowserHash);
    };
  }, [id]);

  return (
    <div id={id} className={`border-b border-border last:border-b-0 ${className}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen(value => !value)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group transition-all"
      >
        <div className="flex items-center gap-4">
          {Icon && (
            <div className="p-3 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <Icon className="w-6 h-6" />
            </div>
          )}
          <h2 className="text-xl md:text-2xl font-display font-bold tracking-tight text-text-primary group-hover:text-primary transition-colors">
            {title}
          </h2>
        </div>
        <div className={`p-2 rounded-full border border-border group-hover:border-primary/30 transition-all duration-300 ${isOpen ? 'rotate-180 bg-primary/5 text-primary' : 'text-text-tertiary'}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pb-10 pt-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccordionSection;
