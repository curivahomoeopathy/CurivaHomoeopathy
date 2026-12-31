import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const indexHtml = read('../index.html');
const netlify = read('../netlify.toml');
const serviceWorker = read('../public/sw.js');
const firebaseClient = read('../src/lib/firebase.ts');
const appBootstrap = read('../src/appBootstrap.ts');
const studyToolkit = read('../src/context/StudyToolkitContext.tsx');
const studyWorkspaceService = read('../src/services/studentStudyWorkspaceService.ts');
const userService = read('../src/services/userService.ts');
const profilePage = read('../src/pages/Profile.tsx');
const questionService = read('../src/services/questionService.ts');
const firestoreRules = read('../firestore.rules');
const server = read('../server.ts');
const aiCanvas = read('../src/components/MateriaMedicaCanvas.tsx');
const analytics = read('../src/lib/analytics.ts');
const contactPage = read('../src/pages/Contact.tsx');
const newsletter = read('../src/components/LeadCapture.tsx');
const privacyPolicy = read('../src/pages/PrivacyPolicy.tsx');
const securityPolicy = read('../SECURITY.md');
const controls = read('../docs/PRIVACY_SECURITY_CONTROLS.md');
const safeHtml = read('../src/components/SafeHtmlContent.tsx');
const hairGuide = read('../src/pages/HairFallGuide.tsx');
const cbcGuide = read('../src/pages/CbcHandbook.tsx');
const adminLinkAudit = read('../src/pages/AdminLinkAudit.tsx');
const nativeAndroidScript = read('../scripts/apply-native-android.mjs');
const nativeAndroidVerifier = read('../scripts/verify-native-android.mjs');
const nativeMainActivity = read('../native-android/MainActivity.kt');
const nativeProgressSync = read('../src/native-app/nativeProgressSync.ts');
const nativeAppEntry = read('../src/native-app/NativeAppEntry.tsx');
const nativeLearningApp = read('../src/native-app/NativeLearningApp.tsx');
const verifyWorkflow = read('../.github/workflows/verify-curiva.yml');

test('HTML has no inline scripts or embedded styles; boot assets are same-origin', () => {
  const scriptTags = [...indexHtml.matchAll(/<script\b([^>]*)>/gi)].map(match => match[1]);
  assert.ok(scriptTags.length >= 2); // theme initializer and application entry; Razorpay is lazy-loaded.
  for (const attributes of scriptTags) {
    assert.match(attributes, /\bsrc\s*=/i);
    assert.doesNotMatch(attributes, /\bon[a-z]+\s*=/i);
  }
  assert.doesNotMatch(indexHtml, /<style\b/i);
  assert.match(indexHtml, /\/theme-init\.js/);
  assert.match(indexHtml, /\/boot\.css/);
  assert.match(indexHtml, /\/src\/main\.tsx/);
});

