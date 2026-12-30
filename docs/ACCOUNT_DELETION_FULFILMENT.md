# Account-deletion request fulfilment

## Scope

The Profile page can create one minimal request at `privacyRequests/{uid}` for a signed-in account whose email is verified. The record contains only the account UID, request type, status, and timestamps. The account owner can read the status but cannot alter or delete the request. A privileged administrator can list and review requests.

**Submitting a request does not delete the account or any records.** This is deliberate. Curiva has multiple data stores and some records may be subject to payment, fraud-prevention, dispute or other legal retention obligations. Do not mark a request completed until every required step has been checked.

## Administrator procedure

1. Open the production Firebase project and confirm the request document exists at `privacyRequests/{uid}`. Verify the account UID and check the Firebase Authentication user record. Do not rely on an email address copied from a message.
2. Change the request status to `in_review` using the privileged Firebase Console/Admin SDK. Set `reviewedAt`, `reviewedBy`, and `updatedAt` to the current server time. The Firestore rules also allow an authenticated, active administrator to make this status update.
3. Inventory records for that UID before deletion. At minimum check:
   - Firebase Authentication user;
   - `users/{uid}` profile;
   - `nativeLearningProgress/{uid}`;
   - `studentStudyWorkspaces/{uid}` and its `tasks`, `notes`, `cards`, `sessions`, `readingLogs`, and `reflections` subcollections;
   - matching `questions` and `appointmentRequests` documents;
   - `orders` and any payment-provider fulfilment references;
   - legacy `kits`, `screenings`, and `studyToolkitProgress` records;
   - any Storage objects or external provider records associated with the UID.
4. Decide which records may be deleted and which must be retained. For payment, fraud, dispute, security or statutory records, document the specific reason and retention period. Obtain legal advice where the retention basis is unclear. Do not retain study notes or unrelated personal data merely because deletion is inconvenient.
5. Export only the minimum audit material required by the approved retention policy. Do not download or email large user-data exports unless the request and identity have been verified and the transfer is protected.
6. Delete eligible user-owned records and nested subcollections using a privileged, controlled process. Firestore client-side document deletion does not recursively delete subcollections. Do not weaken the client security rules to make bulk deletion easier.
7. Delete the Firebase Authentication identity only after the record inventory and required deletions/retentions are complete. Check Storage and configured email/payment/calendar providers separately; removing a Firestore profile does not remove external copies.
8. Update the request status to `completed` (or `declined` with a documented reason outside the request document) and set the review fields. Retain only the minimum request/audit metadata required by the retention schedule.
9. Verify that the account can no longer sign in and that the deleted records are no longer accessible. Record the UID, actions, operator, timestamp and any retained categories in the restricted audit record.

## Safety and release requirements

- Never paste real patient or user data into a GitHub issue, pull request, test fixture, or public document.
- Use synthetic test accounts and synthetic records for emulator and preview tests.
- Do not claim complete account deletion until Firebase Auth, Firestore nested collections, Storage, and all applicable provider-held data have been considered.
- Do not publish a deletion-completion SLA until staffing, retention rules and provider processes support it.
- A complete self-service deletion pipeline requires a separately reviewed server-side implementation, privileged identity deletion, recursive subcollection handling, provider cleanup and audit logging. This runbook is the current controlled manual process, not an automated erasure service.
