# INKBAY Role Certification Design

> **Status:** User-approved design draft for review. This document defines a proposed end-to-end qualification and certification system for translators, assessors, and moderators. It does not assert that the system has been implemented, funded, approved for any market, or certified as operational.

**Goal:** Establish a fair, measurable, and auditable path for a new person to qualify for paid translator, assessor, or moderator work in INKBAY without weakening the v9.2.5 business rules.

**Architecture:** Use one shared admissions, identity, conflict, quality, compensation, renewal, and appeal framework, with three independent role tracks. Credentials are scoped to a profession, language pair or market, and permitted task type; passing a credential does not guarantee assignment or replace contract-specific review.

**Technology:** Operational specification only. No code, API, database schema, or implementation choice is prescribed here. Existing v9.2.5 append-only records, policy approval, privacy, conflict screening, role separation, compensation-source, and fail-closed principles remain binding.

---

## 1. Scope and design decisions

This design covers the complete path from first application through admission, training, assessment, supervised work, full certification, assignment, compensation, renewal, suspension, appeal, and exit for:

1. **Translators**, scoped to a source-to-target language pair.
2. **Assessors**, separately scoped to applicant-sample assessment, published-edition quality review, or contract milestone acceptance.
3. **Moderators**, scoped to a language, policy jurisdiction, and panel tier.

The design uses these decisions:

- Shared governance with separate professional tracks.
- Open a pilot only for selected language pairs and markets with proven staffing and approved policies.
- Official assigned duties are compensated. Training and simulations that produce no operational work are not paid duties. Any supervised task whose output can influence a real decision or be used by INKBAY is an official duty and must be compensated.
- No one pays a newly invented certification fee. Existing applicant deposits remain limited to the translator application process already defined in v9.2.5. If INKBAY creates a general certification intake outside a specific application, its costs must have a separately approved funding source.
- No quality threshold, compensation rate, legal age, identity check, or market rule may silently default when the required market policy is missing.
- The v9.2.5 assessment rubric, 80-point thresholds, moderator tiers, language proficiency thresholds, panel composition, quorum, task compensation sources, and procedural safeguards remain in force unless changed through a separately approved, prospective policy amendment.

### 1.1. Out of scope

- Implementing the application or backend.
- Choosing the first pilot language pairs or countries.
- Setting monetary compensation rates not already fixed in v9.2.5.
- Giving legal advice or choosing age, labor, privacy, background-check, or safeguarding rules for any specific jurisdiction.
- Replacing contract, moderation, arbitration, or payment rules already described in v9.2.5.

## 2. Shared candidate journey

Every role follows the same high-level route, with task-specific differences described below:

**Interest and orientation → eligibility screen → role-specific learning → knowledge and practical assessment → supervised provisional work → full credential → monitored assignment → renewal, suspension, or exit.**

No candidate may skip required stages because they are a prominent community member, an employee, a donor, a creator, or a personal contact of an administrator.

### 2.1. Stage 1: Role information and informed application

Before applying, the candidate receives a plain-language role description stating:

- What decisions or work the role can influence.
- What the role cannot decide.
- Language pair, policy market, permitted task types, and credential level sought.
- Training and examination requirements.
- Expected workload, deadlines, confidentiality responsibilities, conflict rules, and support route.
- Whether a stage is training, a paid assigned duty, or a live decision.
- The compensation basis for each paid task and its funding source.
- Credential duration, monitoring, renewal, suspension grounds, and appeal rights.

Candidates acknowledge a conduct and confidentiality agreement before receiving non-public training material. Training must not expose them to live private reports or paid content they do not need.

### 2.2. Stage 2: Eligibility and identity screening

An independent admissions reviewer checks:

- The candidate meets the minimum age and work eligibility applicable to the selected market. The platform does not publish one universal legal age for every country.
- Account and identity checks required for the task have been completed through an approved method. Reviewers see only the result and minimum necessary attributes, not raw identity data without a documented purpose.
- The candidate has disclosed relevant relationships, financial interests, prior work on the content, and any active restrictions.
- The candidate accepts the role's confidentiality, impartiality, conflict-of-interest, and respectful-conduct rules.
- The candidate can perform the task in the declared language, accessibility, and time requirements.

Only checks that are lawful, necessary, proportionate, and approved for the market may be requested. No blanket criminal-record check is implied. Any required check must have a stated legal basis, retention period, access restriction, and appeal route.

The candidate is not rejected solely for disability, nationality, accent, lack of a degree, lack of an external certificate, or inability to use a particular device where an accessible equivalent can demonstrate the same competency.

### 2.3. Stage 3: Role-specific learning

The candidate completes the required modules for the role:

- INKBAY role boundaries and decision rights.
- Evidence handling, confidentiality, data minimization, and safe communication.
- Conflict-of-interest disclosure and recusal.
- Rubric or policy interpretation for the specific task.
- Deadline, quality, correction, and escalation procedures.
- Compensation, task acceptance, cancellation, and payment-status rules.
- Accessibility and bias-aware review.

Learning modules use examples with publication rights or synthetic material. Sensitive cases are redacted. Course completion alone does not grant a credential.

### 2.4. Stage 4: Knowledge and practical assessments

Examinations are versioned and linked to the policy version for the candidate's scope. A candidate receives the grading rubric, pass threshold, accommodations process, retake limit, and appeal path before testing.

Proposed general rule:

- The candidate must meet the role-specific numeric pass threshold.
- All designated critical items must be correct. A high total score cannot offset a critical failure involving safety, confidentiality, conflict, evidence fabrication, rights, or an unauthorized financial decision.
- An unsuccessful candidate receives a reasoned result and a remediation route. Retakes require targeted remediation; unlimited immediate retries are not allowed.
- A candidate may appeal scoring or procedure within 7 days of notice to a reviewer who did not grade the attempt. The appeal panel may correct a process error, order a fresh assessment, or uphold the result; it does not lower the published standard for one person.