test('production CSP allows required Google sign-in origins without inline scripts or arbitrary hosts', () => {
  const policy = netlify.split('\n').find(line => line.includes('Content-Security-Policy ='));
  assert.ok(policy);
  const sources = (name) => {
    const directive = policy.split(';').find(part => part.trim().startsWith(name + ' ')) || '';
    return new Set(directive.trim().split(/\s+/).slice(1));
  };
  const script = sources('script-src');
  const connect = sources('connect-src');
  const frame = sources('frame-src');
  const style = sources('style-src');
  const styleElement = sources('style-src-elem');

  assert.ok(script.has("'self'"));
  assert.ok(script.has('https://checkout.razorpay.com'));
  assert.ok(script.has('https://apis.google.com'));
  assert.ok(script.has('https://accounts.google.com'));
  assert.ok(connect.has('https://apis.google.com'));
  assert.ok(connect.has('https://accounts.google.com'));
  assert.ok(frame.has('https://accounts.google.com'));
  assert.ok(frame.has("'self'"));
  assert.ok(frame.has('https://app.netlify.com'));
  assert.ok(style.has('https://accounts.google.com'));
  assert.ok(styleElement.has('https://accounts.google.com'));
  // Permit only the exact checkout style block reported by the browser; no blanket inline-style allowance.
  assert.ok(styleElement.has("'sha256-VYoJM+B5VwF3YDs5YIEt5XASBqk8M2apkiuz5wugOu4='"));

  // No path-substring allowlists: exact trusted origins avoid ambiguous URL matching.
  assert.doesNotMatch(policy, /https:\/\/(?:apis\.google\.com\/js|accounts\.google\.com\/(?:gsi|o\/fedcm))\//);
  assert.equal(script.has("'unsafe-inline'"), false);
  assert.match(policy, /script-src-attr 'none'/);
  assert.match(policy, /object-src 'none'/);
  assert.match(policy, /frame-ancestors 'none'/);
  assert.match(policy, /base-uri 'self'/);
  assert.match(policy, /upgrade-insecure-requests/);

  // Firebase's supported same-origin helper proxy enables redirect fallback on Netlify.
  const authProxyIndex = netlify.indexOf('from = "/__/auth/*"');
  const spaFallbackIndex = netlify.indexOf('from = "/*"');
  assert.ok(authProxyIndex >= 0 && authProxyIndex < spaFallbackIndex);
  const authProxyRule = netlify.slice(authProxyIndex, spaFallbackIndex);
  assert.ok(authProxyRule.includes('to = "https://gen-lang-client-0830179867.firebaseapp.com/__/auth/:splat"'));
  assert.ok(authProxyRule.includes('status = 200'));
  assert.ok(authProxyRule.includes('force = true'));
  assert.ok(firebaseClient.includes('deploy-preview-65--curivahomoeopathy.netlify.app'));
  assert.ok(firebaseClient.includes('authDomain: currentHostname'));
  assert.ok(firebaseClient.includes('initializeApp(runtimeFirebaseConfig)'));
  assert.match(netlify, /for = "\/api\/\*"/);
  assert.match(netlify, /Cache-Control = "private, no-store/);
});

test('service worker caches only public static resources and excludes sensitive routes', () => {
  const cacheAssets = serviceWorker.match(/const ASSETS_TO_CACHE = \[([\s\S]*?)\];/);
  assert.ok(cacheAssets);
  assert.doesNotMatch(cacheAssets[1], /['"]\/['"]|index\.html/);
  assert.match(serviceWorker, /SENSITIVE_PATH/);
  assert.match(serviceWorker, /\\.netlify/);
  assert.match(serviceWorker, /profile/);
  assert.match(serviceWorker, /admin/);
  assert.match(serviceWorker, /request\.headers\.has\('authorization'\)/);
  assert.match(serviceWorker, /request\.headers\.has\('cookie'\)/);
  assert.match(serviceWorker, /request\.destination/);
  assert.match(serviceWorker, /request\.headers\.get\('accept'\).*text\/html/);
  assert.match(serviceWorker, /response\.headers\.get\('cache-control'\)/);
  assert.match(serviceWorker, /response\.headers\.has\('set-cookie'\)/);
  assert.match(serviceWorker, /vary === '\*'/);
  assert.doesNotMatch(serviceWorker, /cache\.put\(event\.request/);
});

test('general Netlify API edge quota remains configured without provider-specific AI routes', () => {
  assert.ok(!netlify.includes('/api/gemini'));
  assert.ok(!netlify.includes('GEMINI_API_KEY'));
  assert.ok(!netlify.includes('@google/genai'));
  const apiStart = netlify.indexOf('from = "/api/*"');
  assert.ok(apiStart >= 0);
  const nextAfterApi = netlify.indexOf('[[redirects]]', apiStart + 1);
  const apiRule = netlify.slice(apiStart, nextAfterApi === -1 ? netlify.length : nextAfterApi);
  assert.match(apiRule, /window_limit = 120/);
  assert.match(apiRule, /window_size = 60/);
  assert.ok(apiRule.includes('aggregate_by = ["ip", "domain"]'));
});

test('Firebase App Check is supported for web when an environment site key is configured', () => {
  assert.match(firebaseClient, /initializeAppCheck/);
  assert.match(firebaseClient, /ReCaptchaEnterpriseProvider/);
  assert.match(firebaseClient, /ReCaptchaV3Provider/);
  assert.match(firebaseClient, /VITE_FIREBASE_APPCHECK_ENTERPRISE_SITE_KEY/);
  assert.ok(firebaseClient.indexOf('new ReCaptchaEnterpriseProvider') < firebaseClient.indexOf('new ReCaptchaV3Provider'));
  assert.match(firebaseClient, /VITE_FIREBASE_APPCHECK_SITE_KEY/);
  assert.match(firebaseClient, /isTokenAutoRefreshEnabled: true/);
  assert.match(firebaseClient, /!Capacitor\.isNativePlatform\(\)/);
  assert.match(firebaseClient, /firebaseAppCheckConfigured = false/);
  assert.match(firebaseClient, /firebaseAppCheckConfigured = true/);
  assert.doesNotMatch(firebaseClient, /export const firebaseAppCheckConfigured = Boolean/);
});

test('privacy policy distinguishes the offline Android APK from website account sync', () => {
  assert.match(privacyPolicy, /standalone Jetpack Compose Android APK has no account sign-in or cloud sync/);
  assert.match(privacyPolicy, /excluded from Android cloud backup and device-to-device transfer/);
  assert.match(privacyPolicy, /Account-enabled learning workspace.*may sync a limited study-progress snapshot/);
});

test('Netlify build configuration contains no unused dummy provider credentials', () => {
  assert.doesNotMatch(netlify, /CLOUDFLARE_(?:ZONE_ID|API_KEY|EMAIL|API_TOKEN)/);
  assert.doesNotMatch(netlify, /dummy_(?:zone_id|api_key|email|api_token)/i);
});

test('CI reports fresh full-tree and production-only npm audit results', () => {
  assert.match(verifyWorkflow, /npm audit --json/);
  assert.match(verifyWorkflow, /npm audit --omit=dev --json/);
  assert.match(verifyWorkflow, /production-only/);
  assert.match(verifyWorkflow, /fixAvailable/);
});

test('native progress is audience-partitioned and practitioner data never enters the student cloud document', () => {
  assert.match(nativeProgressSync, /progressStorageKey\(audience, 'completed-lessons'\)/);
  assert.match(nativeProgressSync, /if \(uid && audience === 'student'\)/);
  assert.match(nativeAppEntry, /if \(nextUser && persistedAudience === 'student'\) prepareNativeAccountProgress/);
  assert.match(nativeAppEntry, /const \[audienceReady, setAudienceReady\] = useState\(false\)/);
  assert.match(nativeAppEntry, /if \(!user \|\| !audienceReady \|\| audience !== 'student'\)/);
  assert.match(nativeAppEntry, /prepareNativeGuestProgress\(audience\)/);
  assert.match(nativeLearningApp, /curiva-native:\$\{workspaceAudience\}:\$\{key\}/);
});

test('account-enabled native progress reset clears Firestore and local cache without sync races', () => {
  assert.match(nativeProgressSync, /const accountLocks = new Map<string, Promise<void>>\(\)/);
  assert.match(nativeProgressSync, /async function withAccountLock/);
  assert.match(nativeProgressSync, /await withAccountLock\(uid, async \(\) =>/);
  assert.match(nativeProgressSync, /export async function clearNativeProgress\(uid: string \| null, audience: NativeAudience = 'student'\)/);
  assert.match(nativeProgressSync, /\.\.\.EMPTY_PROGRESS/);
  assert.match(nativeProgressSync, /localStorage\.removeItem\(CACHE_PREFIX \+ owner\)/);
  assert.match(nativeProgressSync, /curiva-native-progress-restored/);
  assert.match(nativeAppEntry, /await clearNativeProgress\(user\?\.uid \|\| null, audience\)/);
  assert.match(nativeAppEntry, /onResetProgress=\{handleResetProgress\}/);
  assert.match(nativeLearningApp, /Reset your study progress\?/);
  assert.match(nativeLearningApp, /Progress could not be reset/);
  assert.match(nativeLearningApp, /bookmarks and (?:your )?account will remain/i);

  const progressRuleStart = firestoreRules.indexOf('match /nativeLearningProgress/{userId}');
  const progressRuleEnd = firestoreRules.indexOf('// --- Collection: Private Student Study Workspace', progressRuleStart);
  const progressRule = firestoreRules.slice(progressRuleStart, progressRuleEnd);
  assert.match(progressRule, /allow get: if isOwner\(userId\)/);
  assert.match(progressRule, /allow list: if false/);
  assert.match(progressRule, /allow create, update: if isOwner\(userId\) && isValidNativeLearningProgress/);
  assert.match(progressRule, /allow delete: if false/);
});

test('account-enabled native progress disclosure documents synced fields and sign-out limits', () => {
  assert.match(privacyPolicy, /Capacitor-based app shell/);
  assert.match(privacyPolicy, /quiz subject\/date\/scores/);
  assert.match(privacyPolicy, /reset the synced progress from the Progress screen/);
  assert.match(privacyPolicy, /Signing out stops subsequent sync but does not itself delete previously synced progress/);
  assert.match(controls, /write is serialized with background sync/i);
  assert.match(controls, /Bookmarks are deliberately retained/);
});

test('native Android does not register the website service worker', () => {
  assert.match(appBootstrap, /Capacitor\.isNativePlatform\(\)/);
  assert.match(appBootstrap, /registerPublicStaticServiceWorker/);
  assert.match(appBootstrap, /import\.meta\.env\.DEV/);
});

test('guest Study Toolkit stays tab-local while signed-in My Study syncs to a private owner workspace', () => {
  assert.match(studyToolkit, /sessionStorage/);
  assert.match(studyToolkit, /curiva-study-toolkit-v2-session/);
  assert.match(studyToolkit, /syncStudentStudyWorkspace/);
  assert.match(studyToolkit, /clearStudentStudyWorkspace/);
  assert.match(studyToolkit, /scopedSyncBaseStorageKey/);
  assert.doesNotMatch(studyToolkit, /studyToolkitProgress|runTransaction|onSnapshot|setDoc|updateDoc/);
  assert.match(studyToolkit, /clearLegacyPersistentWorkspace/);
  assert.match(studyToolkit, /includeLegacyGuestKeys/);
  assert.match(studyWorkspaceService, /studentStudyWorkspaces/);
  assert.match(studyWorkspaceService, /assertCurrentOwner/);
  assert.match(studyWorkspaceService, /mergeStudyToolkitStates/);
  assert.match(studyWorkspaceService, /clearStudentStudyWorkspace/);
  assert.match(firestoreRules, /match \/studentStudyWorkspaces\/{userId}/);
});

test('native Android preferences are excluded from cloud backup and device transfer', () => {
  assert.match(nativeAndroidScript, /android:allowBackup/);
  assert.match(nativeAndroidScript, /android:fullBackupContent/);
  assert.match(nativeAndroidScript, /android:dataExtractionRules/);
  assert.match(nativeAndroidScript, /curiva_backup_rules\.xml/);
  assert.match(nativeAndroidScript, /curiva_data_extraction_rules\.xml/);
  assert.match(nativeAndroidScript, /device-transfer/);
  assert.match(nativeAndroidVerifier, /android:allowBackup="false"/);
  assert.match(nativeAndroidVerifier, /Android 12\+ cloud backup and device-transfer rules are missing/);
});

test('native Android exposes an explicit local-data reset and warns against patient data', () => {
  assert.match(nativeMainActivity, /Erase all local study data/);
  assert.match(nativeMainActivity, /prefs\.edit\(\)\.clear\(\)\.apply\(\)/);
  assert.match(nativeMainActivity, /Never enter real patient information/);
  assert.match(nativeMainActivity, /filter \{ character -> !Character\.isISOControl\(character\) \}\.take\(40\)/);
});

test('profile and bookmarks do not persist browsing or free-text study data to Firestore', () => {
  assert.match(userService, /sessionStorage/);
  assert.match(userService, /async trackActivity\(_type: string, _details: string\)/);
  assert.match(userService, /async toggleBookmark/);
  assert.doesNotMatch(userService, /collection\(db,\s*['"]kits['"]|collection\(db,\s*['"]screenings['"]/);
  assert.doesNotMatch(profilePage, /collection\(db,\s*['"]kits['"]|collection\(db,\s*['"]screenings['"]/);
  assert.doesNotMatch(profilePage, /clinicAddress|setDoc\(doc\(db,\s*['"]kits|setDoc\(doc\(db,\s*['"]screenings/);
});

test('Firestore denies all client reads and writes to legacy patient-like collections', () => {
  for (const collection of ['kits', 'screenings', 'studyToolkitProgress']) {
    const start = firestoreRules.indexOf('match /' + collection + '/{');
    assert.notEqual(start, -1);
    const close = firestoreRules.indexOf('\n    }', start);
    const block = firestoreRules.slice(start, close + 6);
    assert.match(block, /allow read, write: if false/);
  }
  assert.match(firestoreRules, /function isAdmin\(\)[\s\S]*?exists\(\/databases\/\$\(database\)\/documents\/admins\/\$\(request\.auth\.uid\)\)/);
  assert.match(firestoreRules, /data\.active == true/);
  assert.doesNotMatch(firestoreRules, /premmore0552@gmail\.com/);
  assert.match(firestoreRules, /match \/admins\/{adminId}[\s\S]*?allow create, update, delete: if false/);
});

test('profile schema and update rules deny role escalation and extra contact/clinic fields', () => {
  const start = firestoreRules.indexOf('match /users/{userId}');
  const end = firestoreRules.indexOf('// --- Collection: Native learning progress');
  const userRule = firestoreRules.slice(start, end);
  assert.match(userRule, /allow list: if false/);
  assert.match(userRule, /allow delete: if false/);
  assert.doesNotMatch(userRule, /phoneNumber|clinicAddress|studyStats|streakCount|lastActiveDate/);
});

test('public question submissions are anonymous by default, bounded and pending-only', () => {
  const questionWrite = questionService.slice(questionService.indexOf('async submitQuestion'), questionService.indexOf('async getMyQuestions'));
  assert.match(questionWrite, /validateSubmittedText/);
  assert.match(questionWrite, /status: QuestionStatus\.PENDING/);
  assert.doesNotMatch(questionWrite, /userEmail:|userName:/);
  const start = firestoreRules.indexOf('match /questions/{questionId}');
  const end = firestoreRules.indexOf('// ---', start + 10);
  const questionRule = firestoreRules.slice(start, end);
  assert.match(questionRule, /isValidQuestion\(incoming\(\)\)/);
  assert.match(questionRule, /allow update: if isAdmin\(\)/);
  assert.match(questionRule, /allow delete: if isAdmin\(\)/);
});

test('Firestore client diagnostics never log or return user identity', () => {
  const start = firebaseClient.indexOf('export function handleFirestoreError');
  const end = firebaseClient.indexOf('// Safe connection check for Firestore', start);
  assert.ok(start >= 0 && end > start);
  const handler = firebaseClient.slice(start, end);
  assert.doesNotMatch(handler, /currentUser\?\.uid|currentUser\?\.email|providerData|emailVerified/);
  assert.doesNotMatch(handler, /authInfo|userId:\s*auth/);
  assert.doesNotMatch(handler, /error:\s*errMsg/);
  assert.match(handler, /collection/);
  assert.match(handler, /Cloud data operation failed/);
});

test('payment webhook diagnostics do not log internal order identifiers', () => {
  assert.doesNotMatch(server, /has no customer email[^\n]*orderId/i);
  assert.match(server, /Captured payment webhook is missing a customer contact field/);
});

test('analytics and fake collection forms stay disabled', () => {
  assert.match(analytics, /Deliberately disabled/);
  assert.doesNotMatch(analytics, /^\s*(?:window\.)?gtag\s*\(/m);
  assert.doesNotMatch(analytics, /^\s*console\.log\s*\(/m);
  assert.match(contactPage, /does not currently operate a verified online feedback inbox/);
  assert.doesNotMatch(contactPage, /wa\.me\/|onSubmit=/);
  assert.match(newsletter, /Newsletter subscriptions are not currently enabled/);
});

test('dynamic content is rendered through a strict HTML allowlist, never raw innerHTML', () => {
  for (const page of [hairGuide, cbcGuide, adminLinkAudit]) {
    assert.doesNotMatch(page, /dangerouslySetInnerHTML/);
  }
  assert.match(hairGuide, /SafeHtmlContent/);
  assert.match(cbcGuide, /SafeHtmlContent/);
  assert.match(adminLinkAudit, /SafeHtmlContent/);
  assert.match(safeHtml, /forbiddenTags/);
  assert.match(safeHtml, /script/);
  assert.match(safeHtml, /iframe/);
  assert.match(safeHtml, /safeHref/);
  assert.match(safeHtml, /noopener noreferrer nofollow/);
  assert.doesNotMatch(safeHtml, /dangerouslySetInnerHTML/);
});

test('privileged appointment and account-linked payment actions require verified email', () => {
  assert.match(server, /if \(!identity\.emailVerified\)/);
  assert.match(server, /if \(!identity\.emailVerified \|\| !appointmentAdminUids\(\)\.includes\(identity\.uid\)\)/);
  assert.match(server, /if \(!verifiedOrderUser\.emailVerified\)/);
  assert.match(server, /!verifiedUser\.emailVerified/);
});

test('privacy and security notices document implemented controls and known gaps', () => {
  assert.match(privacyPolicy, /does not provide generative AI/i);
  assert.match(privacyPolicy, /best-effort/);
  assert.match(privacyPolicy, /Legacy records/);
  assert.match(privacyPolicy, /Automated deletion of every account and provider record is not yet implemented/);
  assert.match(securityPolicy, /Private vulnerability reporting/);
  assert.match(controls, /zero vulnerabilities for the full dependency tree/);
  assert.match(controls, /zero for the production-only tree/);
  assert.match(controls, /penetration test/i);
});

test('account-deletion requests are owner-controlled and the profile does not claim unrecorded medical review', () => {
  const privacyRequestService = read('../src/services/privacyRequestService.ts');

  assert.match(firestoreRules, /match \/privacyRequests\/\{userId\}/);
  assert.match(firestoreRules, /incoming\(\)\.type == 'account-deletion'/);
  assert.match(firestoreRules, /incoming\(\)\.status in \['in_review', 'completed', 'declined'\]/);
  assert.match(privacyRequestService, /emailVerified/);
  assert.match(privacyRequestService, /serverTimestamp\(\)/);
  assert.doesNotMatch(privacyRequestService, /patientName|symptoms|medicalHistory|freeText/i);
  assert.match(profilePage, /Request account deletion/);
  assert.match(privacyPolicy, /Submission is not immediate deletion/);
  assert.doesNotMatch(profilePage, /Content medically verified by standard BHMS Curriculum Experts/);
  assert.doesNotMatch(profilePage, /Last Updated: July 2026/);
});

test('legacy homepage copy does not advertise AI clinical tools or unsupported remedy matching', () => {
  assert.doesNotMatch(read('../src/pages/Home.tsx'), /advanced AI clinical tools/i);
  assert.doesNotMatch(read('../src/pages/Home.tsx'), /mapping hemogram values to classical chronic miasms/i);
  assert.match(read('../src/pages/Home.tsx'), /does not diagnose, prescribe/);
});

