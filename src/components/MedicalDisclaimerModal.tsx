import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const DISCLAIMER_STORAGE_KEY = 'curiva_disclaimer_accepted';

const MedicalDisclaimerModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(() => {
    try {
      return window.localStorage.getItem(DISCLAIMER_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const dismissNotice = () => {
    try {
      window.localStorage.setItem(DISCLAIMER_STORAGE_KEY, 'true');
    } catch {
      // Dismissing remains available when browser storage is disabled.
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      className="curiva-layout-notice mx-auto flex w-full max-w-7xl items-start gap-3 px-4 py-3 sm:px-6 lg:px-8"
      role="region"
      aria-labelledby="medical-disclaimer-title"
      aria-describedby="medical-disclaimer-description"
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <div className="min-w-0 flex-1 text-xs leading-5 text-text-secondary">
        <p id="medical-disclaimer-description">
          <strong id="medical-disclaimer-title" className="font-bold text-text-primary">Educational use only.</strong>{' '}
          Curiva is a BHMS student-led learning resource, not a medical consultation. Do not use it for diagnosis or self-treatment; seek qualified medical care for health concerns.
          {' '}<Link to="/disclaimer" className="font-semibold text-primary underline underline-offset-2">Read the full disclaimer</Link>.
        </p>
      </div>
      <button
        type="button"
        onClick={dismissNotice}
        className="shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold text-text-secondary hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label="Dismiss educational-use notice"
      >
        Dismiss
      </button>
    </aside>
  );
};

export default MedicalDisclaimerModal;