The exact question bank, tolerance bands, accommodation format, and retake schedule must be calibrated and approved before use. They must not be improvised by an individual recruiter.

#### Critical-defect and calibration standard

Each role and task rubric must publish a versioned critical-defect catalogue before assessment begins. The catalogue must give observable examples, evidence requirements, the affected decision, and the correction or appeal route. A critical defect overrides the numeric score only when the published definition is met; reviewers may not invent a new critical category after seeing a candidate's result. At minimum, the catalogues must cover:

- **Translation:** material omission or reversal of meaning, fabricated source content, material terminology reversal, or unauthorized use of protected work.
- **Assessment:** fabricated or untraceable evidence, a concealed material conflict, manipulation of a score, or a scoring error that changes a consequential threshold.
- **Moderation:** acting outside policy scope, exposing a protected identity or ballot, treating missing capacity or report volume as proof, or taking an unauthorized financial or safety action.

Calibration references are versioned, rights-cleared, and established by independent subject experts. Disputed reference answers are adjudicated before they are used to grade candidates. Each rubric must publish its numeric tolerance band, pass rule, and critical-defect rule; a single universal tolerance is not assumed across roles. The proposed assessor entry thresholds (85/100 and within tolerance on at least four of five cases), moderator policy exam threshold (90/100), and task QA threshold (80/100) remain provisional until a documented pilot validates the benchmark and the policy owner approves the exact version. If a valid benchmark or approved tolerance is absent, the affected assessment and credential stay disabled.

### 2.5. Stage 5: Provisional credential and supervised assignments

Candidates who pass required assessments receive a scope-limited provisional credential. It authorizes only the supervised tasks listed on that credential.

- A trainee may observe or complete a simulation without making a live decision.
- A draft that is used by INKBAY, affects a real applicant, case, contract, publication, or financial outcome is paid work and must be independently reviewed.
- A trainee cannot be the sole decision-maker in a live consequential task.
- Supervisors must hold an active, suitable credential and must not have a conflict with the candidate, work, case, or outcome.
- Supervisors document corrections and explain the basis; they may not silently rewrite the trainee's work and count it as a pass.
- The number of supervised tasks and quality thresholds are role-specific below.

### 2.6. Stage 6: Full credential and assignment eligibility

A credential is issued only when the candidate completes all required stages and an independent credential panel approves the evidence. It names:

- Role and permitted task type.
- Language pair, language, or market scope.
- Credential level and supervision limits.
- Issue date and expiry date.
- Applicable policy and rubric versions.
- Any restrictions, accommodations, or specialist permissions.

An active credential does not guarantee tasks. Each assignment is separately checked for current availability, capacity, conflict, policy scope, task funding, and workload.

### 2.7. Credential states and permitted actions

| State | Meaning | Permitted action |
|---|---|---|
| Applicant | Intake not yet screened | No assignment or sensitive case access |
| Screening | Eligibility or disclosures being checked | No assignment |
| Training | Learning or examination underway | Training material only |
| Provisional | Candidate passed entry checks but requires supervision | Scoped, paid assignments under supervision |
| Active | All requirements passed | Eligible for suitable assignments, subject to per-task checks |
| Remediation | A correctable quality issue is being addressed | Only tasks expressly allowed by an independent reviewer |
| Suspended | Temporary protective restriction or unresolved serious concern | No new assignments; access limited to what is needed for review |
| Expired | Credential not renewed by expiry | No assignments until renewal |
| Revoked | Credential removed after a reasoned decision | No assignments within the revoked scope |
| Withdrawn | Candidate leaves the program | No new assignments; financial and confidentiality duties survive as applicable |

Suspension is a protective state, not itself a finding of misconduct.

### 2.8. Expiry, suspension, and in-flight work

Credential eligibility is checked again when a task is invited, accepted, and submitted. The final submission check and the recorded submission must be one ordered operation against the current credential state and scope; a cached earlier check is not sufficient.

- If a valid submission is recorded before an expiry or suspension becomes effective, preserve it as submitted. It may be held for independent review if the later action concerns integrity or safety; it is not automatically accepted, erased, or treated as a violation.
- If expiry or suspension becomes effective first, block a new final decision submission. Preserve the draft and evidence needed for a safe handoff; assign an eligible independent replacement or obtain a documented, task-specific completion exception.
- Expiry blocks new assignments but does not erase earned compensation, completed work, appeal rights, or contract obligations. There is no general grace period and no self-extension.
- An emergency suspension immediately restricts the affected scope and access. A reviewer independent of the incident must promptly decide whether in-flight work is handed over, safely completed under exception, or held pending review. Compensation already earned is not forfeited by suspension.
- Every transition records its effective time, scope, reason category, authorizing owner, and related task. When submission and restriction race, the authoritative recorded order determines which rule applies; a later restriction may still place an earlier submission under review.

## 3. Shared assignment, conflict, and compensation controls

### 3.1. Assignment checks

For every consequential assignment, eligibility and conflicts are rechecked:

1. When building the eligible candidate pool.
2. When issuing the invitation.
3. When the candidate accepts.
4. Immediately before a score, vote, finding, or acceptance is submitted.

If eligibility, conflict information, language scope, or policy status is unknown, the candidate does not receive or submit the assignment until resolved. If a conflict arises after work starts, the person stops, declares it, preserves work already completed, and recuses. Reassignment must not depend on a reviewer having seen a preferred or unfavorable result.

Hard conflicts include being a party, author, co-author, translator, co-translator, applicant, beneficiary, direct financial stakeholder, reporter, respondent, material witness, or an otherwise directly interested person in the same scope or case. Recent collaboration is evaluated under the existing policy; a 90-day window does not erase an active contract, receivable, claim, or continuing direct interest.

Material relationships also include current or recent work on the same project/team, supervisory relationships, shared financial interests, close personal relationships that could reasonably affect impartiality, and coordinated activity outside INKBAY. The candidate must declare these before each assignment and update a standing disclosure when circumstances change. An undisclosed relationship is not presumed from an automated signal alone.

