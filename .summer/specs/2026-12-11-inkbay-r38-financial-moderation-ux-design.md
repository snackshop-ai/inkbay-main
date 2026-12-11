# INKBAY R3.8 Financial & Moderation UX Design

**Status:** Design reviewed section by section with the user; awaiting review of this written specification  
**Date:** 2026-12-11  
**Baseline:** `inkbay-main/src` and the R3.8 Two-Wallet Implementation Closure specification

## Goal

Define a safe, understandable product and operations UX for the R3.8 financial, moderation, rights, refund, evaluator, translator, and exceptional-state mechanisms. Identify what the current UI already covers, what it only simulates, and the screens and flows needed before real-money operation.

## Scope and guardrails

This design covers user-facing experiences and separate role-gated internal workspaces for Finance/Treasury, Support, Moderation Ops, Rights/Legal Ops, Recovery Ops, reviewers, evaluators, translators, creators, reporters, supporters, panelists, and readers.

The current UI source is the comparison baseline. No separate screenshots were attached, so this review is based on the code and its visible labels.

This document designs UX; it does not certify backend behavior or authorize Mainnet. Until the corresponding implementation and evidence gates pass:

- Keep all local/sandbox balances, certificates, reports, and transactions clearly labeled as demonstrations.
- Never display client/local values as authoritative balances, rights, moderation decisions, or payment success.
- Internal Intake/Payout treasury balances are not personal wallet balances and are not exposed in user-facing screens.
- Server-authoritative state controls every money, rights, moderation, and role transition.
- Do not infer a legal takedown, merits result, refund, or payout from elapsed time alone.

## Current UI comparison

The baseline already has a five-tab shell (Discover, Bookshelf, Studio, Wallet, Profile), a Wallet view, a report center, translation and assessment views, a reader rights/origin panel, notifications, and a persistent environment preview banner.

| Area | Present in baseline | Missing or only simulated |
|---|---|---|
| Wallet | INK/Pi display, transaction filters, Testnet deposit panel, stake/vault sections | Complete U2A/A2U flows, authoritative gross/fee/net breakdown, recipient revalidation, residual lifecycle, two-wallet treasury/replenishment console |
| P2 moderation | Report submission and local report cards; static explanations of supporters, panel and appeal | Server-backed case lifecycle, 720-hour server deadline, capacity gates, deposit lineage, supporter revalidation, panel ballot workflow, appeal/refund disposition |
| Rights | Declared original/Web2 source; reader rights snapshot; wind-down language | Verified grants scoped to manifest/resource/market, claims and decisions, entitlement detail, hold and legal-suspension workflows |
| Refunds/claims | Generic `refunded` transaction label; wind-down says claims/read rights are retained | Claim creation/detail, eligible/paid/reserved/remaining amounts, compatible refund batches, partial distribution and claim operations |
| Evaluator/translator/offer | Local translator marketplace/workspace, AI-assisted flag, local exams/certificates, role descriptions | Authoritative credentials, offer inbox, assignment/QA lifecycle, capacity/throughput control, escrow settlement/refund integration |
| Exceptional states | Environment preview banner, notification drawer, some `GATE_DISABLED` toasts, `WIND_DOWN` status | Persistent UNKNOWN and financial hold center, safe read-only/legal hold distinction, restore quarantine controls, reconciliation owner/next action |

Important visible inconsistencies to resolve during implementation:

- Some report-center explanations are labeled R2 and present a fixed timeline rather than the state of the particular case.
- Some P2 copy uses “30 days”; the user-facing deadline must derive from the stored server timestamp plus 720 UTC hours, not a local calendar countdown.
- The reader rights panel identifies itself as local/unverified, which is correct for a demo but must not be confused with a production grant.
- Toasts and notifications are not durable records of an unresolved financial or rights state.

## Shared UX blueprint

### Navigation and workspaces

Keep the existing five top-level tabs. Add focused sections within Wallet, Studio, and Profile rather than adding a top-level tab for every workflow.

Provide a separate authenticated internal workspace for Finance/Treasury, Support, Moderation Ops, Rights/Legal Ops, and Recovery Ops. These roles and permissions are resolved server-side. The client must not offer a role picker as authorization.

### Shared operation status card

Every durable operation or case status is attached to its source operation/case, not only to a toast. The shared card presents:

1. Plain-language status and what it means.
2. Impact on the user's balance, access, claim, or case.
3. Actions the user can take, and any action they must not repeat.
4. Last update, next action/review time, and a reference ID.
5. A role-appropriate support or escalation route.

Use text, icon, and color together. A notification being read must not close or resolve the underlying operation.

