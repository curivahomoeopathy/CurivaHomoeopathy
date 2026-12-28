import React from 'react';

type LoadingProps = { label?: string };

function ShimmerLine({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={'curiva-shimmer rounded-full ' + className}/>;
}

/** Shared route fallback. Uses shape-matched placeholders and respects reduced motion. */
export default function RouteLoadingScreen({ label = 'Loading page content' }: LoadingProps) {
  return (
    <section className="mx-auto flex min-h-[58vh] w-full max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className="overflow-hidden rounded-[2rem] border border-border bg-bg-secondary/70 p-5 shadow-soft sm:p-8">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="relative grid h-12 w-12 place-items-center">
            <span aria-hidden="true" className="absolute -inset-1 rounded-full border-2 border-primary/20 border-t-primary animate-spin motion-reduce:animate-none"/>
            <span aria-hidden="true" className="absolute inset-0 rounded-2xl border border-primary/20 bg-primary/5"/>
            <img src="/app_icon.jpg" alt="" onError={(event) => { event.currentTarget.src = '/curiva_logo.svg'; }} className="relative h-9 w-9 rounded-xl object-cover" aria-hidden="true"/>
            <span aria-hidden="true" className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-accent ring-2 ring-bg-secondary animate-pulse motion-reduce:animate-none"/>
          </span>
          <div className="text-left">
            <p className="text-xs font-black uppercase tracking-[.2em] text-primary">Curiva</p>
            <p className="mt-0.5 text-[11px] font-medium text-text-tertiary">Loading the page and its study content</p>
          </div>
        </div>
        <div aria-hidden="true" className="space-y-5">
          <div className="space-y-3">
            <ShimmerLine className="h-2.5 w-24"/>
            <ShimmerLine className="h-8 w-4/5 max-w-2xl rounded-xl"/>
            <ShimmerLine className="h-3.5 w-full max-w-3xl"/>
            <ShimmerLine className="h-3.5 w-2/3 max-w-xl"/>
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map(item => (
              <div key={item} className="rounded-2xl border border-border bg-bg-primary/80 p-4 sm:p-5">
                <ShimmerLine className="h-9 w-9 rounded-xl"/>
                <ShimmerLine className="mt-5 h-3.5 w-2/3"/>
                <ShimmerLine className="mt-3 h-3 w-full"/>
                <ShimmerLine className="mt-2 h-3 w-4/5"/>
                <ShimmerLine className="mt-6 h-8 w-28 rounded-xl"/>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-7 flex items-center justify-center gap-2 text-center text-[11px] font-semibold text-text-secondary">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce motion-reduce:animate-none"/>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:120ms] motion-reduce:animate-none"/>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-bounce [animation-delay:240ms] motion-reduce:animate-none"/>
          </span>
          <span>{label}</span>
        </div>
      </div>
    </section>
  );
}

export function ArticleLoadingSkeleton() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6" role="status" aria-label="Loading article" aria-busy="true">
      <ShimmerLine className="h-2.5 w-32"/>
      <ShimmerLine className="mt-5 h-9 w-4/5 rounded-xl"/>
      <ShimmerLine className="mt-3 h-3.5 w-2/3"/>
      <div aria-hidden="true" className="mt-8 space-y-3">
        {Array.from({ length: 8 }, (_, index) => <ShimmerLine key={index} className={'h-3 ' + (index % 3 === 2 ? 'w-3/4' : 'w-full')}/>)}
      </div>
    </section>
  );
}

export function CardGridLoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading content" aria-busy="true">
      <span className="sr-only">Loading content</span>
      {Array.from({ length: Math.max(1, Math.min(12, count)) }, (_, index) => (
        <div key={index} aria-hidden="true" className="rounded-2xl border border-border bg-bg-secondary/60 p-5">
          <ShimmerLine className="h-9 w-9 rounded-xl"/>
          <ShimmerLine className="mt-5 h-3.5 w-2/3"/>
          <ShimmerLine className="mt-3 h-3 w-full"/>
          <ShimmerLine className="mt-2 h-3 w-4/5"/>
          <ShimmerLine className="mt-6 h-8 w-24 rounded-xl"/>
        </div>
      ))}
    </div>
  );
}
