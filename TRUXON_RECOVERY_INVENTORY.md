# TRUXON recovery inventory

Date of inspection: 16 December 2026, 12:17 IST (Asia/Calcutta).

This is a read-only inventory. No application source was edited, no branch was deleted, no `.env` file was written, and nothing was deployed.

The Windows path `C:\Truxon Recovery\Truxon-Automation\truxon-project` is not mounted on this machine. The inspection used the Git checkout at `/workspace` and the GitHub repository `anktengg2019-debug/truxon-project`.

## Sources that were actually opened

| Source | Result |
| --- | --- |
| Local working tree | Present. Clean. Branch `devin/1781599555-gps-truck-tracking` at `50e008ded0791010a7952ae02901d5f977ea71e9`. |
| `origin/recovery/pre-marketplace-merge` | Present. Tip is `9378c1d0401ee6d549c583b8b07ba856601f77d9`. |
| Short hash `9378c1d` | Resolves to that same recovery tip. It was not in the local object database until this inspection fetched it. |
| `origin/devin/1783068963-migrate-marketplace-features` | Present. Tip is `099f222473f06699ea8aa5e15017ed5cc3576ddf`. Open pull request #2 into the GPS branch. Not merged. |
| `origin/main` | Present. Single commit `b62fb02fbeabc448ab35539300f083a5c9cde89d` ("Initial commit", 16 June 2026, 14:21 IST). |
| `origin/devin/1781599555-gps-truck-tracking` | Present. This is the GitHub default branch and the current checkout. |
| Other GitHub branches, tags, releases, issues | None. Four heads only. No tags. No releases. No issues. |
| Other GitHub repositories under the authenticated account | One repository: `truxon-project`. |
| Local `.env` / `.env.local` | Absent. |
| `node_modules` and `dist` in this checkout | Absent. Both are gitignored. |
| Backup directories on this machine | None found. |

Commit `2e1cc71` is not an object in this repository. GitHub returns no commit for that SHA. Branch `cursor/pod-option-a-notification-decouple` does not exist here.

## Git relationship

All three application histories share the GPS tip `50e008d` ("Add Firebase v10 Phone OTP login", 22 June 2026, 15:23 IST).

```
main (b62fb02, initial commit)
  └── GPS branch, 15 commits, tip 50e008d     ← current checkout and GitHub default
        ├── recovery/pre-marketplace-merge
        │     └── 9378c1d  15 Nov 2026, 16:12 IST
        │           "chore: save recovered TRUXON project state"
        └── devin/1783068963-migrate-marketplace-features
              └── 099f222  3 July 2026, 14:30 IST
                    "Migrate marketplace load/bidding + wallet features"
```

`9378c1d` is one commit ahead of the current checkout. It is not a descendant of the marketplace commit, and the marketplace commit is not a descendant of the recovery commit. Their merge base is `50e008d`.

A merge of the marketplace branch into the recovery snapshot would touch files both sides edited after that base: `firestore.rules`, `booking.html`, `driver.html`, `index.html`, `src/booking.js`, `src/dashboard.js`, `src/data.js`, `src/driver.js`, `src/styles.css`, and `vite.config.js`. That merge was not performed.

## What the recovery commit actually contains

`9378c1d` has 36 tracked files. Compared with `50e008d` it changes 19 files (+424 / −82 lines) and adds three files:

- `TRUXON_DAY1_RELEASE_READINESS.md`
- `src/form-feedback.js`
- `form-feedback.test.mjs`

The recovery `.gitignore` also contains a literal extra line `.env (2)`. That looks like a Windows duplicate-name artifact saved into the ignore file. `.env` itself is not committed.

`package.json` is identical on the GPS tip, the recovery tip, and the marketplace tip. Name: `truxon-gps-tracking`. Scripts: `dev`, `build`, `preview`, `lint`. Dependencies: `firebase`, `firebase-admin`, `leaflet`, `nodemailer`. There is no Razorpay, Twilio, or Firebase Functions package.

`.firebaserc` names the default project `truxon--web` on every inspected tip. `firebase.json` configures Firestore rules and Hosting (`public: dist`) only. It has no `emulators`, `storage`, or `functions` block on any tip.

`.env.example` lists client `VITE_FIREBASE_*` names plus server names `FIREBASE_SERVICE_ACCOUNT`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. No filled environment file is in Git or in this working tree. Values were not printed.

## Documented laptop trees that are not in this repository

`TRUXON_DAY1_RELEASE_READINESS.md` inside `9378c1d` is dated 23 October 2026. It describes three local Windows trees and several backup paths. Those paths were checked only as names. The files they point at are not on this machine and are not in GitHub.