### Money and evidence presentation

Keep INK, Pi, and stroops distinct. Show gross, application fee, net recipient amount, and network fee as separate lines where applicable. Always show the active environment/network on payment review and receipt screens. Mask recipient addresses in summary views; provide secure full detail only where needed.

Use explicit labels for `estimated`, `reserved`, `provider-confirmed`, `settled`, and `received`. Do not describe a reservation as a fee or a provider callback as settlement.

## Module 1 — Wallet and payments

### 1. Wallet overview — account owner

**Purpose:** Give a trustworthy, current view of the user's own assets and entry points.

**Show:** Active environment and network; last refresh; spendable INK; locked INK by reason; Pi balance if provider-authoritative; residual in exact stroops; pending operations.

**Actions:** Deposit Pi, withdraw INK, view residual, open activity, refresh status. During a hold, preserve read access but disable affected money commands.

**States/edge cases:** Loading; stale snapshot; provider unavailable; error; read-only hold; no Pi identity link; demo data. Never imply treasury Intake/Payout balances are user funds.

**Text wireframe:**

```text
Environment + last updated
Spendable INK | Locked INK | Pi
Residual amount + conversion progress
[Deposit Pi] [Withdraw INK]
Recent operations / pending actions
```

### 2. U2A deposit — account owner

**Purpose:** Convert a Pi payment into the correct INK credit and residual claim.

**Show before confirmation:** Pi principal; 0.01 Pi application surcharge; provider/network fee if applicable; expected INK atoms; expected residual stroops; intake address/network identity in masked form.

**Flow:** Enter amount → review exact calculation → confirm through Pi → show the original payment reference and reconcile status.

**States:** Creating intent; awaiting Pi approval; provider pending; `UNKNOWN`; confirmed; cancelled; rejected; reconciliation hold.

**Edge cases:** A timeout is not success or failure. Keep the original operation/reservation and offer status refresh/support, not a second payment. Do not credit until authoritative evidence is verified.

**Text wireframe:**

```text
Pi amount
Principal | application surcharge | network fee
Expected INK | expected residual
Environment/network + masked intake destination
[Review] -> [Confirm in Pi] -> operation timeline
```

### 3. A2U withdrawal — account owner

**Purpose:** Redeem INK to a verified Pi recipient address.

**Show:** INK to be consumed; gross Pi; application fee; net Pi to recipient; separate network fee; recipient address/network; active policy minimum. Do not expose payout-wallet treasury availability.

**Flow:** Enter INK amount → server checks spendable balance and configured minimum → review gross/fee/net → confirm recipient → submit → operation detail.

**States:** Draft; policy/recipient validation; reserved; queued; provider processing; `UNKNOWN`; provider confirmed; settled; rejected; hold; `RECIPIENT_REVALIDATION_REQUIRED`.

**Edge cases:** Disable submission if the provider-minimum policy is absent/stale, recipient is not verified, balance is insufficient, or the same business object has an unresolved operation. If the recipient changes after its snapshot, stop payout, re-verify the provider identity link, create a new recipient snapshot, and retain an audit of old/new masked addresses and reason. Never silently redirect an active payout.

**Text wireframe:**

```text
INK amount
Gross Pi - application fee = net Pi
Network fee (separate)
Recipient + network [verified status]
Environment + final review
[Submit withdrawal]
```

### 4. Residual — account owner

**Purpose:** Explain and enable explicit conversion without losing source lineage.

**Show:** Exact residual stroops; source payment references; progress to 1,000 stroops; conversion estimate in INK; remainder after conversion; last reconciliation.

**States/actions:** Below threshold: disabled conversion with explanation. At/above threshold: preview then explicit confirmation. Processing/UNKNOWN: keep operation reference; do not make a duplicate. Completed/error: show exact source lines and remaining balance.

**Edge cases:** Residual never expires, is forfeited, or becomes revenue. Only the same account's eligible residual sources may be aggregated. Conversion must not appear automatic.

**Text wireframe:**

```text
Residual: X stroops
X / 1,000 toward next conversion
Source payments
Preview: Y INK credited; Z stroops remain
[Convert residual]
```

### 5. Activity ledger — account owner

Extend the current history with authoritative status, operation reference, source, timestamp, exact INK/Pi amounts, fee breakdown, locked/unlocked impact, and event timeline. Label all simulated conversion values as illustrative. User-facing status must distinguish reserved, provider pending, settled, and received.

### 6. Treasury and replenishment — Finance/Treasury

**Purpose:** Manage liquidity between the two controlled wallets without exposing treasury positions as user balances.