For completed collaboration, the existing 90-day lookback applies unless an active contract, receivable, claim, or continuing direct interest lasts longer. The market policy must publish examples of relationships requiring disclosure and who decides recusal. Where facts are uncertain, pause assignment and obtain an independent review rather than silently clearing or disqualifying the candidate.

Where lawful and proportionate, a restricted identity service may compare privacy-preserving account references to detect duplicate or linked accounts. Ordinary reviewers see only a conflict flag and the minimum reason needed to recuse; they do not see raw identity documents or the account graph. A possible link pauses assignment for human review and a chance to respond. Device, network, or behavioral signals alone must never establish misconduct or trigger a final sanction. Related accounts cannot count as independent people for quorum, dual approval, calibration, or appeals.

### 3.2. Separation of duties

- Trainers do not certify their own trainees.
- Credential graders do not grade candidates they trained or have a material relationship with.
- A moderator does not hear an appeal of a case they handled, saw confidential votes for, or coordinated.
- An assessor cannot certify their own assessment work.
- Finance pays a validated task; finance does not decide the professional merits.
- A supervisor may recommend progression but cannot be the sole approver.
- Two approvals mean two distinct independent accounts, not two roles held by one person.

### 3.3. Compensation

Before accepting a task, the worker sees:

- The task and required output.
- The rate or formula, currency, funding source, and payment conditions.
- Expected effort and deadline.
- The rule for incomplete, invalidated, or disputed work.

No task that can produce an operational outcome may be labeled unpaid training. Work that was not performed is not paid as completed work. A delayed or disputed payment remains visible and must have a support route.

Existing v9.2.5 compensation rules remain:

- Applicant-sample assessment uses the applicant's separate 30 INK evaluator pool, with up to 10 INK per completed evaluator task and the stated evaluator-quality review.
- Published-edition quality review is paid from the 1.5% Infrastructure Reward Pool under an approved rate card; the same task cannot also be paid from the applicant pool.
- Moderator compensation comes from the 3% Moderator Compensation share and is based on completed work and process quality, not vote direction.
- Contract milestone assessment and any new translator training assignments require an approved rate card and explicit funding source.

Where v9.2.5 does not define the exact rate, the task type remains disabled until a market-approved rate card and sufficient funds are available. No amount is invented by this design.

### 3.4. Funding reservation and payment states

Before a task or application is accepted, the responsible owner must validate and reserve the maximum approved payable amount for the complete permitted workflow, including any required independent review or replacement. The reservation must identify one approved source, currency, rate-card version, task scope, and expiry/cancellation rule. Insufficient funds or a missing/expired rate card blocks acceptance; the system must not create debt, silently change rates, borrow from another applicant, or use one allocation twice.

For applicant-sample assessment, the applicant's 30 INK remains limited to the three original assessor tasks (up to 10 INK for each completed task). A separate platform-funded assessment-integrity reserve must be funded before accepting the application to cover the maximum approved cost of one independent disagreement review and one eligible replacement assessor if both are required. That reserve is not taken from another applicant, the applicant's 170 INK refundable portion, or the training fund. If the reserve is unavailable, new applications requiring this process are not accepted; already-open applications are paused with notice and no adverse finding.

The user-visible financial lifecycle is: **BLOCKED_NO_RATE_CARD / BLOCKED_NO_FUNDS → FUNDED_RESERVED → ACCEPTED → SUBMITTED_PENDING_QA → APPEAL_HOLD if applicable → PAYABLE → PAID**, or **CANCELLED_REFUND_UNSPENT** with unspent funds returned to their original source. A disputed amount remains held only to the extent needed for the dispute. Completed, valid work is paid under its displayed terms; unperformed work is not paid as completed. Every release, refund, correction, and payment has a linked reason and cannot be redirected to another applicant or purpose.

## 4. Translator qualification track

### 4.1. What the translator credential means

A translator credential verifies competency for a specific source-to-target language pair and, where needed, a subject specialization. It does not:

- Grant rights to translate a work.
- Create an employment or publishing contract.
- Guarantee selection by an author.
- Approve a particular translation or edition.
- Override the unique active translation scope and contract-epoch rules.

An author still chooses from eligible applicants and signs the actual scope, rights, split, delivery terms, and contract snapshot.

### 4.2. Entry requirements

The candidate:

- Passes shared eligibility, identity, conduct, and conflict checks.
- Identifies source language, target language, and relevant subject area.
- Demonstrates source-language comprehension and target-language writing ability through prior work or a fair equivalent assessment. A diploma or external certificate may support, but does not by itself prove, translation quality.
- Submits only portfolio items they own or have permission to share. Confidential or client-owned work is not accepted without permission.

The language pair is directional. Certification in A→B does not authorize B→A.

### 4.3. Application sample assessment

The existing applicant-sample assessment is the standardized entry assessment:

- Three independent assessors who hold the appropriate active quality-assessor credential for the language pair.
- Each assessor uses the v9.2.5 six-part rubric: accuracy 35 points, completeness 20, grammar 15, style 10, terminology 10, and instruction compliance 10.
- The median of the three total scores must be at least 80/100 to qualify for the relevant shortlist.
- A score spread of 20 points or more triggers independent disagreement review. No automatic averaging or dropping a score is allowed.
- A score may be invalidated only for a documented rubric or process violation. If replaced, exactly one eligible assessor replaces it and the final decision is still based on three valid scores.
- The review has a maximum 7-day target. Capacity shortage delays the decision; it does not mean failure and does not create an additional fee.

The existing 200 INK application deposit remains 170 INK refundable plus 30 INK dedicated to that applicant's assessment. Any pooled or sponsor-funded alternative must be separately approved and must not cross-spend another applicant's allocation.

Passing the 80-point application threshold means shortlist eligibility, not automatic hiring. If a centralized credential assessment is offered outside an actual listing, it requires a separately approved funding source; the application deposit may not be repurposed silently.

