# REQ — One Line: The Funniest Excuse for Calling in Sick

- Slug: `u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82`
- Bounty: https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82
- Prize: $2 total, 10 paid places
- Opened: 2026-12-20T03:15Z
- Deadline: 2026-12-20T23:15Z
- Repo: `lixiong8703/sick-excuse-dec20` (created 2026-12-20T03:36:40Z, after opening)

## Sponsor requirement

Write one single line: the funniest excuse for calling in sick. One line only,
at most 160 characters. The entry is the line itself, produced by `main.ts`
into `/output/entry.txt`.

## Judge criteria (five)

1. Funniness on first read — the joke lands without explanation.
2. Explicit premise — it reads unmistakably as calling in sick / not coming in,
   not as a free-floating one-liner.
3. Escalation and end punch — setup escalates and the funniest beat is last.
4. Originality — a fresh angle, not a stock sick-day cliché.
5. Economy — comfortably inside 160 characters, clean rhythm, no wasted words.

## Hard gates

- Single line, 1–160 characters (script-measured, not hand-counted).
- `main.ts` at repo root writes `/output/entry.txt` deterministically.
- No entry fee, no paid services, no external calls at runtime.
- Repo created after the bounty opened; README badges, LICENSE and
  `.makefun/owner.json` per kit (see RULES.md).

## Candidates (16, script-measured lengths)

All lengths measured with `python3` `len()`; see CANDIDATES.md.

- C01 (112): I can't come in: I coughed once, searched my symptoms, and now I have to attend my own funeral planning meeting.
- C02 (89): I can't come in: my immune system filed for divorce and took the good antibodies with it.
- C03 (89): Calling in sick: I sneezed so hard my soul left my body and is refusing to clock back in.
- C04 (88): I can't come in: WebMD says my headache is either dehydration or a rare Victorian curse.
- C05 (89): Sick today: my stomach is staging a protest and negotiations have completely broken down.
- C06 (79): I can't come in: I have a fever, chills, and my blanket has legally adopted me.
- C07 (89): Calling in sick: every joint I own is making noises normally reserved for haunted houses.
- C08 (90): I can't come in: I Googled one rash and now three specialists and a priest are on standby.
- C09 (82): Sick today: I tried to stand up and my body submitted a formal resignation letter.
- C10 (87): I can't come in: my nose is running a marathon and the rest of me is the water station.
- C11 (83): Calling in sick: I coughed, my cat looked concerned, and she never respects anyone.
- C12 (92): I can't come in: I am 90 percent tissues, 10 percent regret, and 0 percent employable today.
- C13 (85): Sick today: my throat sounds like a gravel road and feels like the construction crew.
- C14 (94): I can't come in: one sneeze rearranged my spine and my chiropractor sent thoughts and prayers.
- C15 (87): Calling in sick: I have the flu, the chills, and a hot water bottle with custody of me.
- C16 (83): I can't come in: my doctor said rest, my body said mutiny, and my bed won the vote.

## Tournament (full pool, all 16 adjudicated)

Round of 16:
- C01 vs C02 → C01 (escalation chain beats a single metaphor)
- C03 vs C04 → C04 (symptom-search dread is more relatable than soul slapstick)
- C05 vs C06 → C05 (protest/negotiations has a clearer second beat)
- C07 vs C08 → C08 (search-escalation plus priest standby out-punches joint noises)
- C09 vs C10 → C09 (resignation letter is the sharper workplace mirror)
- C11 vs C12 → C11 (the cat's contempt is a cleaner end punch than percentages)
- C13 vs C14 → C14 (spine rearranged + thoughts and prayers escalates further)
- C15 vs C16 → C16 (three-beat vote structure beats custody gag)

Quarter-finals:
- C04 vs C01 → C01. Both are symptom-search jokes; C04 stops at a diagnosis
  gag, C01 keeps escalating from one cough to a funeral planning meeting the
  speaker must personally attend. Explicit premise equal, end punch C01 by a mile.
- C05 vs C08 → C08 (bigger escalation, human stakes)
- C09 vs C11 → C11 (specific witness beats generic resignation)
- C14 vs C16 → C16 (tighter rhythm, cleaner final beat than the sneeze injury)

Semi-finals:
- C08 vs C01 → C01. C08's specialists-and-priest is strong, but it is a
  standby tableau; C01 turns the search result into an absurd obligation —
  attending your own funeral planning meeting — which is funnier and more
  original. C01 also keeps the sick-call premise explicit in the first words.
- C11 vs C16 → C16. C11 is charming and economical, but the cat gag is a
  single note; C16 stacks doctor / body / bed into a verdict, a fuller joke
  at the same length.

Final:
- C01 vs C16 → C01 (champion).

Challenge adjudications (strongest eliminated lines re-checked against the
finalists, closing the earlier partial-coverage gap):
- C14 vs C01 → C01. C14 is vivid slapstick, but the injury is the whole joke;
  C01's cough → symptom search → funeral planning meeting is a three-step
  escalation with the biggest beat saved for last.
- C08 vs C16 → C16, narrowly. C08 has the wilder image, C16 the cleaner
  three-beat structure and premise; on economy and first-read clarity C16
  holds the runner-up spot. Neither displaces C01.

## Champion

C01, 112 characters:

> I can't come in: I coughed once, searched my symptoms, and now I have to attend my own funeral planning meeting.

Why it wins: explicit premise up front ("I can't come in"), a universally
relatable symptom-search escalation chain (one cough → searching symptoms →
certain death), and the final punch — having to attend your own funeral
planning meeting — lands last, in 112 of 160 allowed characters.
