import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import {
  X,
  LogIn,
  LogOut,
  Mail,
  Trash2,
  Check,
  Archive,
  RotateCcw,
  Inbox,
} from 'lucide-react';
import {
  auth,
  db,
  deleteInquiry,
  handleFirestoreError,
  isAuthorizedStudioAdmin,
  OperationType,
  signInWithStudioGoogle,
  signOutStudio,
  updateInquiryStatus,
  type InquiryRecord,
  type InquiryStatus,
} from '../lib/firebase';

interface StudioInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterTab = 'all' | InquiryStatus;

function formatTimestamp(ts: InquiryRecord['createdAt']): string {
  if (!ts) return 'Just now';
  try {
    return ts.toDate().toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Recorded';
  }
}

export function StudioInboxModal({ isOpen, onClose }: StudioInboxModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const isAdmin = isAuthorizedStudioAdmin(user);

  useEffect(() => {
    if (!isOpen || !authReady || !isAdmin) {
      setInquiries([]);
      return;
    }

    setLoadingList(true);
    setListError('');
    const inquiriesRef = collection(db, 'inquiries');
    const q = query(inquiriesRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: InquiryRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name ?? ''),
            company: String(data.company ?? ''),
            email: String(data.email ?? ''),
            details: String(data.details ?? ''),
            source:
              data.source === 'project_modal'
                ? 'project_modal'
                : 'contact_section',
            status:
              data.status === 'reviewed' || data.status === 'archived'
                ? data.status
                : 'new',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setInquiries(items);
        setLoadingList(false);
      },
      (error) => {
        setLoadingList(false);
        setListError('Unable to load inquiries for this account.');
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      },
    );

    return () => unsubscribe();
  }, [isOpen, authReady, isAdmin]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithStudioGoogle();
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Google sign-in failed.',
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    await signOutStudio();
  };

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setBusyId(id);
    try {
      await updateInquiryStatus(id, nextStatus);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteInquiry(id);
    } finally {
      setBusyId(null);
    }
  };

  const filteredInquiries =
    filter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === filter);

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === 'new').length,
    reviewed: inquiries.filter((i) => i.status === 'reviewed').length,
    archived: inquiries.filter((i) => i.status === 'archived').length,
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-inbox-title"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-white/[0.14] bg-[#08080A] text-[#F5F5F5]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#050505] px-6 py-4 md:px-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#929292]">
                VELKR Private Desk
              </p>
              <h2
                id="studio-inbox-title"
                className="mt-1 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em]"
              >
                Studio Inquiry Inbox
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-[#A8A8B0] hover:border-white/30 hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Studio Inbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] text-[#F5F5F5] hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            {!authReady ? (
              <div className="py-16 text-center text-sm text-[#929292]">
                Checking authentication status...
              </div>
            ) : !user ? (
              <div className="mx-auto max-w-md py-12 text-center">
                <Inbox className="mx-auto h-9 w-9 text-[#929292]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#F5F5F5]">
                  Sign in to read inquiries
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#929292]">
                  Client inquiries are encrypted in transit and restricted
                  exclusively to verified VELKR studio accounts (
                  <span className="text-[#D4D4D8]">velkr2026@gmail.com</span> or{' '}
                  <span className="text-[#D4D4D8]">
                    muhammadhaseen200@gmail.com
                  </span>
                  ).
                </p>

                {authError && (
                  <p role="alert" className="mt-4 text-xs text-[#FCA5A5]">
                    {authError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={signingIn}
                  className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface disabled:opacity-60 cursor-pointer"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {signingIn ? 'Signing in...' : 'Sign in with Google'}
                  </span>
                </button>
              </div>
            ) : !isAdmin ? (
              <div className="mx-auto max-w-md py-12 text-center">
                <h3 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                  Access restricted
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#929292]">
                  Signed in as{' '}
                  <span className="text-[#F5F5F5]">{user.email}</span>. Only
                  authorized VELKR studio admin emails can view client
                  inquiries.
                </p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F5F5] hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
                >
                  Switch Google Account
                </button>
              </div>
            ) : (
              <div>
                {/* Filter Bar & Account Bar */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/[0.08] pb-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { key: 'all', label: `All (${counts.all})` },
                        { key: 'new', label: `New (${counts.new})` },
                        { key: 'reviewed', label: `Reviewed (${counts.reviewed})` },
                        { key: 'archived', label: `Archived (${counts.archived})` },
                      ] as const
                    ).map((tab) => {
                      const active = filter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setFilter(tab.key)}
                          className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[#E4E4E7] bg-[#E4E4E7] text-[#050505]'
                              : 'border-white/[0.1] bg-[#050505] text-[#929292] hover:text-[#F5F5F5]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[#929292]">
                    Signed in as{' '}
                    <span className="text-[#D4D4D8]">{user.email}</span>
                  </p>
                </div>

                {listError && (
                  <p role="alert" className="mt-6 text-xs text-[#FCA5A5]">
                    {listError}
                  </p>
                )}

                {loadingList ? (
                  <div className="py-16 text-center text-sm text-[#929292]">
                    Loading client inquiries...
                  </div>
                ) : filteredInquiries.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="text-base text-[#D4D4D8]">
                      No inquiries in this view.
                    </p>
                    <p className="mt-1.5 text-xs text-[#929292]">
                      New submissions from the Contact form and Start a Project
                      modal appear here in real time.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 space-y-4">
                    {filteredInquiries.map((item) => {
                      const mailtoSubject = encodeURIComponent(
                        `Re: Your VELKR Studio Inquiry${item.company ? ` (${item.company})` : ''}`,
                      );
                      const isBusy = busyId === item.id;

                      return (
                        <article
                          key={item.id}
                          className="border border-white/[0.1] bg-[#0B0B0E] p-5 sm:p-6"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-white/[0.06] pb-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#929292]">
                                <span className="font-mono uppercase tracking-[0.14em] text-[#E4E4E7]">
                                  {item.status}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{formatTimestamp(item.createdAt)}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {item.source === 'project_modal'
                                    ? 'Start a Project Modal'
                                    : 'Contact Section'}
                                </span>
                              </div>

                              <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#F5F5F5]">
                                {item.name}
                                {item.company ? (
                                  <span className="font-normal text-[#929292]">
                                    {' '}
                                    · {item.company}
                                  </span>
                                ) : null}
                              </h3>

                              <a
                                href={`mailto:${item.email}?subject=${mailtoSubject}`}
                                className="mt-1 inline-block text-sm text-[#D4D4D8] hover:text-white underline underline-offset-4"
                              >
                                {item.email}
                              </a>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <a
                                href={`mailto:${item.email}?subject=${mailtoSubject}`}
                                className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/20 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:bg-white hover:text-[#050505] transition-colors"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Reply</span>
                              </a>

                              {item.status !== 'reviewed' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(item.id, 'reviewed')
                                  }
                                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 text-xs text-[#D4D4D8] hover:border-white/30 disabled:opacity-50 cursor-pointer"
                                >
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Mark Reviewed</span>
                                </button>
                              )}

                              {item.status !== 'archived' ? (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(item.id, 'archived')
                                  }
                                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 text-xs text-[#929292] hover:border-white/30 hover:text-[#F5F5F5] disabled:opacity-50 cursor-pointer"
                                >
                                  <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Archive</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(item.id, 'new')
                                  }
                                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 text-xs text-[#929292] hover:border-white/30 hover:text-[#F5F5F5] disabled:opacity-50 cursor-pointer"
                                >
                                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Reopen</span>
                                </button>
                              )}

                              <button
                                type="button"
                                disabled={isBusy}
                                aria-label={`Delete inquiry from ${item.name}`}
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex h-[38px] w-[38px] items-center justify-center border border-white/[0.12] text-[#929292] hover:border-red-400/50 hover:text-red-300 disabled:opacity-50 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[#D4D4D8]">
                            {item.details}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