**Show:** Intake and Payout separately; confirmed balances; reservations; non-spendable buckets; finalized unpaid Pi payables; required buffer; reconciliation and snapshot versions; mismatches; source/destination confirmations.

**Flow:** Requester creates a reasoned replenishment request → two distinct independent approvers review → additional treasury/finance review above threshold → submit one operation → reconcile both sides.

**States:** Draft; awaiting approval 1/2; awaiting additional review; ready; sending; `UNKNOWN`; reconciled; rejected; expired; reconciliation hold.

**Edge cases:** Requester cannot approve; approvers must be independent control identities. No new transfer while an earlier operation is UNKNOWN. Replenishment moves Pi only; it creates no INK and increases no backing.

**Text wireframe:**

```text
Intake status | Payout status | reconciliation snapshot
Request + source lines + exact stroops + reason
Approval 1 | Approval 2 | threshold review
Provider/wallet evidence + journal + audit timeline
```

## Module 2 — P2 moderation

### 1. Report intake — reporter

Select target/resource, reason, evidence, and lane; preview what will be shared; submit and receive a case reference. Receipt confirms intake only, not a violation. States include draft, submitted, needs information, identity review, duplicate/invalid, and accepted for capacity review.

### 2. Case overview — reporter and reported party

Show case reference, plain-language state, next step, server deadline if active, requested information, and allowed appeal/contact route. Restrict sensitive evidence and identities by role. Do not publish a violation label before the finalized appeal state.

### 3. Capacity and deposit gate — reporter, Moderator Ops, Finance

Before collecting the 20 INK reservation, confirm identity review and required panel capacity. `PENDING_CAPACITY` or identity review means no deposit and no collection clock. At activation, show the reservation, why it is held, exact server start time, and deadline at start + 720 UTC hours.

### 4. Supporter collection — reporter and supporter

Show valid supporters out of 10, remaining threshold, exact remaining time to the stored deadline, eligibility rules, and a neutral explanation that support means “request review,” not “vote guilty.” Do not present five supporters as the collection threshold. Avoid exposing supporter identities unless policy explicitly permits it.

At the deadline, show the authoritative outcome: qualified for panel or insufficient support. A client clock cannot extend or restart collection.

### 5. Panel workspace — panelist and Moderator Ops

Panelists see assignment, conflict/recusal, evidence in scope, rubric/policy version, deadline, and private ballot. Ops sees seven seats, role mix, quorum, replacements, and valid ballot count. Blank ballot, recusal, non-response, or invalidated vote is never converted into a merits vote.

Show distinct outcomes: violation subject to appeal; no-violation subject to appeal; deadlock; insufficient quorum; insufficient evidence. Only five valid same-direction votes support a merits result. Capacity shortage is not a merits finding.

### 6. Appeal and disposition — authorized party, Finance/Support

Display the appeal right/window, 100 INK appeal reservation if applicable, system grace, active holds, and whether money is held, eligible for refund, processing, or settled. The 100 INK appeal reservation and 20 INK P2 reservation are separate liabilities.

Reporter withdrawal after panel starts changes standing only; it does not trigger an automatic refund. The server must return refund eligibility by terminal disposition. **Specification decision required:** insufficient-support termination may have no merits appeal window, while D-44 also gives a generic refund condition involving an appeal window. UI must not invent a nonexistent appeal timer or leave a refund held indefinitely.

### 7. Capacity closure, successor attempt, and supporter revalidation

- **Temporary closure:** preserve deposit lineage, reservation, original `collection_started_at`, original deadline, and policy version; create a successor attempt and transfer evidence/reservation. No second deposit and no clock restart. Before reopening, reconstruct and revalidate the supporter snapshot, remove ineligible supporters, and require the threshold again before panel assembly.
- **Final capacity closure:** refund exactly once. A later allowed reopening uses a new attempt and deposit lineage; show it as a new collection.
- **Insufficient support:** refund exactly once and start the 168-hour cooldown from the refund commit. A later attempt has a new deposit and supporter snapshot.
- **Identity review:** no deposit or clock while identity remains unresolved.

The UI must label temporary closure as “deposit retained; same deadline continues” and final closure as “deposit refunded; later attempt is new.” A temporary successor cannot receive a fresh 720-hour window.

## Module 3 — Rights

### 1. Rights declaration and grant — creator

Capture rights holder/claimant, evidence, work/scope/edition/version, manifest hash/resource range, market/territory, language, format, action, commercial mode, effective interval, and policy version. Separate self-declared origin from verified ownership.

States: draft, submitted, evidence needed, active for exact scope, limited, disputed, expired, superseded, revoked. A grant for manifest N does not authorize manifest N+1.

