---
name: nonprofit-fundraising-content
description: Subject-matter guidance for Liberté Globale donation and nonprofit copy — the donate page, 501(c)(3) status statements, tax-deductibility language, gift acknowledgments, charitable solicitation registration disclosures, donor trust and transparency, and basic privacy policy / terms content. Use for /donate, /privacy, /terms, donation-related FAQ entries, and any copy asking for gifts or describing the charitable entity.
---

# Nonprofit & fundraising content

The site belongs to a holding company that also runs a charitable donation program. Donors must be
able to tell **which legal entity receives their gift and whether it is tax-deductible.** That clarity
is the single most important trust signal on /donate.

## Inputs
- `design/pages/Donate.dc.html` (merged donation page with a $10M goal; "$0 raised" counter was
  deliberately removed — don't reintroduce a counter until gifts exist).
- `design/notes/Feedback.dc.html` (ideas: show the entity structure; FAQ "Is my gift tax-deductible?").
- Your files: `src/content/donate.ts`, `privacy.ts`, `terms.ts`, donation FAQ entries.

## Facts you must verify before publishing (all default to TODO(verify))
- Exact legal name of the charitable entity, state of incorporation, **EIN**, and IRS determination
  (check IRS Tax Exempt Organization Search; the owner supplies the determination letter).
- Whether the entity is a 501(c)(3) *public charity* or private foundation, or a fiscally sponsored project
  (then the sponsor's name receives the gift).
- Donation processor and whether gifts go to the charity's own account.
- The $10M goal: what it funds, over what period.
Until verified, the page says what the gift supports and invites contact — **no deductibility claim.**

## Approved language patterns (use only once verified)
- Status: "<Legal Name> is a tax-exempt organization under Section 501(c)(3) of the Internal Revenue
  Code (EIN XX-XXXXXXX). Contributions are tax-deductible to the extent allowed by law."
- Never: "100% tax-deductible", "fully deductible", "IRS-approved", or deductibility for gifts to the
  holding company, investment bank, merchant bank, or any for-profit entity.
- Quid pro quo: if donors receive goods/services (event tickets, gifts), gifts over $75 need a written
  disclosure of the deductible portion; acknowledgments for single gifts of $250+ must state whether
  goods/services were provided (IRS Pub. 1771). Put this in the FAQ/receipt process, not just the page.
- Use of funds: describe programs concretely (e.g. Gemach loan capital, entrepreneur education) only
  as confirmed by the owner. Avoid "every dollar goes directly to…" unless audited true.

## Charitable solicitation registration
Many U.S. states require registration before soliciting donations from their residents, and some
require specific disclosure statements on solicitation pages. Flag `// COMPLIANCE: NP-REG` and list for
counsel: registration status by state, and whether a multi-state disclosure block is needed in the
donate page footer. Don't draft state-specific disclosures from memory — use counsel's text.

## Donor trust checklist for /donate
- [ ] Which entity receives the gift, its status, and EIN (once verified).
- [ ] What the gift funds; how impact will be reported.
- [ ] Payment handled by a reputable processor (link-out); the site never handles card data.
- [ ] Contact for questions/refunds; link to privacy policy.
- [ ] No pressure tactics, fake urgency, or fabricated totals/testimonials.
- [ ] Clear separation: donating ≠ investing ≠ applying for a loan ≠ joining.

## Privacy & Terms basics
See [privacy-terms-outline.md](privacy-terms-outline.md). These are plain-language drafts for counsel
review — mark the pages `TODO(verify): counsel review` until approved.
