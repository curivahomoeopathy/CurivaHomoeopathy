import React, { useEffect, useRef, useState } from 'react';
import {
  Brain, ChevronDown, ChevronRight, GraduationCap, Library,
  Menu, Search, Sparkles, Stethoscope, X
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthButton from './AuthButton';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { navigationGroups, type NavigationGroup } from '../navigation/navigationConfig';
import { getNavigationItemIcon } from '../constants/curivaIconRegistry';

const navigationIcons: Record<NavigationGroup['label'], React.ComponentType<{ className?: string }>> = {
  Learn: GraduationCap,
  Practice: Brain,
  Library,
  Guidance: Stethoscope,
};

function getGroupId(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function isRouteActive(pathname: string, route: string) {
  const normalizedRoute = route.endsWith('/') ? route.slice(0, -1) : route;
  return pathname === normalizedRoute || pathname.startsWith(`${normalizedRoute}/`);
}

function isGroupActive(pathname: string, group: NavigationGroup) {
  return isRouteActive(pathname, group.to) || group.items.some((item) => isRouteActive(pathname, item.to));
}
export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }, [location.key, location.pathname, location.hash]);

  useEffect(() => {
    const closeAllNavigation = () => {
      setOpenMenu(null);
      setMobileOpen(false);
      setMobileGroup(null);
    };
    window.addEventListener('popstate', closeAllNavigation);
    window.addEventListener('hashchange', closeAllNavigation);
    return () => {
      window.removeEventListener('popstate', closeAllNavigation);
      window.removeEventListener('hashchange', closeAllNavigation);
    };
  }, []);

  // Desktop disclosure menus close on outside pointer/focus, Escape, or route changes.
  useEffect(() => {
    if (!openMenu) return;
    const closeIfOutside = (target: EventTarget | null) => {
      if (target instanceof Node && !desktopNavRef.current?.contains(target)) setOpenMenu(null);
    };
    const onPointerDown = (event: PointerEvent) => closeIfOutside(event.target);
    const onFocusIn = (event: FocusEvent) => closeIfOutside(event.target);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const triggerId = `curiva-nav-trigger-${getGroupId(openMenu)}`;
      setOpenMenu(null);
      document.getElementById(triggerId)?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      const focusable = mobileDialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      focusable?.[0]?.focus();
    }, 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = mobileDialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    let focusTimer: number | undefined;
    const handleSearchShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      const isEditing = target instanceof HTMLElement && (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      );
      if (isEditing) return;
      const commandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slashSearch = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (!commandK && !slashSearch) return;
      event.preventDefault();
      const desktopInput = document.getElementById('curiva-search') as HTMLInputElement | null;
      if (desktopInput && desktopInput.getClientRects().length > 0) {
        desktopInput.focus();
        return;
      }
      setMobileOpen(true);
      focusTimer = window.setTimeout(() => document.getElementById('curiva-mobile-search')?.focus(), 80);
    };
    window.addEventListener('keydown', handleSearchShortcut);
    return () => {
      window.removeEventListener('keydown', handleSearchShortcut);
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
    };
  }, []);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) return;
    navigate('/articles?search=' + encodeURIComponent(cleaned));
    setQuery('');
    setMobileOpen(false);
  };

  return (
    <header className={`curiva-site-header sticky top-0 z-[var(--curiva-z-header)] border-b transition-all duration-300 ${
      scrolled ? 'border-border bg-bg-primary/92 shadow-sm backdrop-blur-xl' : 'border-transparent bg-bg-primary'
    }`}>
      <div className="curiva-shell-container flex min-h-[var(--curiva-header-height)] items-center gap-3">
        <Link to="/" className="shrink-0" aria-label="Curiva home">
          <Logo size="sm" />
        </Link>

        <nav ref={desktopNavRef} className="curiva-primary-nav ml-3 hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigationGroups.map((group) => {
            const Icon = navigationIcons[group.label];
            const active = isGroupActive(location.pathname, group);
            const expanded = openMenu === group.label;
            const groupId = getGroupId(group.label);
            const triggerId = `curiva-nav-trigger-${groupId}`;
            const panelId = `curiva-nav-panel-${groupId}`;
            return (
              <div key={group.label} className="relative">
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setOpenMenu(expanded ? null : group.label)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${active || expanded ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'}`}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  aria-haspopup="true"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {group.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>

                <div id={panelId} hidden={!expanded} role="region" aria-labelledby={triggerId} className="curiva-desktop-nav-panel absolute left-0 top-full mt-2 rounded-2xl border border-border bg-bg-primary p-5 shadow-2xl">
                  <div className="mb-4 flex items-start gap-3 border-b border-border pb-4">
                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                    <div className="min-w-0">
                      <p className="font-bold text-text-primary">{group.label}</p>
                      <p className="mt-0.5 text-sm text-text-secondary">{group.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {group.items.map((item) => {
                      const ItemIcon = getNavigationItemIcon(item.label);
                      return (
                        <Link key={item.label} to={item.to} aria-current={location.pathname === item.to ? 'page' : undefined} className="group flex min-w-0 items-start gap-3 rounded-xl p-3 transition-colors hover:bg-bg-secondary">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-primary text-primary">
                            <ItemIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2 text-sm font-semibold text-text-primary">
                              <span className="min-w-0 break-words">{item.label}</span>
                              <ChevronRight className="h-4 w-4 shrink-0 text-text-tertiary transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-text-secondary">{item.description}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <Link to={group.to} aria-current={location.pathname === group.to ? 'page' : undefined} className="mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90">
                    Open {group.label} <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden max-w-[12rem] flex-1 lg:block xl:max-w-xs" role="search">
          <label className="sr-only" htmlFor="curiva-search">Search Curiva</label>
          <div className="flex items-center rounded-xl border border-border bg-bg-secondary px-3 focus-within:border-primary">
            <Search className="h-4 w-4 shrink-0 text-text-tertiary" />
            <input
              id="curiva-search"
              aria-keyshortcuts="Control+K Meta+K /"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles"
              className="w-full bg-transparent px-2 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary"
            />
            <kbd className="hidden shrink-0 rounded-md border border-border bg-bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-text-tertiary 2xl:inline">⌘ / Ctrl K</kbd>
          </div>
        </form>

        <div className="hidden items-center gap-2 sm:flex">
          <ThemeToggle />
          <AuthButton />
        </div>

        <button
          type="button"
          className="ml-auto inline-flex rounded-xl p-2 text-text-primary hover:bg-bg-secondary lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="curiva-mobile-navigation"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <>
        <div
          hidden={!mobileOpen}
          className={mobileOpen ? "fixed inset-0 z-[var(--curiva-z-backdrop)] bg-slate-950/45 lg:hidden" : "hidden"}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div
          hidden={!mobileOpen}
          ref={mobileDialogRef}
          id="curiva-mobile-navigation"
          tabIndex={-1}
          className={mobileOpen ? "curiva-mobile-drawer fixed inset-y-0 right-0 z-[var(--curiva-z-drawer)] flex h-[100dvh] w-[min(100vw,26rem)] flex-col border-l border-border bg-bg-primary shadow-2xl lg:hidden" : "hidden"}
          role="dialog"
          aria-modal={mobileOpen}
          aria-label="Navigation menu"
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <Logo size="sm" />
              <button type="button" className="rounded-xl p-2 hover:bg-bg-secondary" onClick={() => setMobileOpen(false)} aria-label="Close navigation menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={submitSearch} className="border-b border-border p-4" role="search">
              <label className="sr-only" htmlFor="curiva-mobile-search">Search Curiva</label>
              <div className="flex items-center rounded-xl border border-border bg-bg-secondary px-3">
                <Search className="h-4 w-4 text-text-tertiary" />
                <input
                  id="curiva-mobile-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search articles"
                  className="w-full bg-transparent px-2 py-3 text-base outline-none"
                />
              </div>
            </form>
            <div className="flex-1 overflow-y-auto p-4">
              <Link to="/my-study" aria-current={location.pathname === "/my-study" ? "page" : undefined} onClick={() => setMobileOpen(false)} className="mb-4 flex items-center justify-between rounded-2xl bg-primary p-4 text-white">
                <span><span className="block text-xs font-semibold uppercase tracking-wide text-white/75">Personal learning workspace</span><span className="mt-1 block font-bold">Open My Study</span></span>
                <Sparkles className="h-5 w-5" />
              </Link>
              <div className="space-y-2">
                {navigationGroups.map((group) => {
                  const Icon = navigationIcons[group.label];
                  const expanded = mobileGroup === group.label;
                  return (
                    <section key={group.label} className="overflow-hidden rounded-2xl border border-border">
                      <button
                        type="button"
                        onClick={() => setMobileGroup(expanded ? null : group.label)}
                        className="flex w-full items-center justify-between p-4 text-left"
                        aria-expanded={expanded}
                        aria-controls={`curiva-mobile-panel-${getGroupId(group.label)}`}
                      >
                        <span className="flex items-center gap-3 font-bold text-text-primary"><Icon className="h-5 w-5 text-primary" />{group.label}</span>
                        <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                      <div id={`curiva-mobile-panel-${getGroupId(group.label)}`} hidden={!expanded} className="border-t border-border bg-bg-secondary p-2">
                          <Link to={group.to} aria-current={location.pathname === group.to ? 'page' : undefined} onClick={() => setMobileOpen(false)} className="mb-1 block rounded-xl px-3 py-2 text-sm font-semibold text-primary">Open {group.label}</Link>
                          {group.items.map((item) => {
                            const ItemIcon = getNavigationItemIcon(item.label);
                            return (
                              <Link key={item.label} to={item.to} aria-current={location.pathname === item.to ? 'page' : undefined} onClick={() => setMobileOpen(false)} className="flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-bg-primary">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-primary text-primary">
                                  <ItemIcon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-text-primary">{item.label}</span>
                                  <span className="mt-0.5 block text-xs leading-relaxed text-text-secondary">{item.description}</span>
                                </span>
                              </Link>
                            );
                          })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border p-4">
              <ThemeToggle />
              <AuthButton isMobile onCloseMenu={() => setMobileOpen(false)} />
            </div>
          </div>
        </div>
      </>
    </header>
  );
}
