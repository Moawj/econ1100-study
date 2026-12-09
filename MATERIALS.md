# Materials

What each exam on this site was built from, what's still missing, and how much content each topic has. Update this file whenever material is added (see the `course-study-site` skill, "Adding material later").

## Final (`final/`)

Exam: Thursday, December 10, 2026. 80 multiple-choice questions, 2 hours, closed book and closed notes, basic calculator. Covers all assigned readings in Hubbard, O'Brien, Serletis and Childs, *Macroeconomics*, 4th Canadian edition, except Chapter 15. Scoring and weight: not stated in the materials used.

### Included

| Source file | What it covers | Added |
|---|---|---|
| `Master_Curriculum_Map.md` | Curriculum map of the professor's 210 practice questions (Sets 1–5, 42 each) mapped to 77 concepts and the learning objectives of Chapters 1–14: core ideas, formulas, worked numbers, distractors, and a list of ambiguous or flagged items. Deep coverage of Chapters 1 (LO 1.4–1.5) and 4–13. Sets 1 and 5 were graded 100%; Sets 2–4 were not. | 2026-12-02 |
| `Supplemental_Curriculum_Map.md` | Chapters 2, 3 and 14 only. Ch 2: LO 2.1 (PPF) summary and 3 review questions. Ch 3: LO 3.1–3.4 summaries and 13 review questions (no answers); appendix named only. Ch 14: LO 14.1–14.6 and appendix headings, plus 10 practice questions with unverified prior answers. | 2026-12-07 |

Not attached (cited by the maps): `Questions_Set_1–5.md`, `Concept_Inventory_Set_1–5`, `Chapter_2/3/14_Supplement.md`, `Textbook_Outline.md`, `Exam_Info.txt`.

Handling of flagged material:
- Master map's ambiguous items (Set 2 Q30, Q34; Set 3 Q16, Q29; Set 4 Q41; Set 5 Q13) are tested only through unambiguous rewrites.
- Ch 14 Q5's statistical discrepancy doesn't reconcile in the source, so the site tests the trade balance, current account and financial account from that table, never the discrepancy.
- Ch 14's unverified prior answers were checked against standard Hubbard/O'Brien teaching before use. Q1–Q3 and Q6–Q10 matched, as did Q5's trade balance, current account and financial account; Q4's blank 3 (options never extracted) and Q5's discrepancy aren't used.
- Ch 14 definitions (the three accounts, S = I + NFI, NX = NFI, open-economy policy) are standard textbook content implied by the supplement's questions; the master map's MC-028 (open-economy crowding out) supports the fiscal side.

### Pending

- **LO 14.3** (the three key features of the current exchange-rate system) and the **Chapter 14 appendix** (gold standard, Bretton Woods): named in the supplement but not explained. Listed as "coming soon" on the exam page and in Read §15.
- Other Chapter 2 sections (LO 2.2 comparative advantage, LO 2.3 the market system): not in the supplement.
- Thin in both maps: LO 1.1–1.3, LO 7.3, LO 11.4, the 2020 part of LO 11.6, the Chapter 3 quantitative appendix (only Qd = Qs solving is tested), appendices for Chapters 1, 8, 9 and 12.
- The original question sets would allow a "professor's practice set" topic and an Exam C.

### Graphs

- `final/data/figures.js`: 28 labelled diagrams on the Read page (PPF ×3, demand/supply ×9, labour market, business cycle, production function, consumption function, Keynesian cross, AD–AS ×6, money market ×2, Phillips curves, euro market ×2). Rendered by the `diagram` chart type in `assets/common.js`; line equations are in the file's comments.
- 43 graph-reading questions (29 in the bank, 14 in Exam A), mostly diagrams.

### Counts

Quiz bank and Exam A show total (graph questions in brackets).

| Topic key | Topic | Read section | Flashcards | Quiz bank | Exam A |
|---|---|---|---:|---:|---:|
| `intro` | Economics and macroeconomics (Ch 1) | yes | 12 | 12 (0) | 2 (0) |
| `ppf` | Trade-offs and the PPF (Ch 2) | yes | 10 | 12 (3) | 3 (1) |
| `markets` | Demand, supply and equilibrium (Ch 3) | yes | 15 | 16 (3) | 6 (2) |
| `gdp` | Measuring GDP and national income (Ch 4) | yes | 15 | 18 (0) | 6 (0) |
| `unemp` | Unemployment (Ch 5.1–5.3) | yes | 14 | 16 (1) | 4 (1) |
| `infl` | Inflation and price indexes (Ch 5.4–5.7) | yes | 12 | 14 (1) | 5 (0) |
| `saving` | Growth rates, saving and the business cycle (Ch 6) | yes | 13 | 18 (3) | 6 (0) |
| `growth` | Long-run economic growth (Ch 7) | yes | 15 | 18 (2) | 6 (1) |
| `ae` | Aggregate expenditure and the multiplier (Ch 8) | yes | 14 | 20 (4) | 6 (2) |
| `adas` | Aggregate demand and aggregate supply (Ch 9) | yes | 14 | 23 (5) | 6 (3) |
| `money` | Money, banks and the Bank of Canada (Ch 10) | yes | 14 | 15 (0) | 6 (0) |
| `monpol` | Monetary policy (Ch 11) | yes | 15 | 19 (2) | 6 (1) |
| `fiscal` | Fiscal policy (Ch 12) | yes | 14 | 19 (1) | 6 (1) |
| `phillips` | Inflation, unemployment and expectations (Ch 13) | yes | 14 | 18 (3) | 6 (1) |
| `open` | The open economy (Ch 14) | yes | 14 | 16 (1) | 6 (1) |
| **Total** | | 15 sections + cheat sheet, 28 figures, 10 demos | **205** | **254 (29)** | **80 (14)** |

Exam A rebalance on 2026-12-07: 22 questions out (20 moved to the bank with ids kept; x52 and x61 dropped as near-duplicates), 22 in (x81–x102: 15 for Chapters 2, 3 and 14, 7 graph versions of earlier topics).

Every calculation answer is rechecked by `python3 tools/check_calcs.py`.

### Formulas (audit, Dec 9)
- All formulas render with KaTeX 0.16.47 (self-hosted in `assets/katex/`): the Read page, cheat sheet, flashcards, quiz and exam explanations, and the demo readouts.
- Every formula block on the Read page lists its variables (units, % vs decimal, assumptions), says how it differs from similar formulas, and has a worked example. Each example was recalculated in code.
- Percentages are always ×100. Growth rates in formulas are decimals unless the symbol says (%).
- Not verified against course material: the Phillips-curve α (stylized), the production function (no numeric form given), and the sign of the Ch 14 Q5 statistical discrepancy (+25 under the sum-to-zero convention).
