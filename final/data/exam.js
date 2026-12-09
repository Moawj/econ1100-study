/* Practice Exam A: 80 fresh questions, none repeated from the quiz bank. Same schema as data/bank.js.
   Weighted across Chapters 1–14 (Ch 1: 2, Ch 2: 3, Ch 3: 6, Ch 4: 6, Ch 5: 9, Ch 6: 6, Ch 7: 6, Ch 8: 6,
   Ch 9: 6, Ch 10: 6, Ch 11: 6, Ch 12: 6, Ch 13: 6, Ch 14: 6). Questions taken out when Chapters 2, 3 and 14 were added
   moved to the quiz bank with their ids kept (x52 and x61 were dropped as near-duplicates of bank questions). */
(function () {
  window.EXAM_A = [
    { id: 'x1', topic: 'intro', kind: 'concept', q: 'Which question would a **macroeconomist** be most likely to study?',
      options: ['Why does output per person grow faster in some countries?', 'How does a sugar tax change the price of soft drinks?', 'Why do airlines charge more for last-minute tickets?', 'How should a hospital schedule its nurses?'], answer: 0,
      why: 'Long-run growth of output per person is an economy-wide question. The others concern single markets or organizations (LO 1.4).' },

    { id: 'x2', topic: 'intro', kind: 'concept', q: 'Which statement is **positive**?',
      options: ['A higher carbon tax would reduce emissions from cars.', 'A carbon tax is the fairest way to cut emissions.', 'The government ought to subsidize electric cars.', 'Emissions targets should be stricter than they are.'], answer: 0,
      why: 'It\'s a cause-and-effect claim data could test. "Fairest", "ought" and "should" mark value judgments (LO 1.5).' },

    { id: 'x3', topic: 'gdp', kind: 'concept', q: 'Which item is counted in Canada\'s GDP this year?',
      options: ['A realtor\'s fee for selling a 1990s house', 'The sale price of that 1990s house', 'A government EI payment to a laid-off worker', 'A bank\'s purchase of newly issued corporate bonds'], answer: 0,
      why: 'The realtor\'s service is produced now. The house was produced decades ago, EI is a transfer, and bonds are financial assets (LO 4.1, Set 1 Q11).' },

    { id: 'x4', topic: 'gdp', kind: 'calc', q: 'In a year, C = $600 billion, gross private investment = $180 billion, government purchases = $220 billion, transfer payments = $90 billion, exports = $250 billion and imports = $270 billion. GDP is ___.',
      options: ['$980 billion', '$1,070 billion', '$1,520 billion', '$1,020 billion'], answer: 0,
      why: 'Y = C + I + G + (X − M) = 600 + 180 + 220 − 20 = 980. Adding transfers gives 1,070; adding imports instead of subtracting gives 1,520 (LO 4.1).' },

    { id: 'x5', topic: 'gdp', kind: 'calc', q: 'A car dealer starts the year with $3 million of cars and ends with $1.8 million, after selling all of this year\'s deliveries. The dealer\'s inventory investment is ___.',
      options: ['−$1.2 million', '+$1.2 million', '+$1.8 million', '−$3.0 million'], answer: 0,
      why: 'Inventory investment = ending − beginning = 1.8 − 3.0 = −1.2 million: the dealer sold down its stock, so I is reduced (LO 4.1, Set 1 Q21).' },

    { id: 'x6', topic: 'gdp', kind: 'calc', q: 'A farmer sells wheat to a miller for $150. The miller sells flour to a baker for $350. The baker sells bread to consumers for $800. Total value added is ___ and the miller\'s value added is ___.',
      options: ['$800; $200', '$1,300; $350', '$800; $350', '$1,300; $200'], answer: 0,
      why: 'Total value added equals the final price, $800. Miller: 350 − 150 = $200. $1,300 adds every sale and double counts (LO 4.1, Set 1 Q5).' },

    { id: 'x7', topic: 'gdp', kind: 'calc', q: 'In 2025 an economy produced 100 kg of apples at $3 and 50 shirts at $20. In the 2020 base year, apples cost $2 and shirts $25. Real GDP in 2025 (2020 prices) is ___ and the deflator is ___.',
      options: ['$1,450; 89.7', '$1,300; 111.5', '$1,450; 111.5', '$1,300; 89.7'], answer: 0,
      why: 'Nominal \\(= 100 \\times 3 + 50 \\times 20 = 1{,}300\\). Real \\(= 100 \\times 2 + 50 \\times 25 = 1{,}450\\). \\(\\text{Deflator} = \\dfrac{1{,}300}{1{,}450} \\times 100 = 89.7\\) (LO 4.3, Set 1 Q7–Q8).' },

    { id: 'x9', topic: 'gdp', kind: 'calc', q: 'GDP is $2,000 billion, Canadians earn $60 billion from abroad, foreigners earn $90 billion in Canada, and depreciation is $250 billion. NNI is ___.',
      options: ['$1,720 billion', '$1,780 billion', '$1,970 billion', '$2,030 billion'], answer: 0,
      why: 'GNI = 2,000 + (60 − 90) = 1,970; NNI = 1,970 − 250 = 1,720. Using +30 instead of −30 gives 1,780 (LO 4.4, Set 1 Q15).' },

    { id: 'x11', topic: 'unemp', kind: 'calc', q: 'A country has 30 million working-age people, 18 million employed and 1.5 million unemployed. The government starts counting 0.5 million full-time soldiers as employed and as part of the working-age population. The unemployment rate goes from ___.',
      options: ['7.69% to 7.50%', '7.69% to 7.69%', '7.69% to 10.0%', '5.00% to 4.92%'], answer: 0,
      why: 'Before: \\(\\dfrac{1.5}{19.5} \\times 100 = 7.69\\%\\). After: \\(LF = 20\\), so \\(\\dfrac{1.5}{20} \\times 100 = 7.50\\%\\). Adding employed people to the denominator lowers \\(u\\) (LO 5.1, Set 1 Q41).' },

    { id: 'x12', topic: 'unemp', kind: 'concept', q: 'In that same change (0.5 million soldiers added as employed to both the labour force and the working-age population), the participation rate ___.',
      options: ['rises, since it was below 100% to begin with', 'falls, since the population grows', 'stays the same, since both parts grow equally', 'cannot change, since soldiers aren\'t workers'], answer: 0,
      why: 'Before: \\(\\dfrac{19.5}{30} \\times 100 = 65\\%\\). After: \\(\\dfrac{20}{30.5} \\times 100 = 65.6\\%\\). Adding the same number to the top and bottom of a fraction below 1 raises it (LO 5.1).' },

    { id: 'x13', topic: 'unemp', kind: 'concept', q: 'A ski instructor is out of work every summer. A coal miner is laid off because coal demand has permanently fallen. A carpenter loses work during a recession. Their unemployment types are ___.',
      options: ['seasonal, structural, cyclical', 'frictional, structural, cyclical', 'seasonal, cyclical, structural', 'frictional, seasonal, cyclical'], answer: 0,
      why: 'Regular seasonal patterns are seasonal; a permanent fall in an industry\'s demand is structural; a recession is cyclical (LO 5.2, Set 1 Q28–Q31).' },

    { id: 'x15', topic: 'infl', kind: 'calc', q: 'A basket is 50 movie tickets and 100 litres of milk. Base-year prices are $10 and $2; this year they are $12 and $2.50. This year, people bought 40 tickets and 120 litres. The fixed-basket CPI is ___.',
      options: ['121.4', '111.4', '82.4', '125.0'], answer: 0,
      why: 'Base basket at base prices: \\(50 \\times 10 + 100 \\times 2 = 700\\). Same basket now: \\(50 \\times 12 + 100 \\times 2.5 = 850\\). \\(\\text{CPI} = \\dfrac{850}{700} \\times 100 = 121.4\\). Putting this year\'s quantities in the numerator \\(\\left(\\dfrac{780}{700} \\times 100\\right)\\) gives 111.4; 82.4 inverts the ratio; 125 is milk\'s price change alone (LO 5.4, Set 1 Q39).' },

    { id: 'x16', topic: 'infl', kind: 'calc', q: 'The CPI was 121.7 in 2015 and 122.8 in 2016. Inflation in 2016 was about ___.',
      options: ['0.9%', '1.1%', '22.8%', '0.09%'], answer: 0,
      why: '\\(\\dfrac{122.8 - 121.7}{121.7} \\times 100 = 0.90\\%\\). 1.1 is the change in points; 22.8% compares with the base year (LO 5.4, Set 1 Q35).' },

    { id: 'x17', topic: 'infl', kind: 'calc', q: 'Tuition was $3,000 in 1990, when the CPI was 78.4. Today the CPI is 156.8 and tuition is $7,500. In 1990 dollars, today\'s tuition is ___.',
      options: ['$3,750', '$6,000', '$15,000', '$1,500'], answer: 0,
      why: 'Convert today\'s amount to 1990 dollars: \\(7{,}500 \\times \\dfrac{78.4}{156.8} = 3{,}750\\). Real tuition rose 25% (3,000 → 3,750). $6,000 is 1990 tuition in today\'s dollars (LO 5.5, Set 1 Q40).' },

    { id: 'x18', topic: 'infl', kind: 'calc', q: 'A worker\'s wage rose from $25.11 to $25.48 while the CPI rose from 126.6 to 128.1. The real wage grew by about ___.',
      options: ['0.3%', '1.5%', '1.2%', '−0.3%'], answer: 0,
      why: 'Real wages: \\(\\dfrac{25.11 \\times 100}{126.6} = 19.834\\) and \\(\\dfrac{25.48 \\times 100}{128.1} = 19.891\\); growth \\(= \\left(\\dfrac{19.891}{19.834} - 1\\right) \\times 100 \\approx 0.29\\%\\). Nominal growth was 1.5% and inflation 1.2% (LO 5.5, Set 1 Q42).' },

    { id: 'x19', topic: 'infl', kind: 'concept', q: 'A union signs a three-year contract with fixed 2% annual raises, expecting 2% inflation. Inflation turns out to be 5% each year. As a result, ___.',
      options: ['real wages fall and the employer gains', 'real wages rise and workers gain', 'nothing changes, since the contract was agreed', 'the employer loses because prices rose'], answer: 0,
      why: 'Unexpected inflation cuts the real value of fixed nominal wages: about −3% a year, redistributing toward the employer (LO 5.7, Set 1 Q33).' },

    { id: 'x20', topic: 'saving', kind: 'calc', q: 'Real GDP grows 3% a year while population grows 4% a year. Real GDP per person ___.',
      options: ['falls about 1% a year', 'grows about 7% a year', 'grows about 1% a year', 'grows about 3% a year'], answer: 0,
      why: 'Per-capita growth ≈ 3 − 4 = −1%: total output rises but each person\'s share shrinks (LO 6.1, Set 2 Q3).' },

    { id: 'x21', topic: 'saving', kind: 'calc', q: 'Real GDP per person doubles in 28 years. By the rule of 70, its growth rate is about ___.',
      options: ['2.5% a year', '3.6% a year', '0.4% a year', '25% a year'], answer: 0,
      why: '\\(g \\approx \\dfrac{70}{\\text{doubling time}} = \\dfrac{70}{28} = 2.5\\%\\) (LO 7.1, Set 2 Q20).' },

    { id: 'x22', topic: 'saving', kind: 'calc', q: 'Real GDP was $1,000 billion in 2018 and $1,061 billion in 2020. The average annual growth rate is about ___.',
      options: ['3.0%', '6.1%', '2.0%', '1.5%'], answer: 0,
      why: '\\(\\left[\\left(\\dfrac{1{,}061}{1{,}000}\\right)^{\\frac{1}{2}} - 1\\right] \\times 100 = \\left(1.061^{\\frac{1}{2}} - 1\\right) \\times 100 = 3.0\\%\\). 2018 → 2020 is 2 intervals; 6.1% is the cumulative change; 2.0% and 1.5% split it over 3 or 4 years instead of 2 (LO 6.1, Set 2 Q26).' },

    { id: 'x23', topic: 'saving', kind: 'calc', q: 'Y = $2,000 billion, C = $1,300 billion, T = $400 billion, TR = $150 billion and G = $350 billion. Private saving is ___ and public saving is ___.',
      options: ['$450 billion; −$100 billion', '$300 billion; $50 billion', '$450 billion; $50 billion', '$700 billion; −$100 billion'], answer: 0,
      why: 'Private = Y + TR − T − C = 2,000 + 150 − 400 − 1,300 = 450. Public = T − G − TR = 400 − 350 − 150 = −100. National saving = 350 = Y − C − G (LO 6.2, Set 2 Q16).' },

    { id: 'x24', topic: 'saving', kind: 'concept', q: 'The government cuts transfer payments, and nothing else changes in its budget. Holding private saving constant, in the loanable funds market ___.',
      options: ['supply shifts right, and the real rate falls', 'supply shifts left, and the real rate rises', 'demand shifts right, and the real rate rises', 'nothing shifts, since transfers aren\'t in G'], answer: 0,
      why: 'Lower transfers raise public saving (T − G − TR), so national saving rises: supply shifts right, the real rate falls and investment rises (LO 6.2, Set 2 Q21).' },

    { id: 'x25', topic: 'saving', kind: 'concept', q: 'A firm can build a factory expected to return 5% a year in real terms. It should go ahead if the real interest rate is ___.',
      options: ['4%', '6%', '7%', '9%'], answer: 0,
      why: 'A project is worth funding when its expected return is at least the real interest rate; only 4% qualifies. Lower real rates make more projects worthwhile (LO 6.2, Set 2 Q15).' },

    { id: 'x27', topic: 'growth', kind: 'graph', q: 'From the chart, raising capital per hour from $60 to $80 changes output per hour by ___.',
      chart: { type: 'line', title: 'Per-worker production function', note: 'Technology held constant', x: ['$20', '$40', '$60', '$80', '$100'], xLabel: 'real capital per hour worked', yLabel: 'real GDP per hour ($)', yMax: 500, series: [{ name: 'output per hour', style: 'accent', values: [180, 280, 350, 400, 430], labels: 'above' }] },
      options: ['+$50', '+$70', '+$400', '+$20'], answer: 0,
      why: '400 − 350 = $50. +$70 is the previous step ($40 → $60); +$20 is the change in capital, not output (LO 7.2, Set 2 Q23).' },

    { id: 'x28', topic: 'growth', kind: 'concept', q: 'Country A and country B have the same capital per hour, but A\'s output per hour is higher. On a production function graph, A is ___.',
      options: ['on a higher curve, with better technology', 'further right on the same curve', 'further left on the same curve', 'on the same curve at the same point'], answer: 0,
      why: 'Same horizontal position but higher output means a different, higher curve: better technology or human capital (LO 7.2, Set 2 Q28).' },

    { id: 'x29', topic: 'growth', kind: 'concept', q: 'An economy keeps adding capital per hour, but its technology never improves. Over time, its growth rate of output per hour will ___.',
      options: ['slow toward zero, though output keeps rising', 'stay constant as long as capital keeps growing', 'speed up as more capital is added', 'turn negative once capital is high enough'], answer: 0,
      why: 'Diminishing returns: each equal addition to capital adds less output, so the growth rate falls, but the gains stay positive (LO 7.2, Set 2 Q35).' },

    { id: 'x31', topic: 'growth', kind: 'concept', q: 'Two poor countries start with the same income per person. Country X has secure property rights and a high saving rate; Y has frequent expropriations. Catch-up theory predicts ___.',
      options: ['X is more likely to grow faster and catch up', 'Y will grow faster because it is equally poor', 'both will catch up at the same rate', 'neither can grow, because both are poor'], answer: 0,
      why: 'Catch-up is conditional: investment happens only where returns are secure and saving funds it (LO 7.4, Set 2 Q32, Q40).' },

    { id: 'x32', topic: 'growth', kind: 'concept', q: 'A Canadian furniture maker builds and controls a new factory in Vietnam. This is ___, and in Vietnam it mainly ___.',
      options: ['FDI; raises capital per hour', 'portfolio investment; raises capital per hour', 'FDI; shifts Canada\'s curve down', 'portfolio investment; transfers no capital'], answer: 0,
      why: 'A controlling stake in a new factory is foreign direct investment, adding physical capital (and often technology) in the host country (LO 7.5, Set 2 Q22, Q37).' },

    { id: 'x33', topic: 'growth', kind: 'concept', q: 'In the production function figure, an economy moves from point A to point E along the same curve after a surge in FDI. This shows ___.',
      options: ['capital deepening with technology unchanged', 'a technological improvement', 'diminishing returns being eliminated', 'a fall in output per hour'], answer: 0,
      why: 'Moving along one curve means more capital per hour with the same technology (LO 7.5, Set 2 Q42).' },

    { id: 'x35', topic: 'ae', kind: 'calc', q: 'Consumption is C = 200 + 0.8Yd. Disposable income rises from $3,000 to $3,500. Saving rises by ___.',
      options: ['$100', '$400', '$500', '$300'], answer: 0,
      why: 'MPS = 1 − 0.8 = 0.2; ΔS = 0.2 × 500 = $100. Consumption rises by $400 (LO 8.2, Set 3 Q2).' },

    { id: 'x37', topic: 'ae', kind: 'calc', q: 'Real GDP is $900 billion. Consumption is $600 billion, planned investment $150 billion, government purchases $120 billion and net exports $10 billion. Inventories will ___.',
      options: ['rise by $20 billion more than planned', 'fall by $20 billion more than planned', 'change exactly as planned', 'rise by $880 billion'], answer: 0,
      why: 'Planned AE = 600 + 150 + 120 + 10 = 880 < 900. Unsold output of $20 billion piles up, so firms will cut production (LO 8.1, Set 3 Q10).' },

    { id: 'x38', topic: 'ae', kind: 'calc', q: 'Autonomous spending is $300 billion and the MPC is 0.6. Equilibrium real GDP in the simple Keynesian model is ___.',
      options: ['$750 billion', '$500 billion', '$180 billion', '$1,200 billion'], answer: 0,
      why: '\\(Y = \\dfrac{A}{1 - MPC} = \\dfrac{300}{0.4} = 750\\). Dividing by the MPC gives 500 (LO 8.3).' },

    { id: 'x39', topic: 'ae', kind: 'calc', q: 'With MPC = 0.9, government purchases rise by $2 billion. In the simple model, equilibrium GDP rises by ___. With MPC = 0.5 it would rise by ___.',
      options: ['$20 billion; $4 billion', '$1.8 billion; $1 billion', '$20 billion; $2 billion', '$18 billion; $4 billion'], answer: 0,
      why: 'Multipliers: \\(\\dfrac{1}{1 - 0.9} = 10\\) and \\(\\dfrac{1}{1 - 0.5} = 2\\). \\(\\Delta Y = 10 \\times 2 = 20\\) and \\(2 \\times 2 = 4\\). A higher MPC means a bigger multiplier (LO 8.4, Set 3 Q19).' },

    { id: 'x40', topic: 'ae', kind: 'graph', q: 'From the chart, at real GDP of $1,000 billion, planned AE is ___ and firms will ___ output.',
      chart: { type: 'line', title: 'Keynesian cross', note: '$ billions', x: ['0', '200', '400', '600', '800', '1000'], xLabel: 'real GDP', yLabel: 'planned AE', yMax: 1200, series: [{ name: '45° line', style: 'reference', values: [0, 200, 400, 600, 800, 1000] }, { name: 'AE', style: 'accent', values: [300, 420, 540, 660, 780, 900], labels: 'above' }] },
      options: ['$900 billion; cut', '$1,000 billion; keep', '$900 billion; raise', '$1,100 billion; raise'], answer: 0,
      why: 'At Y = 1,000 the AE line is at 900, below the 45° line: unsold goods pile up and firms cut output. Equilibrium is at Y = 750, where 300 + 0.6Y = Y (LO 8.3, Set 3 Q21).' },

    { id: 'x43', topic: 'adas', kind: 'concept', q: 'Which pair contains one **movement along** AD and one **shift** of AD?',
      options: ['A rise in Canada\'s price level; a fall in foreign incomes', 'A rise in government purchases; a fall in taxes', 'A rise in the price level; a fall in the price level', 'A rise in household wealth; a fall in business confidence'], answer: 0,
      why: 'A change in P moves you along AD; lower foreign incomes cut exports and shift AD left. The other pairs are two shifts or two movements (LO 9.1, Set 3 Q42).' },

    { id: 'x45', topic: 'adas', kind: 'concept', q: 'A flood destroys a large share of a region\'s factories and equipment. The most direct effect is that ___.',
      options: ['SRAS (and LRAS) shift left', 'AD shifts right as firms rebuild', 'the economy moves down along SRAS', 'SRAS shifts right'], answer: 0,
      why: 'Less capital means less can be produced at every price level, so aggregate supply shifts left (LO 9.2, Set 3 Q39).' },

    { id: 'x48', topic: 'adas', kind: 'calc', q: 'In year 1, real GDP equals potential at $11.0 trillion. In year 2, potential GDP is $12.1 trillion and real GDP is $11.8 trillion. In year 2 the output gap is ___.',
      options: ['−$0.3 trillion: a recessionary gap', '+$0.8 trillion: an inflationary gap', '$0: GDP grew, so there is no gap', '−$1.1 trillion: a recessionary gap'], answer: 0,
      why: 'Compare year 2 output with year 2 potential: 11.8 − 12.1 = −0.3. Growth from 11.0 says nothing about the gap (LO 9.4, Set 3 Q41).' },

    { id: 'x50', topic: 'adas', kind: 'graph', q: 'From the chart, in which year was the recessionary gap largest as a percentage of potential GDP?',
      chart: { type: 'line', title: 'Actual vs potential real GDP', note: 'Hypothetical economy, $ billions', x: ['2020', '2021', '2022', '2023'], xLabel: 'year', yLabel: '$ billions', yMax: 1200, series: [{ name: 'potential', style: 'reference', values: [1000, 1020, 1040, 1060] }, { name: 'actual', style: 'accent', values: [960, 990, 1020, 1060], labels: 'below' }] },
      options: ['2020', '2021', '2022', '2023'], answer: 0,
      why: 'Gaps: 2020 \\(\\dfrac{-40}{1{,}000} \\times 100 = -4\\%\\); 2021 \\(\\dfrac{-30}{1{,}020} \\times 100 = -2.9\\%\\); 2022 \\(\\dfrac{-20}{1{,}040} \\times 100 = -1.9\\%\\); 2023 0. GDP rose each year as the gap closed (LO 9.3).' },

    { id: 'x51', topic: 'money', kind: 'concept', q: 'A loan contract states that $10,000 must be repaid in five years. Money is serving as a ___.',
      options: ['standard of deferred payment', 'medium of exchange', 'unit of account only', 'source of liquidity'], answer: 0,
      why: 'Debts payable in the future are written in money: the standard of deferred payment (LO 10.1).' },

    { id: 'x53', topic: 'money', kind: 'calc', q: 'A bank has deposits of $500,000, reserves of $60,000 and a desired reserve ratio of 8%. A customer deposits another $50,000 in cash. The bank can now lend up to ___.',
      options: ['$66,000', '$46,000', '$50,000', '$20,000'], answer: 0,
      why: 'Deposits 550,000, reserves 110,000. Desired = 0.08 × 550,000 = 44,000, so excess = 66,000. $46,000 counts only the new deposit and ignores the $20,000 already in excess (LO 10.3, Set 4 Q10).' },

    { id: 'x54', topic: 'money', kind: 'calc', q: 'The desired reserve ratio is 12.5%. The Bank of Canada adds $40 million of reserves to the banking system. In the simple model, deposits can rise by at most ___.',
      options: ['$320 million', '$35 million', '$5 million', '$45 million'], answer: 0,
      why: '\\(\\text{Multiplier} = \\dfrac{1}{0.125} = 8\\); \\(8 \\times 40 = 320\\) million dollars. It\'s an upper bound: cash holdings and extra reserves make it smaller (LO 10.3, Set 4 Q13).' },

    { id: 'x55', topic: 'money', kind: 'concept', q: 'Which event makes a bank insolvent rather than just illiquid?',
      options: ['Loan losses push its assets below its liabilities', 'Depositors withdraw cash faster than usual', 'Its reserves fall below its desired ratio', 'It must borrow overnight from another bank'], answer: 0,
      why: 'Insolvency means negative net worth. A cash shortage with positive net worth is illiquidity, which a lender of last resort can fix (LO 10.3, Set 4 Q14).' },

    { id: 'x56', topic: 'money', kind: 'concept', q: 'In the Bank of Canada Act of 1934, the Bank\'s purpose is stated broadly as promoting Canada\'s economic welfare. In practice today, its policy focus is ___.',
      options: ['keeping inflation low and stable', 'balancing the federal budget', 'setting the unemployment rate', 'fixing the exchange rate'], answer: 0,
      why: 'The Act\'s mandate is broad, but the Bank pursues it mainly through price stability (LO 10.4, Set 4 Q5).' },

    { id: 'x57', topic: 'money', kind: 'calc', q: 'Velocity is constant and real GDP grows 3% a year. To keep inflation at about 2%, the money supply should grow about ___.',
      options: ['5% a year', '1% a year', '3% a year', '6% a year'], answer: 0,
      why: '%ΔM + %ΔV ≈ inflation + %ΔY, so %ΔM ≈ 2 + 3 − 0 = 5% (LO 10.5).' },

    { id: 'x58', topic: 'monpol', kind: 'concept', q: 'Which pairing correctly distinguishes a policy **target** from a policy **tool**?',
      options: ['Overnight rate (target); open market operations (tool)', 'Inflation (tool); overnight rate (target)', 'Open market operations (target); bank notes (tool)', 'Unemployment (target); income taxes (tool)'], answer: 0,
      why: 'The Bank announces an overnight rate target and implements it with operations such as buying and selling securities (LO 11.2, Set 4 Q7, Q17).' },

    { id: 'x59', topic: 'monpol', kind: 'concept', q: 'To withdraw liquidity temporarily, the Bank of Canada would use ___.',
      options: ['a sale and repurchase agreement', 'a purchase and resale agreement', 'an outright purchase of bonds', 'a cut in the overnight rate target'], answer: 0,
      why: 'Selling securities now (and buying them back later) takes reserves out of the system for a while (LO 11.2, Set 4 Q15).' },

    { id: 'x60', topic: 'monpol', kind: 'concept', q: 'Money demand rises unexpectedly, and the Bank of Canada wants to keep the overnight rate on target. It must ___.',
      options: ['add reserves so the money supply rises', 'drain reserves so the money supply falls', 'raise the overnight rate target', 'leave the money supply unchanged'], answer: 0,
      why: 'At a fixed money supply, higher demand would push the rate up; holding the rate means supplying the extra money (LO 11.2, Set 4 Q18, Q26).' },

    { id: 'x63', topic: 'monpol', kind: 'concept', q: 'An AD–AS graph shows AD shifting right from A to B after "expansionary monetary policy". From the graph alone you can tell ___.',
      options: ['demand rose, but not which tool caused it', 'the Bank bought bonds in open market operations', 'the Bank lent directly to banks', 'the government cut taxes'], answer: 0,
      why: 'Any expansionary action shifts AD right; the figure alone doesn\'t identify the instrument (LO 11.3, Set 4 Q41).' },

    { id: 'x64', topic: 'monpol', kind: 'calc', q: 'Use \\(i = r^{*} + \\pi + \\dfrac{1}{2}(\\pi - \\pi^{*}) + \\dfrac{1}{2}(\\text{output gap \\%})\\) with \\(r^{*} = 2\\%\\), inflation \\(\\pi = 1\\%\\), target \\(\\pi^{*} = 2\\%\\) and an output gap of −4%. The rule\'s rate is ___.',
      options: ['0.5%', '4.5%', '−0.5%', '1.5%'], answer: 0,
      why: '\\(2 + 1 + \\dfrac{1}{2}(1 - 2) + \\dfrac{1}{2}(-4) = 3 - 0.5 - 2 = 0.5\\%\\). Low inflation and a negative gap both pull the rate down (LO 11.5, Set 4 Q39).' },

    { id: 'x66', topic: 'fiscal', kind: 'concept', q: 'Which is a macroeconomic goal of fiscal policy?',
      options: ['Reducing the size of a recessionary gap', 'Lowering the price of one company\'s product', 'Raising one industry\'s market share', 'Setting the Bank of Canada\'s policy rate'], answer: 0,
      why: 'Fiscal policy aims at high employment, price stability and growth; sectoral goals aren\'t macroeconomic objectives, and the policy rate is monetary policy (LO 12.1, Set 5 Q8).' },

    { id: 'x68', topic: 'fiscal', kind: 'concept', q: 'The economy is in a recession and the government cuts spending to reduce its deficit. In the short run, this most likely ___.',
      options: ['deepens the recession', 'ends the recession quickly', 'has no effect on real GDP', 'raises potential GDP immediately'], answer: 0,
      why: 'Lower G shifts AD left, so output falls further below potential (LO 12.2, Set 5 Q11).' },

    { id: 'x69', topic: 'fiscal', kind: 'calc', q: 'The MPC is 0.8. The government cuts taxes by $10 billion. In the simple model, equilibrium real GDP rises by ___.',
      options: ['$40 billion', '$50 billion', '$8 billion', '$10 billion'], answer: 0,
      why: '\\(k_{T} = \\dfrac{-0.8}{1 - 0.8} = -4\\); \\(\\Delta T = -10\\), so \\(\\Delta Y = -4 \\times (-10) = +40\\). The purchases multiplier (5) would give 50 (LO 12.4, Set 5 Q7).' },

    { id: 'x70', topic: 'fiscal', kind: 'calc', q: 'A planned $40 billion stimulus would close a recessionary gap, but crowding out cuts private investment and net exports by $10 billion. The net increase in AE is ___.',
      options: ['$30 billion, leaving part of the gap', '$40 billion, closing the gap', '$50 billion, overshooting the gap', '$10 billion, leaving most of the gap'], answer: 0,
      why: '40 − 10 = 30: the offset makes the net effect smaller than planned, so the gap isn\'t fully closed (LO 12.5, Set 5 Q13).' },

    { id: 'x71', topic: 'fiscal', kind: 'calc', q: 'The actual budget deficit is $35 billion and the cyclically adjusted deficit is $30 billion. This tells you that ___.',
      options: ['the recession adds $5 billion to the deficit', 'discretionary policy adds $5 billion to the deficit', 'the economy is above potential GDP', 'the budget would be balanced at potential'], answer: 0,
      why: 'The cyclically adjusted figure is the deficit at potential; the extra $5 billion comes from automatic stabilizers in the downturn (LO 12.6, Set 5 Q12).' },

    { id: 'x74', topic: 'phillips', kind: 'concept', q: 'A rapid increase in aggregate demand, starting from the natural rate, moves the economy ___ in the short run.',
      options: ['up and to the left along the SRPC', 'down and to the right along the SRPC', 'straight up the LRPC', 'to a new, lower LRPC'], answer: 0,
      why: 'Faster AD growth lowers unemployment and raises inflation: up and left along the existing SRPC (LO 13.1, Set 5 Q26).' },

    { id: 'x75', topic: 'phillips', kind: 'concept', q: 'At the point where the SRPC crosses the LRPC, ___.',
      options: ['actual inflation equals expected inflation', 'unemployment is zero', 'inflation is zero', 'output is above potential'], answer: 0,
      why: 'There, unemployment is at the natural rate (NAIRU), so inflation equals what was expected and has no tendency to change (LO 13.2, Set 5 Q34).' },

    { id: 'x77', topic: 'phillips', kind: 'concept', q: 'Which change would shift the **long-run** Phillips curve to the left?',
      options: ['Better job matching lowers the natural rate', 'Workers expect higher inflation', 'The Bank of Canada cuts interest rates', 'Government purchases increase'], answer: 0,
      why: 'The LRPC sits at the natural rate; only structural change moves it. Expectations shift the SRPC, and demand policy moves the economy along it (LO 13.2, Set 5 Q33).' },

    { id: 'x78', topic: 'phillips', kind: 'concept', q: 'With adaptive expectations, why does a permanent monetary expansion lower unemployment only temporarily?',
      options: ['Expected inflation catches up and the SRPC shifts up', 'The LRPC shifts left as inflation rises', 'The Bank must reverse the policy by law', 'Higher inflation always lowers potential GDP'], answer: 0,
      why: 'Once workers expect the higher inflation, real wages recover, hiring falls back and unemployment returns to u* at higher inflation (LO 13.3, Set 5 Q41).' },

    { id: 'x80', topic: 'phillips', kind: 'concept', q: 'Inflation has been stable at 2% and the Bank wants a permanent 5% rate. In the adaptive-expectations model, the path is ___.',
      options: ['u falls below u* for a while, then returns to u* at 5%', 'u stays at u* the whole time while inflation rises', 'u rises above u* permanently at 5% inflation', 'u falls below u* permanently at 5% inflation'], answer: 0,
      why: 'Easing first moves the economy up along the SRPC; as expectations rise to 5%, the SRPC shifts up and unemployment returns to u* (LO 13.4, Set 5 Q27).' },

    /* Ch 2 (3) */
    { id: 'x81', topic: 'ppf', kind: 'graph', q: 'In the figure, which point is attainable but **inefficient**?',
      chart: { type: 'diagram', title: 'Production possibilities', xLabel: 'Wheat (tonnes)', yLabel: 'Steel (tonnes)', x: [0, 12], y: [0, 12],
        lines: [{ pts: [[0, 10], [3, 9.54], [6, 8], [8, 6], [9, 4.36], [9.5, 3.12], [9.8, 1.99], [10, 0]], label: 'PPF' }],
        points: [{ x: 3, y: 9.54, label: 'J' }, { x: 7, y: 9, label: 'K' }, { x: 6, y: 4, label: 'L' }, { x: 8, y: 6, label: 'M' }] },
      options: ['L', 'K', 'J', 'M'], answer: 0,
      why: 'L is inside the PPF: the economy could have more of both goods. J and M are on the frontier (efficient); K is outside it (unattainable): at 7 tonnes of wheat, the most steel possible is about 7.1 (LO 2.1).' },
    { id: 'x82', topic: 'ppf', kind: 'calc', q: 'An economy\'s PPF passes through (boats, planes) = (0, 60), (5, 55), (10, 45), (15, 30), (20, 0). The opportunity cost of the last 5 boats (15 → 20) is ___.',
      options: ['30 planes', '15 planes', '10 planes', '5 planes'], answer: 0,
      why: 'Going from 15 to 20 boats, planes fall from 30 to 0: 30 planes for 5 boats (6 per boat). The cost was 5, then 10, then 15, then 30 planes per 5 boats: increasing marginal opportunity cost (LO 2.1).' },
    { id: 'x83', topic: 'ppf', kind: 'concept', q: 'Which change would shift a country\'s PPF **outward**?',
      options: ['An increase in the resources available to produce', 'Hiring workers who were unemployed', 'Producing more of one good and less of the other', 'Using existing machines more efficiently'], answer: 0,
      why: 'Only more resources (or better technology) expand what can be produced. Hiring idle workers or using machines better moves the economy toward the existing frontier; switching output moves along it (LO 2.1).' },

    /* Ch 3 (6) */
    { id: 'x84', topic: 'markets', kind: 'graph', q: 'Both curves shift as shown. Compared with E₁, the new equilibrium has ___.',
      chart: { type: 'diagram', title: 'Demand and supply both shift', xLabel: 'Quantity', yLabel: 'Price ($)', x: [0, 13], y: [0, 13], yTicks: [[5, '5'], [4, '4']], xTicks: [[5, '5'], [8, '8']],
        lines: [{ pts: [[1, 9], [9, 1]], label: 'D₁' }, { pts: [[3, 9], [11, 1]], label: 'D₂', dash: true },
          { pts: [[1, 1], [11, 11]], label: 'S₁', style: 't1' }, { pts: [[5, 1], [13, 9]], label: 'S₂', style: 't1', dash: true }],
        points: [{ x: 5, y: 5, label: 'E₁', guide: true, dx: -26 }, { x: 8, y: 4, label: 'E₂', guide: true, dy: 16 }] },
      options: ['a lower price and a higher quantity', 'a higher price and a higher quantity', 'a lower price and a lower quantity', 'the same price and a higher quantity'], answer: 0,
      why: 'Supply shifted right by more than demand, so the price falls from $5 to $4 while quantity rises from 5 to 8 (LO 3.4, Ch 3 review 4.2).' },
    { id: 'x85', topic: 'markets', kind: 'concept', q: 'A new technology cuts the cost of making e-bikes at the same time as more people decide they want one. We can be sure that ___.',
      options: ['equilibrium quantity rises', 'equilibrium price rises', 'equilibrium price falls', 'equilibrium quantity falls'], answer: 0,
      why: 'Supply and demand both increase, so quantity rises for sure. The price depends on which shift is larger, so it can\'t be predicted without more information (LO 3.4).' },
    { id: 'x86', topic: 'markets', kind: 'concept', q: 'The price of gasoline rises sharply. In the market for large SUVs, a complement, ___.',
      options: ['demand decreases, so price and quantity fall', 'demand increases, so price and quantity rise', 'supply decreases, so price rises and quantity falls', 'quantity demanded falls along an unchanged curve'], answer: 0,
      why: 'Gas and SUVs are used together; dearer gas shifts SUV demand left, lowering both equilibrium price and quantity (LO 3.1, LO 3.4).' },
    { id: 'x94', topic: 'markets', kind: 'graph', q: 'In the figure, if the price is held at $3, the market has ___.',
      chart: { type: 'diagram', title: 'A competitive market', xLabel: 'Quantity (thousands)', yLabel: 'Price', x: [0, 12], y: [0, 12], yTicks: [[7, '$7'], [5, '$5'], [3, '$3']], xTicks: [[3, '3'], [5, '5'], [7, '7']],
        lines: [{ pts: [[1, 9], [9, 1]], label: 'D' }, { pts: [[1, 1], [9, 9]], label: 'S', style: 't1' }, { pts: [[0, 3], [10, 3]], style: 'ref', dash: true }],
        points: [{ x: 5, y: 5, guide: true }, { x: 3, y: 3, guide: true }, { x: 7, y: 3, guide: true }] },
      options: ['a shortage of 4,000 units', 'a surplus of 4,000 units', 'a shortage of 3,000 units', 'a surplus of 2,000 units'], answer: 0,
      why: 'At $3, quantity demanded is 7,000 and quantity supplied 3,000: a shortage of 4,000, which pushes the price up toward $5 (LO 3.3, Ch 3 review 3.2).' },
    { id: 'x95', topic: 'markets', kind: 'calc', q: 'Demand is Qd = 120 − 4P and supply is Qs = 30 + 2P. At the equilibrium, price and quantity are ___.',
      options: ['P = $15, Q = 60', 'P = $10, Q = 80', 'P = $15, Q = 90', 'P = $25, Q = 20'], answer: 0,
      why: '120 − 4P = 30 + 2P gives 6P = 90, so P = 15 and Q = 120 − 60 = 60 (check: 30 + 30 = 60) (LO 3.3, Ch 3 appendix).' },
    { id: 'x96', topic: 'markets', kind: 'concept', q: 'Incomes rise, and bus rides are an inferior good. In the market for bus rides, ___.',
      options: ['demand falls, so the price and quantity fall', 'demand rises, so the price and quantity rise', 'supply falls, so the price rises', 'quantity demanded rises along the curve'], answer: 0,
      why: 'For an inferior good, higher income shifts demand left, lowering both the equilibrium price and quantity (LO 3.1, LO 3.4).' },

    /* Ch 14 (6) */
    { id: 'x97', topic: 'open', kind: 'calc', q: 'Exports of goods $856, imports of goods $1,108, exports of services $325, imports of services $256, investment income received $392 and paid $315, net transfers −$60. The current account balance is ___.',
      options: ['−$166', '−$252', '−$106', '+$141'], answer: 0,
      why: 'Trade balance 856 − 1,108 = −252; services +69; investment income +77; transfers −60. Total −252 + 69 + 77 − 60 = −166. −252 is the trade balance alone (LO 14.1, Ch 14 Q5).' },
    { id: 'x98', topic: 'open', kind: 'calc', q: 'At $1.35 Canadian per euro, a Canadian tourist exchanges $275. She receives about ___.',
      options: ['€203.70', '€371.25', '€275.00', '€135.00'], answer: 0,
      why: '\\(\\dfrac{275}{1.35} = 203.70\\) euros. Multiplying by 1.35 (€371.25) treats the rate as euros per dollar (LO 14.2, Ch 14 Q10).' },
    { id: 'x99', topic: 'open', kind: 'concept', q: 'From May 2010 to December 2015 the exchange rate went from $1.34 to $1.45 Canadian per euro. For Canadian firms exporting to Europe, this was ___.',
      options: ['good news: their goods became cheaper in euros', 'bad news: their goods became dearer in euros', 'good news: European inputs became cheaper', 'no news: exchange rates don\'t affect exports'], answer: 0,
      why: 'The euro appreciated against the dollar, so a Canadian good with a fixed dollar price costs fewer euros, and European buyers purchase more (LO 14.2, Ch 14 Q4).' },
    { id: 'x100', topic: 'open', kind: 'graph', q: 'The figure shows the market for euros. Which event moved the equilibrium from E₁ to E₂?',
      chart: { type: 'diagram', title: 'The market for euros', xLabel: 'Quantity of euros', yLabel: 'Canadian $ per euro', x: [0, 10], y: [0.9, 1.9], yTicks: [[1.4, '$1.40'], [1.24, '$1.24']],
        lines: [{ pts: [[1, 1.72], [9, 1.08]], label: 'D₁' }, { pts: [[1, 1.56], [8, 1.0]], label: 'D₂', dash: true },
          { pts: [[1, 1.08], [9, 1.72]], label: 'S₁', style: 't1' }, { pts: [[2, 1.0], [9.5, 1.6]], label: 'S₂', style: 't1', dash: true }],
        points: [{ x: 5, y: 1.4, label: 'E₁', dx: -12, dy: -12 }, { x: 5, y: 1.24, label: 'E₂', dy: 16 }] },
      options: ['Traders came to expect the euro to fall in value', 'Traders came to expect the euro to rise in value', 'Canadians bought more European goods', 'European interest rates rose'], answer: 0,
      why: 'Demand for euros fell and supply rose together, the pattern of an expected depreciation, so the euro falls now. The other events would raise demand for euros (LO 14.2, Ch 14 Q2).' },
    { id: 'x101', topic: 'open', kind: 'calc', q: 'In an economy, Y = 2,000, C = 1,300, G = 400 and I = 350. Net foreign investment is ___.',
      options: ['−50', '+50', '+300', '−350'], answer: 0,
      why: 'S = Y − C − G = 300. S = I + NFI, so NFI = 300 − 350 = −50; net exports are also −50 (LO 14.4, Ch 14 Q8).' },
    { id: 'x102', topic: 'open', kind: 'concept', q: 'The Bank of Canada cuts interest rates. Compared with a closed economy, the extra effect in Canada\'s open economy is that ___.',
      options: ['the dollar depreciates and net exports rise', 'the dollar appreciates and net exports fall', 'foreign direct investment rises sharply', 'the government budget deficit shrinks'], answer: 0,
      why: 'Lower rates make Canadian assets less attractive, the dollar falls, exports rise and imports fall, adding to AD: monetary policy is more effective in an open economy (LO 14.6, Ch 14 Q7).' },

    /* Graph versions for Chapters 5–13 (7) */
    { id: 'x87', topic: 'unemp', kind: 'graph', q: 'The minimum wage is raised from $15 to $18. From the figure, employment changes from ___.',
      chart: { type: 'diagram', title: 'Labour market', xLabel: 'Quantity of labour (workers)', yLabel: 'Wage ($/hour)', x: [0, 12], y: [0, 12], xTicks: [[3, '300'], [5, '500'], [7, '700']], yTicks: [[7, '$18'], [5, '$15']],
        lines: [{ pts: [[1, 9], [9, 1]], label: 'Labour demand' }, { pts: [[1, 1], [9, 9]], label: 'Labour supply', style: 't1' }],
        points: [{ x: 5, y: 5, guide: true }, { x: 3, y: 7, guide: true }, { x: 7, y: 7, guide: true }] },
      options: ['500 to 300 workers', '500 to 700 workers', '300 to 700 workers', '700 to 300 workers'], answer: 0,
      why: '$15 is the equilibrium wage, with 500 employed. At $18 firms hire only 300 (on labour demand), while 700 want jobs, so 400 are unemployed (LO 5.3, Set 1 Q37).' },
    { id: 'x88', topic: 'ae', kind: 'graph', q: 'Potential GDP is $1,000 billion. From the figure, by how much must autonomous spending rise to reach it?',
      chart: { type: 'diagram', title: 'Keynesian cross', note: 'AE = 300 + 0.6Y ($ billions)', xLabel: 'Real GDP ($ billions)', yLabel: 'Planned AE', x: [0, 1200], y: [0, 1200], xTicks: [[750, '750'], [1000, '1,000']],
        lines: [{ pts: [[0, 0], [1200, 1200]], label: '45°', style: 'ref', dash: true }, { pts: [[0, 300], [1200, 1020]], label: 'AE' }, { pts: [[1000, 0], [1000, 1150]], label: 'potential', style: 't2', dash: true, dx: -30, dy: -6 }],
        points: [{ x: 750, y: 750, guide: true }] },
      options: ['$100 billion', '$250 billion', '$625 billion', '$150 billion'], answer: 0,
      why: 'Equilibrium is \\(\\dfrac{300}{1 - 0.6} = 750\\), a gap of 250. \\(\\text{Multiplier} = \\dfrac{1}{1 - 0.6} = 2.5\\), so autonomous spending must rise \\(\\dfrac{250}{2.5} = 100\\) billion dollars. $250 billion forgets the multiplier (LO 8.3–8.4, Set 3 Q19).' },
    { id: 'x89', topic: 'adas', kind: 'graph', q: 'After AD falls to AD₂, the economy is at B. With no policy, in the long run real GDP and the price level will be ___.',
      chart: { type: 'diagram', title: 'A fall in aggregate demand', xLabel: 'Real GDP ($ trillions)', yLabel: 'Price level', x: [2, 10], y: [2, 10], xTicks: [[5, '1.9'], [6, '2.0']], yTicks: [[6, '110'], [5, '105'], [4, '100']],
        lines: [{ pts: [[6, 2], [6, 10]], label: 'LRAS', style: 'ink' }, { pts: [[3, 9], [9, 3]], label: 'AD₁' }, { pts: [[2, 8], [8, 2]], label: 'AD₂', dash: true },
          { pts: [[2.5, 2.5], [9.5, 9.5]], label: 'SRAS₁', style: 't1' }],
        points: [{ x: 6, y: 6, label: 'A' }, { x: 5, y: 5, label: 'B', dx: -20 }] },
      options: ['$2.0 trillion and 100', '$1.9 trillion and 105', '$2.0 trillion and 110', '$1.9 trillion and 100'], answer: 0,
      why: 'Below potential, wages and costs fall and SRAS shifts right until it meets AD₂ on LRAS: real GDP back at $2.0 trillion, price level 100. AD₂ meets LRAS at a price level of 100 (LO 9.3, Set 3 Q31).' },
    { id: 'x90', topic: 'adas', kind: 'graph', q: 'Starting at A, which sequence does the figure show?',
      chart: { type: 'diagram', title: 'Short run and long run', xLabel: 'Real GDP', yLabel: 'Price level', x: [2, 10], y: [2, 10], xTicks: [[6, 'Y*']],
        lines: [{ pts: [[6, 2], [6, 10]], label: 'LRAS', style: 'ink' }, { pts: [[3, 9], [9, 3]], label: 'AD₁' }, { pts: [[4, 10], [10, 4]], label: 'AD₂', dash: true },
          { pts: [[2.5, 2.5], [9.5, 9.5]], label: 'SRAS₁', style: 't1' }, { pts: [[2, 4], [8, 10]], label: 'SRAS₂', style: 't1', dash: true, at: 'start', dy: 18 }],
        points: [{ x: 6, y: 6, label: 'A', dx: -20 }, { x: 7, y: 7, label: 'B' }, { x: 6, y: 8, label: 'C', dx: -20 }] },
      options: ['AD rises (A→B), then wages rise and SRAS shifts left (B→C)', 'SRAS shifts left (A→B), then AD rises (B→C)', 'AD rises (A→B), then LRAS shifts left (B→C)', 'AD falls (A→B), then SRAS shifts right (B→C)'], answer: 0,
      why: 'A to B is along SRAS₁ after AD shifts right; above potential, wages rise and SRAS shifts left to C, back at Y* with a higher price level (LO 9.3, Set 3 Q30).' },
    { id: 'x91', topic: 'fiscal', kind: 'graph', q: 'Year 1 equilibrium is A. Without policy, year 2 equilibrium would be B. The appropriate fiscal policy for year 2 is to ___.',
      chart: { type: 'diagram', title: 'Dynamic AD–AS', xLabel: 'Real GDP', yLabel: 'Price level', x: [2, 10], y: [3, 11],
        lines: [{ pts: [[5, 3], [5, 11]], label: 'LRAS₁', style: 'ink', dx: -24, dy: -6 }, { pts: [[7, 3], [7, 11]], label: 'LRAS₂', style: 'ink', dx: -4, dy: -6 },
          { pts: [[3, 9], [8, 4]], label: 'AD₁' }, { pts: [[4.5, 9.5], [10, 4]], label: 'AD₂', dash: true },
          { pts: [[3, 5], [8, 10]], label: 'SRAS₁', style: 't1' }, { pts: [[3, 4], [9, 10]], label: 'SRAS₂', style: 't1', dash: true, dy: 14 }],
        points: [{ x: 5, y: 7, label: 'A', dx: -20 }, { x: 6.5, y: 7.5, label: 'B', dy: -10 }] },
      options: ['increase government purchases', 'increase taxes', 'cut government purchases', 'do nothing, since real GDP is growing'], answer: 0,
      why: 'B is left of LRAS₂, a recessionary gap even though GDP grew. Expansionary policy shifts AD further right toward LRAS₂ (LO 12.3, Set 5 Q21).' },
    { id: 'x92', topic: 'monpol', kind: 'graph', q: 'In the figure, the interest rate rises from 3% to 5% because the Bank of Canada ___.',
      chart: { type: 'diagram', title: 'The money market', xLabel: 'Quantity of money', yLabel: 'Interest rate (%)', x: [0, 10], y: [0, 10], yTicks: [[5, '5%'], [3, '3%']],
        lines: [{ pts: [[1, 9], [9, 1]], label: 'MD' }, { pts: [[7, 0.5], [7, 9.5]], label: 'MS₁', style: 't1' }, { pts: [[5, 0.5], [5, 9.5]], label: 'MS₂', style: 't1', dash: true }],
        points: [{ x: 7, y: 3, label: 'A' }, { x: 5, y: 5, label: 'B', dx: -20 }] },
      options: ['sold government bonds, draining reserves', 'bought government bonds, adding reserves', 'used a purchase and resale agreement', 'cut its target for the overnight rate'], answer: 0,
      why: 'The money supply shifted left: an open market sale takes reserves out and pushes rates up. Buying bonds and purchase-and-resale agreements add liquidity (LO 11.2, Set 4 Q15).' },
    { id: 'x93', topic: 'phillips', kind: 'graph', q: 'In the figure, which point has unemployment at its natural rate but inflation above the rate originally expected?',
      chart: { type: 'diagram', title: 'Phillips curves', note: 'SRPC₁: expected inflation 2%. SRPC₂: expected inflation 4%', xLabel: 'Unemployment rate (%)', yLabel: 'Inflation rate (%)', x: [0, 10], y: [0, 9], xTicks: [[3, '3'], [5, '5'], [6, '6']], yTicks: [[1, '1'], [2, '2'], [4, '4']],
        lines: [{ pts: [[5, 0], [5, 9]], label: 'LRPC', style: 'ink' }, { pts: [[1, 6], [6.5, 0.5]], label: 'SRPC₁' }, { pts: [[1, 8], [8.5, 0.5]], label: 'SRPC₂', style: 't1', dash: true }],
        points: [{ x: 5, y: 2, label: 'A', dy: 16 }, { x: 3, y: 4, label: 'B', dx: -20 }, { x: 5, y: 4, label: 'C' }, { x: 6, y: 1, label: 'D', dy: 16 }] },
      options: ['C', 'A', 'B', 'D'], answer: 0,
      why: 'C is on the LRPC (u = 5%, the natural rate) with inflation 4%, above the 2% first expected. A is at the natural rate with 2%; B and D are off the LRPC (LO 13.2–13.3, Set 5 Q34).' }
  ];
})();
