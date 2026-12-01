APM — Founder Controls & About University Update
Date: 1 December 2026

FILES
- index.html: updated GitHub-ready HTML.
- APM_Pre_Founder_Overview_Backup.html: unchanged previous version.

UPDATED
1. Founder Terminate and Restore for Clubs and Events.
   - Founder sees a red Terminate button on club/event cards.
   - Founder Admin Hub has a Manage Clubs & Events section.
   - Terminated records are hidden from the public. Founder can restore them.
2. Founder Overview (menu and Founder Admin Hub).
   - Verified Sellers: from verified_sellers.
   - All Products: from listings.
   - Visits Today: each page load/refresh increments a Firestore daily counter.
   - Unique Devices Today: approximate one per browser/device per Malaysia calendar date.
   - Daily counters use YYYY-MM-DD, Asia/Kuala_Lumpur and automatically switch at midnight.
3. About University page.
   - Everyone can open official links.
   - Only the primary founder account (keventhiran_e25101420@apm.com) sees upload/remove controls in the interface.
   - Add link name, HTTPS URL, note, and optional compressed image.
4. Event poster upload updated for mobile.
   - Accept iPhone and Android photos, convert to JPEG for preview and saving.
   - Preview stays hidden until an image is processed, avoiding a broken placeholder.
   - Maximum original file size 8MB. Image stored as compressed Base64 in Firestore.
   - Some unsupported iPhone HEIC formats may require converting to JPG.
5. Requested More menu order:
   Home, Available Clubs, Available Events, About University, About APM,
   Business Deals, My Listings, Favourite, Settings.
   - Founder Overview appears only for founder accounts.
   - Selected menu item matches active green, gold or pink theme.
   - Guests are invited to register free for My Listings and Business Deals.
6. "Install PWA" is now "Add to Home"; iPhone Guide uses white lettering.

UPLOAD
- Replace the GitHub repository index.html with the new index.html.
- Keep your existing logo, founders' photos, manifest.json, sw.js, splash music and other assets.
- If the installed PWA still shows old buttons, clear the old service-worker cache / update its cache version.

CRITICAL FIREBASE CONFIGURATION — MUST DO BEFORE PRODUCTION
The HTML cannot enforce permissions on its own. Update Firebase Firestore Security Rules:
- Founder-only approve/reject/terminate/restore on clubs and campus_events.
- Only the primary founder's authenticated UID can create/update/remove university_resources.
- Only approved sellers can create listings; only the owner or founder can edit/remove.
- Enforce five active listings with trusted server logic (not HTML alone).
- Users must not be allowed to update their own isVerified or approvalStatus.
- Do not use public 'allow read, write: if true' rules.
- Public queries for approved clubs/events should not reveal pending submissions.

NEW FIRESTORE COLLECTIONS
- university_resources : reads for everyone, writes primary founder only.
- apm_daily_visits : one document per Malaysia date, fields visits, uniqueDevices, updatedAt.

Daily visitor counting is CLIENT-SIDE and approximate. It depends on Firestore rules allowing the writes. Open unauthenticated writes to a shared counter are not secure: users/bots can forge traffic. For reliable production analytics, use Firebase Analytics / a protected server endpoint (Cloud Function + App Check / rate limits). Do NOT loosen database-wide rules to enable it.

TEST STATUS
- The JavaScript passed Node syntax validation.
- Isolated browser simulations (not live Firebase) succeeded at widths 320px, 390px and desktop with no horizontal overflow.
- Verified gate, university links, founder overview, club termination and event JPG poster submission were tested with a simulated Firebase database.
- Physical iPhone/Android devices and live Firebase security rules have NOT been tested or modified.
