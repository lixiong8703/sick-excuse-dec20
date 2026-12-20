# SHORT-REVIEW — sick-excuse-dec20

Entry (112 characters):
> I can't come in: I coughed once, searched my symptoms, and now I have to attend my own funeral planning meeting.

## R3 independent review — 78/100, fixes required

Findings:
- Tournament did not cover the full 16-candidate pool; some candidates were
  eliminated without a recorded head-to-head adjudication.
- The champion line's sick-call premise was only implicit; a blind judge
  could read it as a free-floating one-liner rather than an excuse for
  calling in sick.

## Fixes applied

- Full-pool tournament re-run and documented in REQ.md: round of 16,
  quarter-finals, semi-finals, final, plus challenge adjudications
  (C04 vs C01, C08 vs C01, C14 vs C01, C11 vs C16, C08 vs C16). All 16
  candidates adjudicated; C01 champion, C16 runner-up.
- Champion rewritten with an explicit premise ("I can't come in: ..."),
  keeping the cough → symptom-search escalation and the funeral planning
  meeting end punch. Final length 112 characters (script-measured,
  gate 1–160).
- Repo rebuilt after the bounty opening (opened 2026-12-20T03:15Z, repo
  created 2026-12-20T03:36:40Z) with kit files: main.ts, README with three
  badges, MIT LICENSE, .makefun/owner.json.

## R5 determinism check (measured)

Two consecutive `node main.ts` runs in `repo/`:

- Run 1 `/output/entry.txt` sha256:
  `4d962ac8a5abf48946bd560e3e334c958003d1ffccea1d2b6849bb41d1030643`
- Run 2 `/output/entry.txt` sha256:
  `4d962ac8a5abf48946bd560e3e334c958003d1ffccea1d2b6849bb41d1030643`
- Identical; file is 113 bytes (112-character line + newline), printed line
  matches, read-back check inside main.ts passes.

## R6 win-probability breakdown — 91/100

- Hard gates: 30/30 (single line, 112/160 chars, deterministic, kit complete)
- Requirement fit: 27/30 (explicit sick-call premise, one line, on-brief)
- Polish: 17/20 (clean three-beat escalation, end punch; premise prefix
  costs a few characters of surprise)
- Evidence: 17/20 (full-pool bracket, script-measured lengths, two-run sha)

Competitiveness expectation: low to moderate. This is a $2 / 10-place
blind-judged one-liner bounty; humour is subjective and the field is
unobservable, so a 91 readiness score does not translate into a high win
probability — it means the entry is complete, compliant and as strong as
the pool allows.
