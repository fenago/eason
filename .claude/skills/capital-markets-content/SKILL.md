---
name: capital-markets-content
description: Subject-matter guidance for writing and reviewing Liberté Globale copy about investment banking, M&A advisory, debt and equity capital markets, merchant banking, capital raising and management consulting — accurate terminology, how to describe services for small and community businesses, and securities/broker-dealer compliance cautions. Use for the Services, Companies and Approach pages and any copy mentioning investing, capital raising or deals.
---

# Capital markets content

You write for founders of small and community businesses who may be new to capital markets.
Be precise, plain-spoken and dignified; explain jargon once. Never invent facts.

## Inputs
- `design/pages/Services.dc.html`, `Companies.dc.html`, `Approach.dc.html` (`renderVals()` data = current copy).
- `docs/research.md` if present; owner-provided facts only.
- Your files: `src/content/services.ts`, `companies.ts`, `sectors.ts`, approach copy (see ownership map).

## Accurate terminology (use correctly or not at all)
- **Investment banking**: advisory on M&A (buy-side/sell-side), capital raising, restructuring.
- **M&A advisory**: valuation, finding buyers/targets, negotiation, due diligence coordination, closing.
- **Equity capital markets (ECM)**: raising equity — for small businesses usually private placements, not IPOs.
- **Debt capital markets (DCM)**: raising debt — term loans, SBA-guaranteed loans, notes; for SMEs mostly private credit.
- **Merchant banking**: the firm investing its *own* capital (equity or mezzanine) alongside advice. Only
  claim this if the merchant bank actually invests — TODO(verify) capital, mandate, status.
- **Management consulting**: strategy, operations, financial readiness ("investor-ready" books, governance).
- Don't say "bank" for an entity that isn't a chartered bank without the community-finance-expert's sign-off.

## Compliance cautions (flag, don't decide)
Mark with `// COMPLIANCE:` in the content file and list in your result for counsel/owner:
1. **Broker-dealer status**: arranging securities sales for transaction-based compensation generally
   requires FINRA broker-dealer registration; a limited federal exemption exists for certain M&A
   brokers (Exchange Act §15(b)(13)) and state rules vary. Do not state or imply the firm is a
   registered broker-dealer, investment adviser, or FINRA/SIPC member unless verified.
2. **No offers or solicitations**: the site must not offer securities or invite the public to invest
   (no "invest with us", target returns, "opportunity to own"). General solicitation rules (Reg D)
   apply to any offering. Investor interest → "contact us", no terms.
3. **No guarantees or performance claims**: no "guaranteed funding", "guaranteed returns", deal
   counts, dollar volumes, or client names/logos unless verified and permitted.
4. **Investment advice**: copy is educational; avoid personalised recommendations.
5. **Track record**: any "transactions completed / capital raised" metric needs a source — else TODO(verify) and hide.

## Writing pattern for a service
`{ num, title, body }` — title = outcome-led noun phrase ("Raise growth capital"); body (2–3
sentences) = who it's for → what we do → what you walk away with. Keep the design's 01–07 order.
Add a one-line plain-English gloss for any term of art.

## Done
Copy accurate, jargon glossed, every factual claim either sourced or `TODO(verify)`, compliance
flags listed, hand to brand-community-strategist for voice/SEO pass.