### 2. Rights and entitlement detail — reader/creator

Show edition/version, purchased entitlement, covered chapter/resource range, current access status, and history. Rights expiry does not erase existing purchases or automatically create a refund. Explain whether an existing entitlement remains usable or is blocked by a separate legal/safety authority.

### 3. Rights dispute/review console — Rights/Legal Ops

Show claimant/holder, evidence, exact manifest/resource/market, prior decisions, reviewer, policy version, and audit history. Actions include request evidence, restrict an exact scope, decide, review, and release a hold only with appropriate authority. P1/P2 intake is not itself a legal takedown and does not directly write a ledger entry.

### 4. Action gate — creator, translator, reader

Before publish, unlock, translation, or contract, explain which action is permitted for which exact edition/resource/market and on which grant. Return a specific denial and next step rather than a global “rights valid” boolean.

Distinguish `SAFE_READ_ONLY_HOLD` from `LEGAL_ACCESS_SUSPENDED`: the former blocks new paid unlocks for at most 72 hours while existing entitlements continue absent separate authority; the latter blocks only the specified scope under the valid order.

## Module 4 — Refund and partial claims

### 1. Claim list and detail — claimant

Claims are linked to purchase unit, scope, currency, source journal, entitlement, and policy version. Show eligible cap, paid, reserved, remaining, next review, owner, evidence, and access impact.

States: draft; submitted; under review; `OPEN_PARTIAL_CLAIM`; reserved; partially paid; payment `UNKNOWN`; paid/closed; disputed/held; ineligible.

The user cannot claim beyond the source cap or consume a source line twice. Creating a claim does not revoke an entitlement.

### 2. Partial distribution — claimant

Show amount allocated in this batch, paid, still reserved, remaining, available source, and next review. Do not invent a final payout date. Claims in a batch must share scope, currency, source type, settlement currency, and policy version. Use deterministic source-line/claim/purchase-unit/component ordering; no first-come or refresh priority.

If source is zero while liability remains, keep the claim open with next review. If sources are incompatible, explain why they cannot be substituted. `UNKNOWN` keeps its reservation and is resolved only by authoritative evidence.

### 3. Creator escrow and claim dashboard — creator, Finance/Support

Show parent escrow, amounts reserved for claims, disputed/undisputed components, and unclaimed remainder. Maturity can release only non-claimed portions. Wind-down retains claims, chapter lineage, and valid entitlements.

Voluntary refund revokes only the exact entitlement after settlement; scope compensation does not revoke existing entitlements.

### 4. Refund operations — Refund Ops/Finance

Preview eligible source F, remaining liability U, compatible claims, exact allocations, reservations, and source lines. Keep batch/audit append-only. A zero-liability batch creates no distribution or new reservation; a zero-source batch leaves eligible claims open.

Keep prepaid cases distinct: refund of an unused unit reverses only unused prepaid liability; a recognized unit uses its original unlock allocation snapshot.

## Module 5 — Evaluator, translator, and offer

### 1. Application and deposit — applicant

Show eligibility, role/language/task/market scope, measured capacity, selection window, and the 200 INK split: 170 refundable escrow and a separate 30 INK evaluator pool (3 × 10 INK). Do not call all 200 a fee or promise both components settle together.

States: draft, eligibility check, submitted, under review, waitlisted, offer pending, declined, withdrawn, expired, cancelled, active, closed, and pending capacity.

### 2. Offer inbox — applicant and author

Show work scope, terms, pay, deadline, QA criteria, rights/manifest scope, contract escrow, expiration, and effects of accept/decline/withdraw. Resolve the 170 INK component exactly once on terminal pre-contract outcomes. The 30 INK evaluator pool resolves independently; refund must not wait for unrelated waitlist expiration or evaluator QA.

### 3. Evaluator slot and QA workspace — evaluator/reviewer

Track `ALLOCATED → ASSIGNED → ACCEPTED → SUBMITTED → QA_PENDING → QA_PASSED / QA_FAILED_FINAL → PAID / TRAINING`. Show evidence, rubric/policy version, deadline, conflicts, and review decision. An unperformed/unaccepted/unsubmitted 10 INK slot follows the specified refund disposition; evaluator compensation is not based on candidate pass/fail.

### 4. Translator marketplace and workbench — translator/author

Marketplace shows language pair, source snapshot, length/complexity, deadline, bounty, rights scope, eligibility, and current workload. The workbench tracks draft, AI-assistance disclosure, submission, revision, QA, acceptance, and settlement. Manifest changes require revalidation; they do not silently change a job’s scope.