### 4.4. Provisional translator

A candidate whose sample assessment meets the threshold may receive a **Provisional Translator** credential for that direction of translation, subject to:

- A review of rights and provenance for every sample.
- No unresolved critical error involving omitted meaning, fabricated source content, material terminology reversal, or unauthorized reuse.
- Completion of the applicable terminology, confidentiality, and contract modules.
- Assignment only to supervised, clearly scoped tasks.

The application sample is retained as a qualification record and is not published unless the candidate and rights-holder consent. A candidate may not be required to translate a commercially valuable chapter as an unpaid qualifying test.

### 4.5. Supervised translation and full credential

The provisional translator completes three paid, limited-scope translation assignments under supervision. Each assignment:

- Has a defined word/chapter limit, source version, target language, delivery time, compensation, and rights statement.
- Uses commissioned test material, licensed samples, public-domain content, or actual contract work that is paid and authorized.
- Is reviewed against the same six-part rubric by a qualified reviewer who did not supervise the candidate's learning where practical.
- Is scored at least 80/100 with no critical error before it counts as successful.
- Includes one revision opportunity with specific feedback; a resubmission does not erase the first score.

After three successful assignments, an independent credential panel may issue the full credential. If any attempt fails, the candidate receives targeted training and may repeat the affected competency through a new paid assignment where the work is operational or useful. The number and spacing of retakes must be fixed in the policy before the pilot; no unlimited immediate retakes.

The three-commission requirement and training budget are proposed additions, not existing v9.2.5 rules. They must not launch until the budget, rate card, and consent/rights terms are approved.

### 4.6. Per-listing selection and active work

For each application, the author retains the final choice. The selected candidate has 7 days to accept the exact offer. No more than one offer may be pending per slot. The 500 INK translator escrow is reserved only after the parties' consent, contract snapshot, and activation guards are satisfied. Listing state, contract activation, and escrow changes must not be left partially committed.

The translator must submit the first chapter within 30 days of contract activation, excluding a valid recorded pause. After 60 days without an accepted chapter where eligible source material exists, the contract may enter warning and a cure period up to 30 days. No automatic guilt finding or forfeiture follows from a missed period.

The two-author-cancellation limit, 170 INK immediate refund triggers, handover snapshot, fixed chapter sequence, dispute holds, and successor contract-epoch rules in v9.2.5 continue unchanged.

### 4.7. Translator quality maintenance

- Quarterly review of the translator's latest work while active.
- At least 10% random quality review after the pilot's first 10 assignments; during those first 10, review every assignment before publication.
- Renewal every 12 months, subject to policy updates, recent work, rights compliance, quality history, and any remediation.
- An edition's quality label remains specific to its edition and rubric; a translator credential does not imply a quality label.

## 5. Assessor qualification track

### 5.1. Separate credentials

An assessor must hold one or more independent credentials:

1. **Applicant Sample Assessor** — scores translator applicants.
2. **Published Edition Quality Assessor** — reviews an edition that meets the minimum published-chapter threshold.
3. **Contract Milestone Reviewer** — checks deliverables against a signed contract's acceptance criteria.

Credentials are not interchangeable. An assessor is not automatically a moderator, arbitrator, contract party, or financial decision-maker.

### 5.2. Entry requirements and common learning

In addition to shared checks, an assessor must:

- Demonstrate the relevant language-pair competence and subject familiarity.
- Complete training on the specific rubric, evidence handling, conflict checks, reasoned feedback, score integrity, and appeal boundaries.
- Pass a policy comprehension test with a proposed minimum of 90/100 and all critical integrity/safety items correct.
- Complete a practical calibration test using blind benchmark samples with an independently established reference rubric.

The 90-point training threshold is a proposed pilot threshold and must be empirically calibrated before use. It is not a reason to change the v9.2.5 80-point substantive assessment threshold.

### 5.3. Practical calibration test

For the relevant credential, the candidate completes five blind cases:

- Applicant Sample Assessor uses the six weighted criteria in v9.2.5.
- Published Edition Quality Assessor uses four equally weighted criteria: semantic fidelity, naturalness, terminology consistency, and presentation/editing.
- Contract Milestone Reviewer uses the signed acceptance criteria and may not substitute a public quality label or moderation finding.

The candidate must score at least 85/100 overall, be within the published tolerance band on at least four of five benchmark cases, and make no critical evidence, conflict, or procedure error. The reference answer is a bounded expert range with written rationale, not one unquestionable score. The tolerance band must be tested for inter-rater reliability and approved per rubric version.

### 5.4. Supervised work and full credential

After calibration, the candidate performs three supervised assignments of the relevant type:

- Each assignment is real and paid if its output influences an applicant, published label, contract acceptance, or other operational decision.
- An active independent assessor reviews the candidate's evidence, scoring, rationale, and deadline compliance.
- The candidate must achieve process QA of at least 80/100 on each assignment.
- A score below 80 triggers a written QA notice and 7-day appeal route. No payment is withheld or moved to the training fund while a valid appeal is pending. The 10 INK applicant allocation follows the existing terminal rules.
- If an assignment cannot be performed because of capacity, its unperformed allocation is refunded to the correct applicant; it is not diverted to training.

Upon three successful supervised assignments, an independent credential panel may issue full status. A candidate can hold only the task types and language pairs actually assessed.

### 5.5. Assignment rules and decision quality

Every task requires a suitable active credential and fresh conflict check. Assessors must:

- Work independently before seeing peers' scores.
- Cite the relevant evidence and rubric basis.
- Submit any uncertainty or conflict rather than guessing.
- Correct factual or procedural errors through an append-only correction or replacement event, not by erasing the original.
- Never receive extra compensation for an applicant passing, failing, a specific score, a label, a contract outcome, or a moderation result.

