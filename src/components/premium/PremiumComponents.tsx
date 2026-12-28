import React, { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  type LucideIcon,
} from 'lucide-react';

export type PremiumPageAction = {
  label: string;
  to: string;
  icon?: LucideIcon;
};

type PremiumPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  actions?: PremiumPageAction[];
  children?: ReactNode;
};

export function PremiumPageHeader({
  eyebrow,
  title,
  description,
  icon: Icon = BookOpen,
  actions = [],
  children,
}: PremiumPageHeaderProps) {
  return (
    <header className="curiva-premium-header">
      <div className="curiva-premium-header__main">
        <span className="curiva-premium-header__icon" aria-hidden="true">
          <Icon size={24} strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <p className="curiva-premium-eyebrow">{eyebrow}</p>
          <h1 className="curiva-premium-header__title">{title}</h1>
          <p className="curiva-premium-header__description">{description}</p>
          {children ? <div className="curiva-premium-header__supporting">{children}</div> : null}
        </div>
      </div>
      {actions.length > 0 ? (
        <div className="curiva-premium-header__actions">
          {actions.map((action) => {
            const ActionIcon = action.icon || ArrowUpRight;
            return (
              <Link key={action.to} to={action.to} className="curiva-premium-action">
                <span>{action.label}</span>
                <ActionIcon size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      ) : null}
    </header>
  );
}

type PremiumSectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
};

export function PremiumSectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
}: PremiumSectionHeadingProps) {
  return (
    <div className="curiva-premium-section-heading">
      <div className="min-w-0">
        {eyebrow ? <p className="curiva-premium-eyebrow">{eyebrow}</p> : null}
        <h2 className="curiva-premium-section-heading__title">{title}</h2>
        {description ? <p className="curiva-premium-section-heading__description">{description}</p> : null}
      </div>
      {actionLabel && actionTo ? (
        <Link to={actionTo} className="curiva-premium-inline-link">
          {actionLabel}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

type PremiumEmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function PremiumEmptyState({
  icon: Icon = BookOpen,
  title,
  description,
  actionLabel,
  onAction,
}: PremiumEmptyStateProps) {
  return (
    <div className="curiva-premium-empty-state" role="status">
      <span className="curiva-premium-empty-state__icon" aria-hidden="true">
        <Icon size={28} strokeWidth={1.7} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="curiva-premium-action curiva-premium-action--quiet">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export function PremiumIconBadge({
  icon: Icon,
  label,
  tone = 'jade',
}: {
  icon: LucideIcon;
  label?: string;
  tone?: 'jade' | 'gold' | 'slate';
}) {
  return (
    <span className={'curiva-premium-icon-badge curiva-premium-icon-badge--' + tone} aria-label={label}>
      <Icon size={18} aria-hidden="true" />
    </span>
  );
}
