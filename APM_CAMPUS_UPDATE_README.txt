APM — CAMPUS NAVIGATION & MOBILE UPDATE
Updated: 1 December 2026

UPLOAD
1. Download index.html and replace ONLY the index.html file in your GitHub Pages repository.
2. Keep the other website files in place. In particular, keep market-logo.png, founder1.jpg, founder2.jpg, splashscreenbgm.mp3, manifest.json and sw.js.
3. After deploying, refresh the website. On iPhone/Android home-screen apps, close/reopen the PWA; an old service-worker cache may temporarily show the previous version.

CHANGES
- Bottom menu: Home, Clubs, Events, Favourite, Settings.
- Three-line (hamburger) menu: My Listings, Deals, About APM, Settings.
- Clubs and Events moved from the Home feed into separate tidy pages.
- Club logos are now fixed-size, and long club names wrap naturally on phones.
- Events can include an optional photo/poster. Poster uploads are resized and compressed before saving to a new 'poster' field in Firestore's campus_events collection.
- Verified sellers can choose Gold & Silver or Pink & White. Theme choice is saved on their current device/browser.
- Guests and pending registrations retain the Green & Light Blue theme.
- Settings shows a first name, date joined, seller status and number of listing slots used, with no public personal profile details.
- Deals shows the existing founder1.jpg asset and a prefilled Founder WhatsApp collaboration message. No new payment features are added.
- Improved readable text contrast: black text on light surfaces, white on dark action buttons such as red terminate.
- Login errors now offer short guidance. Repeated account registration gives a friendly already-registered notice rather than a red Firebase technical error.
- Guests can save favourites on their own device; not synced to an account.
- The floating Post button appears on Home and My Listings only.
- Premium, subscriptions and sponsored advertising remain hidden during the university pilot.

FIREBASE AND SECURITY
- Existing Firebase configuration was preserved. You must check Firebase rules before opening the university pilot to students. Rules must restrict listing edits to owners, approval changes to admins, and enforce posting limits server-side.
- 'campus_events' now stores an optional 'poster' Base64 string. Uploaded event posters stay pending until the Founder reviews them.
- Firebase Rules also need correct read/write permissions for campus_events, clubs and product_reports. HTML alone cannot enforce security or permissions.
- Firestore has a maximum document size; event photos are compressed and limited to a maximum of ~650,000 characters. Monitor Firestore usage.
- Changes were tested with simulated Firebase data at 320px, 390px and desktop widths. Test live Firebase submissions and installed PWA operation on real iPhone and Android before public launch.

BACKUP
The ZIP includes your earlier APM free-pilot HTML as Original_Backup.html, so you can restore it if needed.