For applicant assessments, three valid assessors are required and the median governs. A spread of at least 20 points follows the independent disagreement process, including reasoned invalidation and at most one replacement where justified. For edition quality, three independent assessors and the median are required; a median below 80 means no quality label, not a violation. For milestone review, acceptance follows only the contract snapshot.

### 5.6. Assessor maintenance

- Blind calibration at entry and when a rubric materially changes.
- Quarterly review of timeliness, rubric adherence, evidence quality, conflicts, and audit results.
- During the pilot's first 10 assignments, review every assignment; thereafter audit at least 10% randomly, and increase the rate after a material quality concern.
- Renewal every 12 months.
- One isolated correctable QA miss normally triggers coaching and targeted recalibration. Two consecutive final QA results below 80 require suspension from independent work until retraining and a fresh calibration. A critical integrity, confidentiality, or conflict breach may trigger immediate protective suspension, pending independent review.

Outcome agreement with the majority is not, by itself, an accuracy measure. Accuracy is assessed through independent appeal results, blind audits, and quality of reasoning.

## 6. Moderator qualification track

### 6.1. Moderator authority and limits

A moderator applies a specific community policy to assigned cases. Moderators do not:

- Decide contractual payment disputes unless separately qualified as an arbitrator.
- Settle or edit financial accounts.
- Treat report count, ratings, quality scores, device signals, or missing capacity as proof of violation.
- Decide an appeal of a case they handled or whose confidential vote they saw.
- Receive a bounty or a higher fee based on the direction of their vote.

### 6.2. Entry requirements

The candidate must:

- Pass shared eligibility, identity, conduct, privacy, and conflict checks.
- Demonstrate the language proficiency required for the lowest moderator panel tier in the selected market. Existing v9.2.5 requires at least CEFR B1 for T3, B2 for T2, and C1 for T1, subject to an approved market rule.
- Complete the policy, evidence, child-safety escalation, copyright/report classification, recusal, decision-writing, notice, appeal, and financial-hold-boundary modules.
- Pass a proposed policy exam at 90/100 or higher, with every critical safety, privacy, conflict, and authority question correct.
- Complete five mock case exercises covering at least: no violation, insufficient evidence, capacity failure, urgent safety escalation, and a scoped temporary hold.

The 90-point exam threshold is a proposed pilot threshold requiring calibration. The mock cases do not count as real decisions, provide no sensitive production access, and cannot create findings or financial effects.

### 6.3. Shadowing and provisional status

After passing the entry exam, the candidate:

- Observes at least five anonymized or access-limited case walkthroughs.
- Demonstrates correct conflict identification, evidence classification, scope selection, and decision rationale in all five mock cases.
- Receives a provisional, language-scoped credential.

A provisional moderator may prepare a draft recommendation only on an expressly supervised, paid assignment. A senior active moderator independently decides and records the final outcome. The provisional person cannot vote, approve a financial hold, contact a party as the decision-maker, or access evidence beyond the assigned need.

The candidate completes three paid supervised assignments with process QA of at least 80/100 and no critical breach. These assignments must not count as independent moderator experience for tier progression. The moderator trainer and final QA reviewer should be different people whenever a suitable independent pool exists; any exception needs documented conflict review.

### 6.4. Full entry tier: T3

After successful supervised assignments, the independent qualification panel may certify the candidate as:

- **MODERATOR_LANGUAGE** for the approved language and policy scope; and
- **T3 panel tier**, where existing requirements are met: at least B1 language proficiency and internal qualification.

T3 is the entry panel tier, not a low-trust exemption. T3 moderators remain subject to the same conflict rules, evidence standards, audit, appeal, confidentiality, and conduct protections as other tiers.

T3 status does not waive the composition of a seven-person panel. The existing panel composition remains 4 T1, 2 T2, and 1 T3 when a suitable pool exists; quorum remains at least five valid votes and a finding direction requires at least five of seven votes. Missing capacity triggers escalation and reopenable statuses, not a smaller panel or lower quorum.

### 6.5. Tier progression and language distinction

Moderator panel tier and progression rank are separate:

- **Panel tiers:** T1, T2, T3; determine panel composition.
- **Progression ranks:** MOD_R1, MOD_R2, MOD_R3; track moderator development.
- **Language proficiency:** CEFR A1–C2 or an approved equivalent; demonstrates language competency.

The existing v9.2.5 criteria remain:

- T3 requires B1+ and internal qualification.
- T2 requires B2+ and at least 20 eligible completed tasks.
- T1 requires C1+ and at least 50 eligible completed tasks.
- MOD_R1→MOD_R2 requires at least 15 resolved cases, overall and recent-case accuracy of at least 80%, on-time completion of at least 90%, and no violation in the prior 14 days.
- MOD_R2→MOD_R3 requires at least 35 total cases, including 15 at MOD_R2; overall accuracy at least 88%, last-15 accuracy at least 86%, on-time completion at least 95%, and no tier demotion in the prior 30 days.
- Existing demotion thresholds and minimum samples remain unchanged.

Promotion/demotion accuracy is based on disjoint appeal panels or blind audits, with the minimum independent sample required by v9.2.5. A lack of sample does not trigger automatic promotion or demotion. The moderator receives the calculation and may appeal within 7 days.

### 6.6. Specialist child-safety permission

Ordinary moderator qualification does not grant access to suspected child sexual abuse or exploitation material, raw sensitive evidence, or restricted identity records.

The specialist permission requires separate selection, lawful eligibility, dedicated training on safe handling and escalation, strict purpose-limited access, audit, retention/deletion, and a verified primary/backup on-call roster. No specialist access is granted until the market's coverage and incident drill pass. If coverage is absent, the affected publish/serve scope is disabled while report intake and unrelated product functions remain available.

### 6.7. Moderator maintenance

