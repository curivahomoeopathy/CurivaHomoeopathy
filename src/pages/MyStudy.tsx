import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Cloud, CloudOff, Download, Loader2, ShieldCheck, Trash2,
} from 'lucide-react';
import SEO from '../components/SEO';
import StudyToolkitDashboard from '../components/StudyToolkitDashboard';
import { useStudyToolkit } from '../context/StudyToolkitContext';

function downloadWorkspace(state: ReturnType<typeof useStudyToolkit>['state']) {
  const exported = {
    product: 'Curiva Homoeopathy',
    exportType: 'personal-study-workspace',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  const url = URL.createObjectURL(new Blob(
    [JSON.stringify(exported, null, 2)],
    { type: 'application/json;charset=utf-8' },
  ));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `curiva-my-study-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function MyStudy() {
  const {
    state, ready, signedIn, syncStatus, syncError, lastSyncedAt, clearWorkspace,
  } = useStudyToolkit();
  const [clearing, setClearing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const statusLabel = !signedIn
    ? 'Guest workspace · this browser tab only'
    : syncStatus === 'loading'
      ? 'Loading your account workspace'
      : syncStatus === 'syncing'
        ? 'Saving your study changes'
        : syncStatus === 'offline' || syncStatus === 'error'
          ? 'Cloud unavailable · local changes retained'
          : 'Saved to your Curiva account';

  const clearData = async () => {
    const confirmed = window.confirm(
      signedIn
        ? 'Delete your synced tasks, notes, flashcards, sessions, reading logs, reflections and study settings from your Curiva account? This cannot be undone.'
        : 'Clear the study workspace in this browser tab? This cannot be undone.',
    );
    if (!confirmed) return;

    setClearing(true);
    setNotice(null);
    try {
      await clearWorkspace();
      setNotice(signedIn
        ? 'Your cloud study workspace has been cleared.'
        : 'Your local study workspace has been cleared.');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'The workspace could not be cleared.');
    } finally {
      setClearing(false);
    }
  };

  return (
    <main className="curiva-premium-page min-h-screen bg-bg-primary px-4 py-8 text-text-primary sm:px-6 lg:px-8">
      <SEO
        title="My Study | Curiva Homoeopathy"
        description="Your personal BHMS learning workspace with spaced flashcard revision, study goals, notes, reading logs and focus history."
      />
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="curiva-premium-surface rounded-3xl border border-border bg-bg-secondary p-5 shadow-soft sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] font-black uppercase tracking-[.2em] text-primary">Curiva Academy · Personal workspace</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">My Study</h1>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Keep your BHMS study plan, revision tasks, personal notes, flashcards and learning history together.
                Your account workspace follows you across devices when cloud sync is available.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/study-toolkit" className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg-primary px-4 py-3 text-sm font-bold hover:border-primary/50">
                Explore study tools <ArrowRight size={15}/>
              </Link>
              <Link to="/profile?tab=settings" className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg-primary px-4 py-3 text-sm font-bold hover:border-primary/50">
                Account settings
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-bg-primary p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <span className={`mt-0.5 rounded-xl p-2 ${signedIn && (syncStatus === 'offline' || syncStatus === 'error') ? 'bg-amber-500/10 text-amber-700' : 'bg-primary/10 text-primary'}`}>
                {signedIn && (syncStatus === 'offline' || syncStatus === 'error')
                  ? <CloudOff size={18}/>
                  : syncStatus === 'loading' || syncStatus === 'syncing'
                    ? <Loader2 size={18} className="animate-spin"/>
                    : <Cloud size={18}/>}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold">{statusLabel}</p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {syncError || (signedIn
                    ? lastSyncedAt ? `Last saved: ${new Date(lastSyncedAt).toLocaleString()}` : 'Your study data is private to your signed-in account.'
                    : 'Sign in to sync this workspace across your devices. Guest data remains in this tab and is not uploaded.')}
                </p>
              </div>
            </div>
            {!signedIn && (
              <Link
                to="/auth"
                state={{ from: '/my-study' }}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:opacity-90"
              >
                Sign in to sync <ArrowRight size={15}/>
              </Link>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!ready}
              onClick={() => downloadWorkspace(state)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-bg-primary px-4 py-2.5 text-xs font-bold hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={15}/> Export my data
            </button>
            <button
              type="button"
              disabled={!ready || clearing || (signedIn && syncStatus === 'syncing')}
              onClick={() => void clearData()}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-500/25 bg-bg-primary px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-500/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {clearing ? <Loader2 size={15} className="animate-spin"/> : <Trash2 size={15}/>}
              Clear workspace data
            </button>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-text-tertiary">
              <ShieldCheck size={14}/> Private to your account
            </span>
          </div>
          {notice && <p role="status" className="mt-3 rounded-xl border border-border bg-bg-primary p-3 text-xs text-text-secondary">{notice}</p>}
        </header>

        <StudyToolkitDashboard />

        <aside className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-relaxed text-text-secondary">
          <strong className="text-text-primary">Academic use only.</strong> Study notes, reflections and reading logs sync to your signed-in Curiva account.
          Do not enter patient names, contact details, record numbers, identifiable histories, clinical reports or other confidential patient information.
          Use this workspace for your own learning materials, not patient records.
        </aside>
      </div>
    </main>
  );
}
