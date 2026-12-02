# Materials

What each exam on this site was built from, what's still missing, and how much content each topic has. Update this file whenever material is added (see the `course-study-site` skill, "Adding material later").

## Final (`final/`)

Exam: Thursday, December 10, 2026. 80 multiple-choice questions, 2 hours, closed book and closed notes, basic calculator. Covers all assigned readings in Hubbard, O'Brien, Serletis and Childs, *Macroeconomics*, 4th Canadian edition, except Chapter 15. Scoring and weight: not stated in the materials used.

### Included

| Source file | What it covers | Added |
|---|---|---|
| `Master_Curriculum_Map.md` | Curriculum map of the professor's 210 practice questions (Sets 1–5, 42 each) mapped to 77 concepts and all 68 learning objectives of Chapters 1–14: core ideas, formulas, worked numbers, distractors, and a list of ambiguous or flagged items. Deep coverage of Chapters 1 (LO 1.4–1.5 only) and 4–13. Sets 1 and 5 were graded 100%; Sets 2–4 were not. | 2026-12-02 |

Not used because they weren't attached (the map cites them): `Questions_Set_1.md`–`Questions_Set_5.md`, `Concept_Inventory_Set_1–5`, `Textbook_Outline.md`, `Exam_Info.txt`. The map's exam facts (80 MC, closed book, basic calculator, no Chapter 15) come from `Exam_Info.txt` via the map.

Questions the map flags as ambiguous or non-unique (Set 2 Q30, Q34; Set 3 Q16, Q29; Set 4 Q41; Set 5 Q13) were not copied as single-answer questions; the site tests the underlying ideas with unambiguous stems.

### Pending

- **Chapter 2** (LO 2.1–2.3: PPFs and opportunity cost, comparative advantage and trade, the market system). Coming soon; new topic.
- **Chapter 3** (LO 3.1–3.4 and appendix: demand, supply, market equilibrium, shifts). Coming soon; new topic.
- **Chapter 14** (LO 14.1–14.6 and appendix: balance of payments, foreign exchange market, exchange-rate systems, saving and investment in an open economy, deficits and investment, open-economy monetary and fiscal policy, gold standard and Bretton Woods). Coming soon; new topic.
- Thin in the map, so thin on the site: LO 1.1–1.3, LO 7.3 (growth in Canada), LO 11.4 (dynamic monetary policy), the 2020 part of LO 11.6, appendices for Chapters 1, 3, 8, 9 and 12. Lecture slides or the textbook chapters would deepen these.
- The original question sets (`Questions_Set_1–5.md`) would allow a "professor's practice set" topic and an Exam C.

When Chapters 2, 3 and 14 arrive: add topics (suggested keys `markets` after `intro`, and `open` after `phillips`), and rebalance Exam A (currently 80 questions over 11 chapters).

### Counts

| Topic key | Topic | Read section | Flashcards | Quiz bank | Exam A |
|---|---|---|---:|---:|---:|
| `intro` | Economics and macroeconomics (Ch 1) | yes | 12 | 12 | 2 |
| `gdp` | Measuring GDP and national income (Ch 4) | yes | 15 | 16 | 8 |
| `unemp` | Unemployment (Ch 5.1–5.3) | yes | 14 | 14 | 4 |
| `infl` | Inflation and price indexes (Ch 5.4–5.7) | yes | 12 | 14 | 5 |
| `saving` | Growth rates, saving and the business cycle (Ch 6) | yes | 13 | 15 | 7 |
| `growth` | Long-run economic growth (Ch 7) | yes | 15 | 15 | 8 |
| `ae` | Aggregate expenditure and the multiplier (Ch 8) | yes | 14 | 15 | 8 |
| `adas` | Aggregate demand and aggregate supply (Ch 9) | yes | 14 | 15 | 8 |
| `money` | Money, banks and the Bank of Canada (Ch 10) | yes | 14 | 15 | 7 |
| `monpol` | Monetary policy (Ch 11) | yes | 15 | 15 | 8 |
| `fiscal` | Fiscal policy (Ch 12) | yes | 14 | 15 | 8 |
| `phillips` | Inflation, unemployment and expectations (Ch 13) | yes | 14 | 14 | 7 |
| **Total** | | 12 sections + cheat sheet, 10 demos | **166** | **175** | **80** |

Every calculation answer is rechecked by `python3 tools/check_calcs.py`.
