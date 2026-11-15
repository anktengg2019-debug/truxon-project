# TRUXON day 1 release readiness

Date: 2026-10-23

This repository is `truxon-gps-tracking` on branch `devin/1781599555-gps-truck-tracking`. It is the app inside the opened workspace. It is not the website currently served at https://truxon--web.web.app. No production deploy or production write was performed. The platform is not production-ready.

## Source of truth

| Tree | What it is | Live site |
| --- | --- | --- |
| `Truxon-Automation\truxon-project` | GPS booking and tracking app. `index.html` is 1,580 bytes and does not load `form-firebase-connector.js`. | Not the live site |
| `TRUXON_MIRROR_RELEASE_2e1cc71` | Marketplace SPA. Detached HEAD `2e1cc71` with a large uncommitted tree. `dist\index.html` is 351,664 bytes and includes `contact-form.js`. | Closest local build. Live `index.html` is 350,469 bytes and does not include `contact-form.js`. |
| `TRUXON_PROJECT` | Marketplace SPA on `cursor/pod-option-a-notification-decouple`. `index.html` is 402,874 bytes. | Not a byte match to the live page |

Both marketplace trees name Firebase project `truxon--web`. So does this GPS app. That shared project name does not make the GPS `dist` safe to publish. Publishing it would replace the live marketplace.

`functions/payments.js` was not edited. The protected baseline and `TRUXON_PROJECT\functions\payments.js` are both SHA-256 `58F3491109E3F87A017722CBEC21C62E77FE550EA63EA236D6A627C6EB8C73CC`. The mirror copy remains `BA945E8DE9092E56C1AE3AC7563C456AA1A84EE5DD063DEB0B5E8BF309438FA9`.

## Fixed in this GPS app

| Defect | Change |
| --- | --- |
| Signup said a verification email was on its way even when `sendEmailVerification` failed | `src/auth.js` returns `verificationEmailSent`. `src/signup.js` uses that flag. |
| Booking accepted a vehicle-less or non-10-digit mobile value and stored the raw phone string | `src/form-feedback.js`, `src/booking.js`, and `src/data.js` require every field, a 10-digit mobile, and a weight above 0 and below 10000. The stored mobile is digits only. |
| Local Firestore create rule accepted any short mobile string | `firestore.rules` now requires `^[0-9]{10}$` on booking create. This file was not published. |

Backups of the edited files are in `C:\Users\del\AppData\Local\Temp\truxon-gps-backup-20261023`.

## Verified

| Command | Result |
| --- | --- |
| `node form-feedback.test.mjs` | PASS — `FORM_FEEDBACK_TESTS_PASSED` |
| `npx eslint` on the five edited source files | PASS — exit 0 |
| `npm run build` | PASS — Vite built in 9.96s |

Not run: marketplace emulator suites, payment provider tests, a production booking, and a browser pass of this GPS app. Firebase is not configured in this shell, so signup and booking were not exercised against a live project.

## Still blocked

- The live marketplace still hides transporter actions until `paymentStatus` is `PAID`, and production `assignTransportBooking` requires that exact value.
- The Firestore release package `TRUXON_FIRESTORE_RULES_RELEASE_20261023` is reviewed and unpublished.
- The pilot function candidate is not a deployable package and was not deployed.
- PhonePe, wallet credits, refunds, and settlements were not executed. `functions/payments.js` stays unchanged.
- Live hosting and local marketplace `dist` are different files. This GPS `dist` is a third, unrelated build.

## Production status

No Hosting, Functions, Firestore rules, or Storage rules were deployed. No production document was written. No payment, refund, or settlement function was called. Scheduler, IAM, billing, and secrets were not changed.

## Next action

Do not publish this GPS `dist`. Approve the marketplace Firestore rules release only, using the command in `TRUXON_FIRESTORE_RULES_RELEASE_PACKAGE.md`, after confirming the release file hash `E25407B3589061DEDDFB9A972A28592A44C82D9F4CC0997DB8E0BBB7FFE08DD1`.
