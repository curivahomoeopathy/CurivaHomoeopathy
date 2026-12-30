import { auth, db, doc, getDoc, serverTimestamp, setDoc } from '../lib/firebase';

export type AccountDeletionRequestStatus =
  | 'requested'
  | 'in_review'
  | 'completed'
  | 'declined';

export type AccountDeletionRequest = {
  status: AccountDeletionRequestStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
};

function assertVerifiedOwner(uid: string): void {
  const user = auth.currentUser;
  if (!user || user.uid !== uid) {
    throw new Error('Sign in to your own Curiva account before viewing this request.');
  }
  if (!user.emailVerified) {
    throw new Error('Verify your account email before submitting an account-deletion request.');
  }
}

function readRequestData(data: Record<string, unknown>): AccountDeletionRequest {
  const allowed: AccountDeletionRequestStatus[] = [
    'requested',
    'in_review',
    'completed',
    'declined',
  ];
  if (!allowed.includes(data.status as AccountDeletionRequestStatus)) {
    throw new Error('Curiva returned an unrecognised privacy-request status.');
  }
  return {
    status: data.status as AccountDeletionRequestStatus,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export async function getAccountDeletionRequest(uid: string): Promise<AccountDeletionRequest | null> {
  assertVerifiedOwner(uid);
  const snapshot = await getDoc(doc(db, 'privacyRequests', uid));
  return snapshot.exists() ? readRequestData(snapshot.data()) : null;
}

export async function submitAccountDeletionRequest(uid: string): Promise<AccountDeletionRequest> {
  assertVerifiedOwner(uid);
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to your own Curiva account before submitting this request.');
  // Refresh the token so a recently verified email claim is included in the
  // Firestore request evaluated by the security rules.
  await user.getIdToken(true);
  const requestRef = doc(db, 'privacyRequests', uid);
  const current = await getDoc(requestRef);
  if (current.exists()) return readRequestData(current.data());

  try {
    await setDoc(requestRef, {
      uid,
      type: 'account-deletion',
      status: 'requested',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // Two tabs can submit at the same time. If the owner-only create already
    // won in the other tab, return its status rather than attempting an update.
    const raced = await getDoc(requestRef).catch(() => null);
    if (raced?.exists()) return readRequestData(raced.data());
    throw error;
  }

  const saved = await getDoc(requestRef);
  if (!saved.exists()) {
    throw new Error('Curiva could not confirm that the deletion request was saved. Please check your connection and try again.');
  }
  return readRequestData(saved.data());
}
