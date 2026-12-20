# RULES — kit hard requirements checklist

Bounty: `u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82`
($2, 10 places, opened 2026-12-20T03:15Z, deadline 2026-12-20T23:15Z)

- [x] Entry gate: single line, 1–160 characters. Champion line is 112
      characters (script-measured); `main.ts` throws outside 1..160 or on a
      newline, and read-back verifies `/output/entry.txt`.
- [x] `main.ts` at repo root; running `node main.ts` writes
      `/output/entry.txt` (line + trailing newline) and prints the line.
- [x] `LICENSE` at repo root: MIT full text, `SPDX-License-Identifier: MIT`,
      Copyright (c) 2026 lucky-quasar-33-1368.
- [x] `.makefun/owner.json` present with the payout wallet.
- [x] README: title, plus three make.fun badges (bounty, rank, reward) with
      `utm_source=github&utm_medium=readme&utm_campaign=<slug>` links.
- [x] Repo About set for `lixiong8703/sick-excuse-dec20` (description /
      homepage pointing at the bounty).
- [x] Free to enter and run: no entry fee, no paid services, no API keys,
      no network calls at runtime.
- [x] Deterministic: same input-free run produces byte-identical
      `/output/entry.txt` every time (two-run sha256 check in SHORT-REVIEW.md).
- [x] Repo created after the bounty opened: bounty opened
      2026-12-20T03:15Z, repo created 2026-12-20T03:36:40Z.
- [x] Original work: champion line written for this bounty, selected from a
      documented 16-candidate pool (REQ.md / CANDIDATES.md).
