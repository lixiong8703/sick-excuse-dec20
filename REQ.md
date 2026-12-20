# REQ — One Line: The Funniest Excuse for Calling in Sick
Slug: u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82 | $2/10 | deadline 2026-12-20T23:15Z (12-21 06:15 WIB) | published 2026-12-20T03:15Z (10:15 WIB); repo built only after opening.
Source: api-snapshot-2026-12-20/all.json + kit RULES.txt (judge brief verbatim there).

## Sponsor ask (verbatim essence)
"Write the single funniest one-line excuse for calling in sick to work, at most 160 characters. An AI judge compares excuses two at a time and keeps the one that lands the hardest. One entry per account. Free."

## Judge criteria (in order)
1. Must be a one-line excuse for calling in sick to work; anything else loses.
2. Funniest.
3. Lands hardest: strongest immediate comic impact, clean punchline.
4. Single-line form, not a multi-line scene.
5. At most 160 characters. Length for its own sake does not count.

## Hard gates
- /output/entry.txt UTF-8, 1–160 chars, not only whitespace.
- New public repo after opening (03:15Z); main.ts root; OSI LICENSE; owner.json; README 3 linked badges; About website+topic makefun. Free entry.

## Scoring / bonus
- Scoring: criteria 2–3 (laugh + clean hard punchline, ideally last clause).
- Bonus: brevity (tie-break smaller bytes), excuse plausibility frame with absurd escalation.

## Benchmark (winners-library has no blind-text sample)
Channel pattern (PIPELINE): pool ≥15, full tournament incl. play-in, script-measured lengths. Avoid generic "my dog ate..." and plain symptom lists; specific modern detail (symptom search, voice note, calendar invite) lands harder.

## Candidate pool (16)
C01 I coughed once, searched my symptoms, and now I have to attend my own funeral planning meeting.
C02 My voice is gone, so I am sending this excuse by interpretive dance and a note from my kettle.
C03 I woke up sounding like a haunted accordion, and HR has asked me to keep the haunting at home.
C04 I cannot come in: my sinuses have unionized and are demanding weekends, tissues, and respect.
C05 I sneezed so hard my calendar moved our meeting to next week out of self-defense.
C06 I am sick enough that my thermometer asked for a second opinion and a small raise.
C07 My stomach has filed a formal complaint against last night's gas-station sushi and named me as a witness.
C08 I tried to get dressed and my body submitted a resignation letter with immediate effect.
C09 I have a fever, a cough, and a doctor's note that just says "absolutely not" in three languages.
C10 I cannot talk, type, or be perceived today; my immune system is running a closed-door meeting.
C11 I woke up with a voice like a fax machine negotiating with a gravel driveway.
C12 My allergies have mistaken my face for a public park and invited every pollen in the county.
C13 I am quarantining with soup, tissues, and a blanket that has seen things it will never repeat.
C14 I coughed in the group chat and three coworkers have already filed for emotional sick leave.
C15 My head feels like a browser with 47 tabs open and every one of them is playing a different alarm.
C16 I cannot come in because my body has updated overnight and the new version is incompatible with pants.

## Tournament (full pool)
Play-in: C02>C13, C05>C12, C07>C09, C15>C10.
QF: C01>C02 (cleanest escalation, funeral-meeting punch), C03>C05, C16>C07, C06>C15.
SF: C01>C03 (C03 image-only, C01 has story+punch), C16>C06.
Final: C01>C16 — symptom-search escalation is the most relatable modern beat and "funeral planning meeting" lands as a clean final-clause punch (criteria 2–3); C16 pants gag is strong but narrower.
Champion: C01.