- All assigned tasks are checked for conflict before assignment and before ballot submission.
- The first 10 independent cases are all reviewed through blind audit or disjoint appeal where feasible; thereafter at least 10% of closed cases are independently audited, preserving the existing minimum.
- Promotion, demotion, accuracy, and on-time thresholds are those in v9.2.5; sample shortages never become adverse findings.
- Credential renewal is annual and includes policy refresh, scope confirmation, conduct review, privacy training, and audit results.
- An ordinary correctable writing or rubric error triggers coaching; repeated low QA triggers suspension and retraining. A credible severe safety/privacy/integrity concern may trigger immediate protective suspension with prompt independent review.

## 7. Ongoing quality, discipline, and appeals

### 7.1. Quality indicators

The program tracks quality without rewarding a preferred outcome:

- Rubric and policy adherence.
- Evidence traceability and sufficiency.
- Reasoned explanation and clarity.
- Correct conflict declaration and recusal.
- On-time completion and communication.
- Independent audit and appeal-process results.
- Privacy, safety, and procedural compliance.
- Correction and remediation completion.

It does not rank workers by applicant pass rate, vote direction, author preference, number of sanctions, number of reports upheld, public rating, or financial amount affected.

### 7.2. Coaching and remedial action

For non-critical, correctable issues:

1. Notify the worker with specific examples and the applicable policy/rubric.
2. Allow the worker to respond and request correction of factual errors.
3. Assign targeted training or a supervised recalibration.
4. Limit the credential only if the specific skill or scope requires it.
5. Restore independent eligibility after the remediation standard is met.

Remediation cannot be used to change a finalized merits decision without the formal appeal or correction process.

### 7.3. Protective suspension and revocation

Immediate temporary suspension may be used where there is credible evidence of:

- Deliberate evidence fabrication or score manipulation.
- Serious undisclosed conflict or collusion.
- Unauthorized disclosure or access of sensitive material.
- Threats, harassment, retaliation, or misuse of authority.
- Repeated work outside certified scope.
- A serious safety or legal risk requiring restricted access.

The suspension notice states its scope, reason category, review date, and how to respond. An independent reviewer not involved in the incident reviews it promptly. Suspension is not a final finding, does not automatically forfeit compensation already earned, and does not alter a user's financial balance. Final sanctions require a reasoned process and an appeal route.

Credential revocation is scoped to the affected role, language, market, or task unless the evidence justifies broader restrictions. A separate legal or platform-account action follows its own due process.

### 7.4. Appeal and correction

- Candidate appeal of a test, credential, or renewal decision: within 7 days of notice.
- Worker appeal of a QA or disciplinary decision: within 7 days of notice.
- Appeals go to a reviewer disjoint from the original assessor, trainer, supervisor, and decision-maker.
- The appeal can uphold, reverse, or return the matter for a fresh assessment. It must state evidence and policy basis.
- If notice was not delivered or did not explain the deadline, the appeal clock does not fairly begin until a corrected notice is sent.
- Financial corrections use linked compensating entries; no appeal silently edits an old record.

### 7.5. Appeal access and repeated filings

Credential, examination, QA, renewal, suspension, and revocation appeals are free to file. The 100 INK procedural deposit in the v9.2.5 moderation process applies only to the moderation appeal scope defined there; it is not a certification fee and must not be charged to a role candidate by implication.

An unsuccessful appeal is not abuse and does not forfeit a deposit or earned compensation. A materially identical repeat filing may be closed as duplicate only after the person is told why and given a route to submit new evidence, correct a procedural defect, or appeal a new decision. Proven fraud, collusion, threats, or deliberate process disruption requires a separate, independent conduct decision with notice, evidence, response, and appeal. Any moderation deposit is handled under the v9.2.5 rule: returned after processing regardless of outcome, except for a separately established fraud decision after its own appeal period.

## 8. Renewal, capacity, and operational opening

### 8.1. Renewal

All role credentials expire 12 months after issue unless renewed. Renewal requires:

- Current eligibility and conflict disclosures.
- Completion of policy changes and refresher modules.
- Review of recent work and audit history.
- Recalibration if the rubric changed or reliability fell below threshold.
- Confirmation of continued market, language, rights, and compensation scope.

A credential expiring during a task does not erase work already performed. No new task may be assigned after expiry. Open work is transferred or completed under a documented exception approved by an independent owner; no one may self-extend their credential.

### 8.2. Capacity gates by service

The credential pool is considered open only where a documented roster and backup capacity exist:

- **Translator marketplace:** at least one active, available, conflict-eligible translator for the direction, plus a reasonable waitlist for the published service level. No job offer is made to an expired or mismatched credential.
- **Three-person assessment:** at least three eligible assessors for the exact task and language pair, with a plan for replacement that preserves independence. If unavailable, the assessment is delayed; no smaller panel or extra applicant fee is allowed.
- **P2 moderation:** at least 20 active qualified moderators in the relevant language before deposit is accepted or the 30-day collection clock begins. Each merits panel still requires seven qualified members and the specified composition/quorum.
- **P0 child safety:** verified primary and backup specialist coverage, escalation, notification tests, and a passed drill before the affected market/content scope is served.

“Reasonable waitlist” is not a substitute for the fixed 20/7 moderation thresholds. A market-specific translator service level must be chosen before the pilot.

#### Capacity-wait lifecycle

Capacity shortage pauses the merits clock; it never creates a failure, violation, lower quorum, extra fee, or adverse inference. The user sees the stage, that capacity is the reason for the pause, what remains blocked, and the next update date, without seeing confidential identities or votes.

For a case or application blocked only by capacity, send an update at least every 7 calendar days. At day 30, require an explicit choice to continue waiting for one further 30-day cycle or withdraw. Each later 30-day cycle requires a fresh choice. If the user does not respond, move the record to **PAUSED_AWAITING_USER**: make no new assignment or charge, preserve the right to resume or withdraw, and keep unspent funds refundable to their original source. On withdrawal or a capacity-based stop, refund the unspent deposit/allocation; pay only valid work already completed. Do not treat silence as consent, a merits outcome, or forfeiture.

