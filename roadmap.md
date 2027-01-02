# Website audit

- [x] Check links, pages, images, and layouts; repair verified problems.
- [x] Make desktop dropdowns open on click with accessible close behavior.
- [x] Show the same current UCC preview on both pages, preserving prayer requests.
- [x] Recheck desktop and phone flows and report destinations requiring church input.
- [ ] Await congregation Facebook URL and real newsletter PDFs; PayPal giving destination is confirmed.
- [x] Video playlists are embedded and prayer requests use the confirmed pastor@pcd-dover.org address.
- [x] Remove the former moderator's name/photo while retaining a vacant slot; promote meditation navigation, fix Visit and prayer links, remove duplicate About text, and share a three-day UCC preview across both pages.
- [ ] Church coordination: resolve the Lauren Daigle video copyright claim; confirm launch timing.
- [x] Homepage shows one wide devotional card (Read Full Devotion + Meditation & Prayer buttons); Meditation page keeps three cards.
- [x] Newsletter page has a built-in subscribe form storing sign-ups in the backend (newsletter_subscriptions table).
- [ ] Optional: owner email notifications for new newsletter sign-ups once a sending domain is verified.
- [x] Match Upcoming Events to the Regular Activities row format while retaining manually edited event data.
- [x] Open internal pages at the top while preserving intentional section-anchor links.
- [x] Redesign Helping Others around volunteer, pastoral support, and community assistance paths; connect the PCC volunteer page.
- [x] Point every video link (channel, live-stream, and playlist buttons included) to https://www.youtube.com/@PeoplesChurchDover/playlists, held in src/lib/videoLinks.ts.
- [x] Embed Full Services and Scriptures & Sermons playlists on the Watch page.
- [x] Give page links to PayPal with QR code; Events page shows Upcoming and weekly lists.
- [x] Church tab icon and share image; photo banners on every subpage; About jump bar, faith cards, visit call to action; removed placeholder budget chart from Give.
- [x] Audit trail (CHANGELOG.md), billing ledger, 2026-10-18 invoice backup, billing spreadsheet, reusable project-audit-billing skill.
- [x] Lovable monthly cost confirmed from its invoice ($27.00: Pro $25.00 + tax); 2026-11-18 invoice prepared.
- [x] Nov 6 meeting edits (homepage order, devotional rename, menu split, videos first, Pastoral Needs, ext. 3)
- [x] Add a text-only Christmas Eve newsletter layout preview from the supplied ChurchTrac email to the Newsletter page; keep the subscription form.
- [ ] Weekly newsletter publishing: choose manual uploads or email forwarding with review; uploading and automatic email receiving are not implemented.
- [ ] Full user-flow QA on desktop and phone (every menu path, page, and button).
- [ ] Full form mailbox review: contact and prayer mail-app destinations were tested to pastor@pcd-dover.org; newsletter sign-ups are saved without mailbox notices. Office extension 3 is confirmed.
- [ ] Direct link check: every internal and outside link opens the right place.
- [x] Saved newsletter email addresses can no longer be read through the site.
- [x] Forms and prayer requests addressed to pastor@pcd-dover.org through the visitor's mail app.
- [ ] Domain setup: pcd-dover.org and www still point at the old host; DNS records must be changed at the domain provider, then publish.
- [ ] Automatic form delivery and newsletter sign-up notices to pastor@pcd-dover.org: waits on the email sending domain being set up.
- [x] Pastor's About-page email confirmed as pastor@pcd-dover.org and office phone confirmed as extension 3.
- [x] Expand November invoice work descriptions, include separately dated Nov 30 updates, and remove the client-dependency section.

## Current invoice and newsletter request

- [x] Prepare calendar December 1–31 invoice and billing workbook with verified $27 Lovable cost included in the $400 retainer; do not double-count December 28 work.
- [x] Add the supplied Soul Food issue in its original email layout and wording; remove personal forwarding details and recipient-specific links.
- [ ] Restore the five Soul Food images when original image files are supplied; ChurchTrac blocks all five downloads with HTTP 403.