| Name in the day-1 note | What the note says | Found here |
| --- | --- | --- |
| `Truxon-Automation\truxon-project` | GPS booking and tracking app. Not the live site. | This repository is that app's Git history. The Windows directory itself is not mounted. |
| `TRUXON_MIRROR_RELEASE_2e1cc71` | Marketplace SPA, detached `2e1cc71`, large uncommitted tree. Called the closest local build to the live site. | Commit `2e1cc71` is absent. Tree is absent. |
| `TRUXON_PROJECT` | Marketplace SPA on `cursor/pod-option-a-notification-decouple`. | Branch and tree are absent. |
| `C:\Users\del\AppData\Local\Temp\truxon-gps-backup-20261023` | Backups of the GPS files edited on 23 October 2026. | Directory is absent. |
| `TRUXON_FIRESTORE_RULES_RELEASE_20261023` | Reviewed, unpublished Firestore release package. | Absent. |
| `TRUXON_FIRESTORE_RULES_RELEASE_PACKAGE.md` | Named as the place that holds the unpublished rules command. | Absent. |
| `functions/payments.js` | Named, with two SHA-256 values, and described as not edited. | No `functions/` directory in any commit. |

The day-1 note states that this GPS repository is not the site served at `https://truxon--web.web.app`, and that publishing this app's `dist` would replace that live marketplace. No production check was made during this inventory.

## Component inventory

Status words: **Found** means the file or rule was read from a commit. **Missing** means it was searched for in all four branches and in this working tree and was not there. "Named only" means a document mentions it and the bytes were not found.

| Component | Status | Location | Git history | Backup | Integrity | Restoration |
| --- | --- | --- | --- | --- | --- | --- |
| Customer GPS dashboard | Found | `index.html`, `src/dashboard.js` | On GPS, recovery, and marketplace. Recovery adjusts status copy and the map. | In Git. Windows temp backup named only. | Tree hashes load. Not re-run in a browser in this phase. | Check out `9378c1d` for the recovered copy. |
| Transporter dashboard | Missing as its own page | Marketplace uses `loads.html` plus `src/nav.js` role links. | Added only in `099f222`. Not in `9378c1d`. | Git branch only. | File list verified. Behavior not executed. | Can be taken from `099f222`. Overlaps shared files. |
| Driver page | Found | `driver.html`, `src/driver.js`, `src/truckMap.js` | All three tips. Recovery adds map and publish changes. | In Git. | Source present. GPS publish still requires Firebase config. | Use `9378c1d` for the recovered driver page. |
| Admin dashboard | Missing | No admin page, route, or admin module in any tip. | Admin exists only as a role string in `src/auth.js` and Firestore rules. | None. | Confirmed by file list and rule matches. | Needs new work, or the absent `TRUXON_PROJECT` tree if it is later found. |
| Customer booking | Found | `booking.html`, `src/booking.js`, `src/data.js` | Introduced in `0444789`. Recovery tightens validation. Marketplace keeps the older booking module. | In Git. | Recovery writes `bookings` with `ownerUid`, 10-digit mobile, weight, and status `pending`. | Recovered booking code is `9378c1d`. It still asks for material and weight for every vehicle. |
| `active_bookings` | Missing | No matches in JS, HTML, or rules on any tip. | Never introduced. | None. | Search covered all fetched commits. | Do not invent a second collection. Current writes go to `bookings` only. |
| Load marketplace | Found on the marketplace branch only | `loads.html`, `post-load.html`, `src/loads.js`, `src/loadsPage.js`, `src/postLoad.js`, `src/nav.js` | Only `099f222`, 3 July 2026. Open PR #2. Absent from `9378c1d` and from the working tree. | That branch is the backup. | 1,689 insertions versus GPS. Not executed. | Restorable as files from `099f222`. Do not fast-forward recovery onto it. |
| Transporter bidding | Found on the marketplace branch only | Same load files. Rules match `/bids/{bidId}`. | Only `099f222`. | Git branch. | Rules let a transporter create a bid they own. Load owner or admin may update. | Same as loads. Not present in the recovery snapshot. |
| Wallet and UPI | Found on the marketplace branch only | `wallet.html`, `src/wallet.js`, `src/walletPage.js`. Collections `wallets` and `transactions`. | Only `099f222`. | Git branch. | Client builds `upi://pay` links. README says there is no payment-gateway confirmation. | Restorable from `099f222`. It is not a verified payment system. |
| Razorpay and webhooks | Missing | No dependency, no `functions/payments.js`, no webhook route. | Never committed. The day-1 note names `functions/payments.js` and PhonePe, not Razorpay. | Named file is absent, so its hash cannot be checked. | Confirmed absent. | Cannot restore from this repo. |
| Twilio | Missing | No dependency and no source match. | Never committed. | None. | Confirmed absent. | Cannot restore from this repo. |
| WhatsApp automation | Missing | No file and no source match. No backup folder. | Never committed. | None found. | Confirmed absent. | Nothing to restore here. |
| Firebase client | Found | `src/firebase.js`, `.firebaserc`, `.env.example` | Same client module on all three tips, including `databaseURL` from `099dc7e`. | In Git. Real client values are not in Git. | `isFirebaseConfigured` is false when env values are absent. This checkout has no `.env`. | Config file is restorable. A working project still needs the owner's Firebase web config outside Git. |
| Email OTP API | Found | `api/auth/request-otp.js`, `api/auth/verify-otp.js`, `api/_lib/*` | Unchanged between GPS, recovery, and marketplace. | In Git. | Source present. Server secrets are not in the tree. | Already on every tip. |
| Firestore rules | Found, two different versions | `firestore.rules` | GPS: users, drivers, emailOtps. Recovery adds `bookings` with a 10-digit mobile check and cancel-only owner updates. Marketplace adds loads, bids, wallets, transactions, and a looser booking update. | Both versions are in Git. The October rules-release package named in the day-1 note is absent. | Both files parse as rules text. Neither was deployed by this inventory. | Keep them separate until a reviewed rules file is chosen. Recovery rules do not know about loads or wallets. |
| Storage rules | Missing | No `storage.rules`. `firebase.json` has no storage block. | Never committed. | None. | Confirmed absent. | Nothing to preserve. Adding storage later must start from a new rules file, not a silent default. |
| Cloud Functions | Missing as a Firebase functions package | Server code is the `api/` Vercel-style OTP handlers only. | Unchanged across tips. | In Git. | No `functions/` directory. | OTP API is already present. Payment functions are not. |
| Firebase Hosting config | Found | `firebase.json` `hosting.public = dist` since `4111d0a`. | Same on all three tips. | In Git. | Config only. No `dist` in this checkout. | Do not publish this `dist`. The day-1 note says it is not the live marketplace. |
| Emulator configuration | Missing | No emulator block and no emulator wiring in `src/firebase.js`. | The only "emulator" string is the day-1 note saying marketplace emulator suites were not run. | None. | Confirmed absent. | There is no saved emulator setup to preserve. |
| Live tracking | Found | Leaflet map, `drivers` collection, 5-second publish in `src/driver.js`. | Since `feb3f89`, with recovery edits in `src/truckMap.js` and `src/driver.js`. | In Git. | Demo mode exists when Firebase env is missing. Live Firestore mode was not executed in this phase. | Recovered map code is on `9378c1d`. |
| POD | Missing | No upload page, Storage call, or POD field. | Never committed. The day-1 note's "pod" mention is the branch name `cursor/pod-option-a-notification-decouple`, which is absent. | None. | Confirmed absent. | Cannot restore from this repo. |
| Notifications | Missing as a product module | No notification collection or sender. | The named branch `cursor/pod-option-a-notification-decouple` is absent. | None. | Confirmed absent. | Cannot restore from this repo. |
| EV spare parts | Missing | No vendor, product, or catalogue files. | Never committed. | None. | Confirmed absent. | New work, unless the absent marketplace SPA is recovered from the laptop. |
| Auth | Found | `login.html`, `signup.html`, `src/auth.js`, `src/login.js`, `src/signup.js` | Google, email OTP, email/password, and phone OTP code are in the tree. Recovery records whether the verification email actually sent. | In Git. | Not executed against Firebase in this phase. | Use `9378c1d` for the recovered auth fixes. |
| Tests | One unit file on recovery only | `form-feedback.test.mjs` | Added in `9378c1d`. No npm test script. | In Git. | Not re-run in this inventory. The day-1 note says `node form-feedback.test.mjs` passed on 23 October 2026. | The file can be checked out with the recovery commit. That note is not a new test run. |
| Open pull requests | Found | PR #1 GPS into `main`, still open. PR #2 marketplace into the GPS branch, still open. | PR #2 is exactly `099f222`. | GitHub. | Titles and head SHAs match the fetched tips. | Leave both open. Neither was merged. |