The day-30 choice notice is placed in the user's account inbox and sent through an approved notification channel. If delivery cannot be confirmed, keep the case paused and do not start a response deadline or forfeit funds. A user who resumes after a pause receives the same remaining rights and financial position; any new work requires fresh capacity and funding checks.

The existing seven-day target for applicant disagreement review remains a target, not a basis for failure or an extra fee. The P2 30-day supporter-collection clock is distinct from the capacity-wait clock and may start only after the existing 20-active-moderator gate is met. If a required panel cannot be formed, the case enters the capacity-wait lifecycle; withdrawal or a capacity-based stop returns the applicable procedural deposit under v9.2.5.

### 8.3. Pilot gates

The pilot runs only for selected language pairs and markets where:

1. Role descriptions, assessment rubrics, policies, and candidate notices are published.
2. All compensation rates and task funding sources are approved, funded, and shown before acceptance.
3. The active roster meets the capacity gates for each service being enabled.
4. Trainers, graders, supervisors, reviewers, and approvers have passed separation-of-duties checks.
5. Training material and examination samples have rights clearance and privacy review.
6. Candidate testing, accessibility accommodations, notices, appeals, audit, and suspension pathways have been rehearsed.
7. Conflict screening works at all four assignment checkpoints.
8. No task is assigned outside a current credential or approved scope.
9. Base task payments and the maximum required review/replacement contingency are reserved from approved, non-cross-spendable sources.
10. Credential-state races, capacity pauses, withdrawal/refund, linked-account review, notice privacy, and simulation/production separation have passed end-to-end drills.

First 10 assignments per role/scope are subject to 100% independent quality review. After those 10, the normal minimum is 10% random audit, with increased coverage after incidents or deterioration.

### 8.4. Stop and expand criteria

Pause only the affected role, language pair, market, or task type if:

- Required policy, supervisor, rate card, funding, roster, or specialist coverage is missing or expired.
- A serious confidentiality, evidence, conflict, or payment integrity incident is unresolved.
- A critical assessment defect shows the rubric or qualification test is unreliable.
- The service cannot meet the panel composition, quorum, or safe staffing requirements.

Proposed expansion criteria, to be validated during the pilot:

- 100% of assignments went to currently credentialed, correctly scoped people with conflict checks recorded.
- 100% of first-10 assignments passed independent review at the required task QA threshold or were remediated before use.
- After normal sampling begins, task QA remains at or above 80/100 for each audited assignment, and no unresolved critical defect remains.
- Appeal, response, privacy, and compensation records are complete and independently reconciled.
- Capacity and backup coverage remain stable for the policy-defined observation window.

These are proposed readiness thresholds, not evidence that the program has passed them.

## 9. Required records and user-facing transparency

For every credential and assignment, retain only the necessary evidence:

- Candidate identity verification outcome and restricted reference, not raw identity in ordinary reviewer records.
- Role, scope, language pair/market, rubric and policy versions.
- Training modules and assessment attempts with reasons.
- Supervisors, graders, approvers, conflict declarations, and recusal decisions.
- Credential state changes, effective times, expiry, restrictions, and audit references.
- Accepted task terms, rate, funding source, completion evidence, QA, appeal, and payment status.
- Notices, responses, and final reasons for suspension, renewal refusal, or revocation.

The candidate can see their credential scope, expiry, training gaps, feedback, appeal status, and payment status. They cannot see confidential information about other candidates, private moderation evidence, hidden votes, or another person's identity without an approved purpose.

Public profiles may show only active role credentials, language scope, tier where appropriate, and expiry/verification status. They must not imply that certification guarantees perfect work, legal endorsement, employment, or endorsement of a particular content item.

### 9.1. Notices and resistance to inference

Private notices must provide enough information for the recipient to understand and challenge a decision: the decision scope, reason category, applicable policy/rubric version, relevant evidence summary, effective date, response or appeal deadline, and support route. Redact reporter, witness, candidate, and panel identities unless disclosure is legally required and separately approved. Never disclose confidential ballots, vote direction, individual scores of other people, exact panel composition, or operational details that would identify a reviewer by timing.

Public or group progress updates use broad workflow states and avoid small-cell counts, precise timestamps, or combinations of language, panel size, and timing that could reveal identities. Before pilot, test notice examples and status views for re-identification and inference risk. A privacy reviewer must approve any exception and record why the less revealing option is insufficient.

### 9.2. Training, simulation, and production separation

Training and simulation records are explicitly marked as non-production. They use synthetic or properly de-identified material and cannot create live findings, payment effects, user restrictions, production quality labels, or moderator experience for MOD_R1/R2/R3 or T1/T2/T3 progression. A mock exam may count only toward the candidate's stated training/credential requirement; it is never counted as a real case or production assignment.

Training records may be retained in the restricted credential file for the stated qualification and appeal purpose. They must remain separate from production case records, operational ledgers, performance metrics, and public profiles. No production evidence may be copied into training by default. Any approved transfer of sanitized material is one-way, documented, access-limited, and reviewed for privacy and rights. Paid supervised work that affects a real decision is production work, not simulation.

## 10. Decision ownership

| Decision | Owner | Required independent control |
|---|---|---|
| Role policy, rubric, thresholds | Product/policy owner for the market | Two independent approvals, impact report, test fixtures, effective date |
| Candidate eligibility | Admissions function | Reviewer separate from candidate and trainer; appeal route |
| Practical grading | Qualified assessor panel | Blind work, conflict checks, versioned rubric |
| Credential issue/renewal | Credential panel | At least two independent reviewers; neither requester nor sole trainer |
| Assignment and recusal | Service owner | Conflict checks at each checkpoint, auditable reassignment |
| Task payment | Finance/ledger function | Valid task evidence and source allocation; no merits decision |
| Suspension/revocation | Independent conduct/credential panel | Notice, scoped action, evidence, response, appeal |
| Child-safety specialist access | Safety owner | Market authority, primary/backup coverage, least privilege, access audit |

Requester, target executor, trainer, and approver roles must be separated where the policy requires. Two approvals from one account do not count as dual control.