### 5. Credential and capacity — worker and Ops

Show credential role, scope, language pair, task/market, rubric version, validity interval, and active/suspended/revoked/expired state. Capacity console shows verified throughput, active/revision/QA/handover load, primary/backup owner, queue age, and escalation. Missing capacity blocks relevant work without creating a merits failure.

Keep the 170 INK applicant escrow, each 10 INK evaluator slot, the 30 INK pool, and 500 INK contract escrow as separate entries; the contract escrow applies only to a real third-party contract.

## Module 6 — Special states and recovery

### 1. Persistent status center — all users and separate Ops view

Show active UNKNOWN operations, recipient revalidation, partial claims, appeal deadlines, capacity successor attempts, and rights reviews. Every card states impact, next action, last update, next review, and reference. Reading a notification does not dismiss the underlying state.

### 2. UNKNOWN — user and Finance/Support

User copy: “We are verifying this with the provider. The related amount remains reserved to prevent a duplicate.” Show relevant amount, masked reference, latest evidence time, next reconciliation, and support route. No replacement operation/retry action.

Ops sees original provider operation, reservation, evidence, reconciliation owner, retry/escalation state, and audit. Timeouts never settle or release by themselves.

### 3. SAFE_READ_ONLY_HOLD and legal suspension — reader and Rights/Legal Ops

For `SAFE_READ_ONLY_HOLD`, state that new paid unlocks are blocked for at most 72 hours while existing entitlements continue unless a separate legal/safety authority applies. Show exact scope, start, review/expiry, and appeal/support route.

For `LEGAL_ACCESS_SUSPENDED`, show only the exact resource/market affected and decision basis appropriate to the user. Do not widen a scope to the whole account or work without authority.

### 4. Capacity states — affected users and Ops

Keep “not yet capacity-approved,” “temporarily closed; original deadline/deposit retained,” and “finally closed; refund committed” visually and verbally distinct. Show successor attempt and snapshot revalidation only where permitted.

### 5. Recipient revalidation and disabled gates — user and Ops

When a recipient changes, show `Verification required; payout has not been sent`, masked old/new destinations, required verification step, and reference. A disabled gate explains the unavailable action and what happens to existing funds/entitlements. Do not show raw stack traces or bypass controls.

### 6. Restore quarantine — Recovery Ops and approvers only

Provide an ordered evidence checklist: quarantine; verify backup; load/replay tombstones and key revocation; revoke sessions; reconcile wallets/ledger; obtain two independent approvals; reopen each gate. Each step records actor, evidence, time, and version. Missing steps keep money flows paused. End users receive a safe service-status message and support reference, not PII, secret, or tombstone details.

## Cross-module acceptance criteria

1. Every money screen identifies environment/network and separates balance, reservation, fee, settlement, and receipt.
2. No timeout or local client state converts `UNKNOWN` to success/failure, releases funds, or enables a duplicate operation.
3. Every durable pending state has a user-safe explanation and, internally, an owner, next action/review, evidence reference, and escalation.
4. P2 displays the original server deadline through temporary capacity closure; no successor reset or second deposit.
5. P2 shows terminal dispositions and refund eligibility distinctly; no fictional appeal window for a case without one.
6. Rights are scoped to edition/manifest/resource/action/market. Existing entitlement handling is not inferred from origin labels.
7. Partial claims never exceed source caps and explicitly show paid, reserved, remaining, and next review.
8. Each staff action is permission-gated server-side and leaves an audit event; viewing a record does not imply authority to settle it.
9. Demo/local UI labels remain visible until backed by authoritative service state. Replace stale R2 wording with R3.8 policy-versioned copy.
10. Accessibility: status uses text plus icon/color; deadlines include exact timestamp and local rendering; critical confirmation screens are keyboard and screen-reader operable.

## Open specification decision before implementation

The refund rule for terminal P2 outcomes without an appeal window must be resolved authoritatively. The API should provide disposition-specific `refund_eligible`, `refund_hold_reason`, `next_action_at`, and `refund_status`; the UI must not infer them from a generic appeal timer.

## Source references

- R3.8 design: `../../../INKBAY-R3.8-TWO-WALLET-IMPLEMENTATION-CLOSURE.md`
- Current wallet: `../../src/components/WalletViews.tsx`
- Current report, translator, and assessment views: `../../src/components/EcosystemHubViews.tsx`
- Current reader rights view: `../../src/components/StoryReaderModal.tsx`
- Current navigation and state wiring: `../../src/App.tsx`
- Current evidence limits: `../../docs/audit/R3.8-implementation-evidence.md`
