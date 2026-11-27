import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const STUDIO_ADMIN_EMAILS = [
  'muhammadhaseen200@gmail.com',
  'velkr2026@gmail.com',
] as const;

export function isAuthorizedStudioAdmin(user: User | null): boolean {
  if (!user || !user.emailVerified || !user.email) return false;
  return (STUDIO_ADMIN_EMAILS as readonly string[]).includes(
    user.email.toLowerCase(),
  );
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export type InquirySource = 'contact_section' | 'project_modal';
export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export interface InquiryRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  details: string;
  source: InquirySource;
  status: InquiryStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface SubmitInquiryInput {
  name: string;
  company?: string;
  email: string;
  details: string;
  source: InquirySource;
}

export const INQUIRY_LIMITS = {
  NAME_MIN: 1,
  NAME_MAX: 100,
  COMPANY_MAX: 120,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  DETAILS_MIN: 12,
  DETAILS_MAX: 3000,
} as const;

export async function submitProjectInquiry(
  input: SubmitInquiryInput,
): Promise<string> {
  const cleanName = input.name.trim().slice(0, INQUIRY_LIMITS.NAME_MAX);
  const cleanCompany = (input.company ?? '')
    .trim()
    .slice(0, INQUIRY_LIMITS.COMPANY_MAX);
  const cleanEmail = input.email.trim().slice(0, INQUIRY_LIMITS.EMAIL_MAX);
  const cleanDetails = input.details.trim().slice(0, INQUIRY_LIMITS.DETAILS_MAX);

  if (cleanName.length < INQUIRY_LIMITS.NAME_MIN) {
    throw new Error('Please enter your name.');
  }
  if (
    cleanEmail.length < INQUIRY_LIMITS.EMAIL_MIN ||
    !INQUIRY_LIMITS.EMAIL_REGEX.test(cleanEmail)
  ) {
    throw new Error('Please enter a valid email address.');
  }
  if (cleanDetails.length < INQUIRY_LIMITS.DETAILS_MIN) {
    throw new Error(
      `Please share a brief overview of your project goals (at least ${INQUIRY_LIMITS.DETAILS_MIN} characters).`,
    );
  }

  const docRef = doc(collection(db, 'inquiries'));
  const path = `inquiries/${docRef.id}`;

  try {
    await setDoc(docRef, {
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      details: cleanDetails,
      source: input.source,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function signInWithStudioGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutStudio(): Promise<void> {
  await signOut(auth);
}