## 11. Proposed acceptance tests

These are behavioral tests for a future implementation and operational pilot. They do not prove implementation.

### Admissions and credentials

- An applicant without the required market eligibility cannot enter supervised or active status.
- A missing policy or expired policy blocks only the affected role/scope.
- A test score below the threshold cannot be offset by a high score in another section when a critical item failed.
- An appeal is reviewed by people disjoint from the original training and grading team.
- One person cannot approve their own credential or count as two approvers.
- Expired credentials cannot receive new tasks; expiry does not erase prior completed work or payment claims.

### Translator

- A→B credential cannot be used for B→A.
- A portfolio item without verified sharing rights cannot be used for qualification or publication.
- Applicant median 79.99 does not qualify for the shortlist; 80.00 meets the numeric threshold if no critical rule is violated.
- A score spread of 20 or more enters independent disagreement review; no automatic averaging or arbitrary score deletion.
- A failed applicant task does not cause evaluator payment to depend on applicant pass/fail.
- A supervised translation used in a real listing is paid and cannot be published without rights and consent.
- Contract activation, listing FILLED state, and the 500 INK escrow cannot be partially committed.

### Assessor

- Applicant assessment, edition review, and milestone review credentials cannot substitute for one another.
- Three valid assessors are required where the source policy requires three; missing capacity does not reduce the panel.
- A QA score below 80 with an in-window appeal cannot be paid or moved to the training fund before final disposition.
- A worker with a conflict is blocked at invitation, acceptance, and submission checkpoints.
- Pay is unchanged by score direction, applicant selection, label, or contract outcome.
- A single task allocation cannot be used for two applicants or two compensation sources.
- Any required dispute/replacement task is funded from the pre-approved integrity reserve, never another applicant's allocation.
- A linked-account signal alone cannot disqualify or sanction a candidate; independent review and response opportunity are required.

### Moderator

- A provisional moderator cannot vote, issue a final finding, approve a financial hold, or access unneeded sensitive evidence.
- T3/T2/T1 thresholds and CEFR proficiency are stored and evaluated as separate concepts from MOD_R1/R2/R3.
- A P2 case cannot collect deposit or start its clock below 20 active qualified moderators.
- A moderation panel cannot start without the required seven-person roster; quorum remains five and a direction requires five votes.
- A panel member cannot hear an appeal for a case they handled or whose confidential vote they saw.
- Missing panel, quorum, or on-call coverage does not create a merits finding or financial penalty.
- Child-safety evidence access is denied without the separate specialist credential and active coverage gate.
- A capacity pause sends a seven-day update; at day 30 the user chooses another cycle or withdrawal, and silence never creates an adverse finding or forfeiture.

### Compensation, privacy, and operations

- No operational task can be accepted without a displayed approved rate and funded source.
- Unperformed work is not paid as completed, and no applicant's funds are used for another applicant.
- Credential and assignment histories cannot be erased by account deletion while valid payment, appeal, or legal obligations remain.
- Raw identity, private evidence, or confidential votes do not appear in ordinary credential audit views.
- A single serious incident can pause the affected scope without shutting unrelated product modules.
- A submission racing expiry/suspension is resolved by its recorded effective order; a prior valid submission is preserved for review, while a prior restriction blocks final submission.
- Training/simulation data cannot affect production decisions, payments, public labels, or moderator experience counts.
- Notices disclose appeal-relevant reasons without exposing identities, ballots, or re-identifying panel details.

## 12. Decisions required before pilot enablement

The workflow and safeguards are specified here. The following market, commercial, and evidence parameters still require named owners and approval before the affected scope can launch:

1. Initial language pairs and market jurisdictions.
2. Lawful age and paid-work eligibility per market.
3. Exact identity verification and data retention rules for each role.
4. Translator proficiency equivalencies and role/task-specific calibration tolerance bands, based on approved benchmark evidence.
5. Assessor benchmark owners, benchmark review cycle, reference adjudication process, and acceptable score tolerance.
6. Moderator exam bank, critical safety items, and market-specific policy curriculum.
7. Rate cards and funded sources for translator qualification assignments and contract milestone review.
8. Rate cards for applicant assessors, edition assessors, and moderators, plus the separately funded maximum dispute/replacement reserve, while preserving the existing 10 INK applicant-slot and 3% moderator pool rules.
9. Retake spacing and maximum attempts.
10. Accessibility accommodations and privacy-reviewed candidate/appeal notices.
11. Pilot observation windows and market-specific service-level expectations. The capacity checkpoint defaults in this design are updates every 7 days and an explicit choice every 30 days.
12. Lawful identity-linkage method, retention periods, and privacy, legal, employment, and child-safety approval.

If any required item is missing, the affected role, language pair, market, or task type remains disabled. No implicit rate, legal rule, benchmark tolerance, or funding source is introduced.

## 13. Self-review

- **Coverage:** Includes the full application-to-exit lifecycle for translator, three assessor task types, and moderator; preserves v9.2.5 panels, thresholds, application deposit, applicant pool, compensation pools, conflict rules, and child-safety controls.
- **No implementation leakage:** Describes user and operator behavior without prescribing application code, database schema, APIs, or source-level functions.
- **Threshold distinction:** Existing thresholds are identified as inherited. New 85/90-point entry gates, three supervised tasks, annual renewal, and pilot expansion metrics are explicitly marked as proposals requiring calibration and approval. Critical-defect rules are versioned and role-specific; they cannot be improvised after grading.
- **No false readiness claim:** The document repeatedly states that a design and proposed acceptance tests do not prove implementation, funding, legal approval, or operational readiness.
- **Scope:** The three roles share governance and are separate certification tracks; no unrelated product subsystem is included.
- **Remaining dependencies:** Section 12 contains intentional market/commercial approval gates, not undefined workflow behavior. No role may go live until its required rate card, reserve, benchmark, legal basis, privacy controls, and staffing are approved.
