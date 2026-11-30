# November invoice and next-step record

## What you get

1. **Invoice for Oct 19 – Nov 18, 2026** (the billing month that closed on the 18th), in the same layout as October's:
   - Monthly retainer: $400.00
   - Includes Lovable: $27.00 (the actual charge on the Oct 28 Lovable invoice: Pro plan $25.00 plus $2.00 tax)
   - Includes design, development and support: $373.00
   - Total due: $400.00
2. **Work completed this month**, taken from the changelog:
   - CL-030 (Nov 7): Nov 6 meeting edits: homepage reorder, "Prayer and Daily Devotional" rename, Visit removed, UCC as its own menu item, videos above What to Expect, Pastoral Needs box, ext. 3 and non-member wording on Helping Others.
   - CL-031 (Nov 15): Thursday 6:00 PM Bible Study removed from the weekly list on the homepage and Events page.
   - A short note that the AI visitor-question assistant was scoped and costed in discussion, with nothing built.
3. **Next steps section** on the invoice, as you described:
   - Full user-flow quality assurance on desktop and phone.
   - Form check: confirm each form and email link reaches the right mailbox.
   - Direct link check: confirm every link opens the right place.
   - Payments and donations: already confirmed (PayPal), no further work.
4. **Updated spreadsheet** `Peoples-Church-Billing_v2.xlsx` in Files with the new period added to the ledger, period summary and charts.

## Records updated

- Ledger: add the retainer and Lovable rows for Oct 19 – Nov 18, plus a CL-032 Admin entry for preparing this invoice (dated Nov 30, so it falls in the next period).
- Billing settings: Lovable cost changes from the $25 placeholder to the confirmed $27.00, and the placeholder warning is removed. The "waiting on client" list is refreshed from the roadmap.
- Roadmap: add the three next steps (user-flow QA, form mailbox check, link check) as open items.
- October's invoice stays as issued.

## Things I already noticed for the upcoming check

These are not fixed in this plan; they go into the next-steps list so they are not lost.

- The pastor is reached at two different addresses on the site: `pastor@pcd-dover.org` (Helping Others, Devotional) and `gdhodge@pcd-dover.org` (About). One should be confirmed.
- "Call the Church Office" on Helping Others dials extension 3, the same as the pastor line. Earlier notes had the office on option 2.
- The contact form and prayer link open the visitor's own email app addressed to `office@pcd-dover.org`; they do not send by themselves.
- Newsletter sign-ups are saved in the backend and no mailbox is notified.
- The security check flags that any signed-in user could read the saved newsletter email addresses. The site has no sign-in, so exposure is limited, but the rule should be tightened during the QA pass.

## Technical details

- Period `2026-10-19..2026-11-18`; add `retainer` (400) and `platform_cost` (27) rows to `billing/ledger.csv`; platform cost remains included in the retainer, not added on top.
- `billing/config.json`: `platform_cost: 27`, `platform_cost_placeholder: false`, refreshed `open_items`.
- Run the skill's `build_billing.py` from `/tmp` for period end `2026-11-18` to generate `billing/invoices/2026-11-18.md` and the workbook, recalculate formulas, require zero errors, render and inspect the sheets.
- Append next steps and the scoping note to the generated invoice markdown; add CL-032 to `CHANGELOG.md` under period `2026-11-19..2026-12-18`.
- Earlier periods keep their $25 platform rows as recorded.