## Last known states

1. **Current checkout.** `50e008d` on 22 June 2026. GPS tracking, auth, and the original booking module. This is what the Files panel is showing. It does not contain the 15 November recovery edits or the July marketplace files.

2. **Recovered snapshot in Git.** `9378c1d` on 15 November 2026, 16:12 IST. It is the GPS app plus booking validation, owner-scoped booking reads, stricter booking rules, map tweaks, and the day-1 readiness note. It does not contain loads, bids, wallet, UPI, POD, admin, storage, functions, or the EV catalogue.

3. **Marketplace work that exists in this repo.** `099f222` on 3 July 2026. Loads, bids, wallet, and UPI deep links, with matching Firestore rules. It does not contain the November booking-validation fixes. It is an open, unmerged pull request.

4. **Live marketplace described by the day-1 note.** A separate SPA and `functions/payments.js`, identified by commit `2e1cc71` and branch `cursor/pod-option-a-notification-decouple`. Those objects are not in this GitHub repository and not on this machine. They cannot be restored from here.

## Phase 1 conclusion

The best Git source for the recovered GPS and booking app is `recovery/pre-marketplace-merge` at `9378c1d0401ee6d549c583b8b07ba856601f77d9`. The best Git source for load bidding and the wallet is `devin/1783068963-migrate-marketplace-features` at `099f222473f06699ea8aa5e15017ed5cc3576ddf`. They diverged from the same parent and should stay separate until the overlapping files are reconciled on a new branch.

The previous live marketplace, payment functions, storage rules, POD, notifications, and EV spare-parts catalogue are not in the recovered Git snapshot. No local backup of those trees was found on this machine.

Phase 2 has not started. The recovery branch was not checked out and was not modified.
