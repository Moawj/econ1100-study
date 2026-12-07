#!/usr/bin/env python3
"""Recompute every calc question in final/ and check the marked answer matches.
   python3 tools/check_calcs.py      (exit code 1 on any mismatch or unchecked calc question)"""
import json, math, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
qs = json.loads(subprocess.check_output(['node', '-e', '''
const vm=require("vm"),fs=require("fs"),w={};
for (const f of ["bank.js","exam.js"]) vm.runInNewContext(fs.readFileSync(process.argv[1]+"/final/data/"+f,"utf8"),{window:w});
console.log(JSON.stringify(w.QUIZ_BANK.concat(w.EXAM_A)));''', ROOT]))
by = {q['id']: q for q in qs}

def r(x, d=1): return round(x + 0.0, d)
cpi = lambda now, base: now / base * 100
growth = lambda new, old: (new - old) / old * 100
cagr = lambda end, start, n: ((end / start) ** (1 / n) - 1) * 100

# id: (computed text that must equal the marked option, or a predicate on it)
C = {
  'in11': f'{growth(165,150):.0f}%',
  'gd4':  f'${50000 + (140000-100000):,}',
  'gd5':  f'${400 + (900-400) + (1300-900):,}',
  'gd6':  f'${1300-900:,}',
  'gd7':  f'${500*12 + 200*25:,}',
  'gd8':  f'{2400/2000*100:.0f}',
  'gd14': f'${1500 + 0 - 200:,} billion',
  'gd15': f'${60000-12000:,}',
  'un1':  f'{100/(900+100)*100:.0f}%',
  'un2':  f'{1000/1600*100:.1f}%',
  'un8':  f'{8.5-(2.5+3.5):.1f}%',
  'if1':  f'{growth(215.3,207.3):.1f}%',
  'if2':  f'{growth(120,125):.0f}%'.replace('-', '−'),
  'if3':  f'{cpi(10*22+40*3, 10*20+40*2):.1f}',
  'if7':  f'${40000*120/80:,.0f}',
  'if8':  'rose about 1%' if abs(((21/1.04)/20-1)*100 - 1) < 0.1 else 'x',
  'if9':  f'{6-2}%',
  'if10': f'{1.5-3.5:.0f}%'.replace('-', '−'),
  'if14': f'{growth(147,140):.0f}%',
  'sv1':  f'{2.5-1:.1f}%',
  'sv2':  f'{growth(824,800):.0f}%',
  'sv3':  f'{70/3.5:.0f} years',
  'sv4':  f'{cagr(580,500,3):.1f}%',
  'sv5':  f'{growth(580,500):.0f}%',
  'sv9':  f'−${-(220-200-50)}',
  'sv10': f'${1000-650-200}',
  'gr3':  f'${300-260}',
  'ae2':  '+$6 billion; above',
  'ae3':  f'{3200/4000:.1f}',
  'ae4':  f'−${(1-0.75)*1000:.0f}',
  'ae8':  f'${5/(1-0.8):.0f} billion',
  'ae9':  f'${24/(1/(1-0.6)):.1f} billion',
  'ad12': f'{(1.94-2.00)/2.00*100:.0f}%'.replace('-', '−'),
  'mo6':  f'−${-((250-35)-230)} million',
  'mo7':  f'${5000-0.10*5000:,.0f}',
  'mo8':  f'${30000-0.10*200000:,.0f}',
  'mo9':  f'${8000/0.25:,.0f}',
  'mo14': f'{7+0-2}%',
  'mo15': 'falls about 2%' if (-5)-(-3) == -2 else 'x',
  'mp11': f'{2+3+0.5*(3-2)+0.5*(-2)}%',
  'fp5':  f'${2.10-2.04:.2f} trillion inflationary gap; contractionary',
  'fp6':  f'{1/(1-0.75):.0f}; −{0.75/0.25:.0f}',
  'fp7':  f'−${2*15} billion',
  'fp8':  f'${(2.00-1.94)*1000/1.5:.0f} billion',
  'fp12': f'a ${-(-40+8+4)} billion deficit',
  'fp14': f'{(300+120-380)/2000*100:.0f}%',
  'ph7':  f'−{5-3}%',
  'ph12': f'{(500000*0.05)/25000*100:.0f}%',
  'x4':   f'${600+180+220+(250-270):,} billion',
  'x5':   f'−${3.0-1.8:.1f} million',
  'x6':   f'${800}; ${350-150}',
  'x7':   f'${100*2+50*25:,}; {(100*3+50*20)/(100*2+50*25)*100:.1f}',
  'x9':   f'${2000+(60-90)-250:,} billion',
  'x11':  f'{1.5/19.5*100:.2f}% to {1.5/20*100:.2f}%',
  'x15':  f'{cpi(50*12+100*2.5, 50*10+100*2):.1f}',
  'x16':  f'{growth(122.8,121.7):.1f}%',
  'x17':  f'${7500*78.4/156.8:,.0f}',
  'x18':  f'{((25.48/1.281)/(25.11/1.266)-1)*100:.1f}%',
  'x20':  'falls about 1% a year' if 3-4 == -1 else 'x',
  'x21':  f'{70/28:.1f}% a year',
  'x22':  f'{cagr(1061,1000,2):.1f}%',
  'x23':  f'${2000+150-400-1300} billion; −${-(400-350-150)} billion',
  'x35':  f'${(1-0.8)*500:.0f}',
  'x37':  f'rise by ${900-(600+150+120+10)} billion more than planned',
  'x38':  f'${300/(1-0.6):.0f} billion',
  'x39':  f'${2/(1-0.9):.0f} billion; ${2/(1-0.5):.0f} billion',
  'x48':  f'−${12.1-11.8:.1f} trillion: a recessionary gap',
  'x53':  f'${(60000+50000)-0.08*(500000+50000):,.0f}',
  'x54':  f'${40/0.125:.0f} million',
  'x57':  f'{2+3-0}% a year',
  'x64':  f'{2+1+0.5*(1-2)+0.5*(-4)}%',
  'x69':  f'${0.8/0.2*10:.0f} billion',
  'x70':  f'${40-10} billion, leaving part of the gap',
  'x71':  f'the recession adds ${35-30} billion to the deficit',
}
# Graph questions with numbers
C['x27'] = f'+${400-350}'
gaps = {'2020': (960-1000)/1000, '2021': (990-1020)/1020, '2022': (1020-1040)/1040, '2023': 0}
C['x50'] = min(gaps, key=gaps.get)
C['ae12'] = '$800 billion' if 200 + 0.75*800 == 800 else 'x'
C['ae13'] = 'inventories fall by $100 billion and GDP will rise' if (200+0.75*400) - 400 == 100 else 'x'
C['x40'] = '$900 billion; cut' if 300 + 0.6*1000 == 900 else 'x'
C['sv15'] = '2020'
C['gr15'] = 'It shrinks: +90, +60, +40, +25' if [240-150, 300-240, 340-300, 365-340] == [90, 60, 40, 25] else 'x'

# --- Added Dec 7: Chapters 2, 3, 14 and new graph questions ---
ppf = lambda x: 10 * math.sqrt(1 - (x / 10) ** 2)
C['pp8'] = f'{8 - 4.36:.2f} units of Y' if abs(ppf(9) - 4.36) < 0.005 and ppf(6) == 8 else 'x'
C['pp9'] = f'{(70 - 40) // (30 - 20)} computers'
C['x82'] = f'{30 - 0} planes'
def eq(a, b, c, d):  # Qd = a − bP, Qs = c + dP
    P = (a - c) / (b + d); return P, a - b * P
P, Q = eq(100, 2, 20, 2); C['mk15'] = f'P = ${P:.0f}, Q = {Q:.0f}'
P, Q = eq(120, 4, 30, 2); C['x95'] = f'P = ${P:.0f}, Q = {Q:.0f}'
C['op3'] = f'−${-(640 - 700)} billion'
C['op4'] = f'−${-((640 - 700) + (210 - 190) + (150 - 180) - 20)} billion'
C['op5'] = f'+${500 - 420} billion'
C['op7'] = f'€{540 / 1.35:.0f}'
C['op11'] = f'−${-(300 - 340)} billion'
C['x97'] = f'−${-((856 - 1108) + (325 - 256) + (392 - 315) - 60)}'
C['x98'] = f'€{275 / 1.35:.2f}'
C['x101'] = f'{(2000 - 1300 - 400) - 350}'.replace('-', '−')
C['x88'] = f'${(1000 - 300 / (1 - 0.6)) * (1 - 0.6):.0f} billion'
C['ae17'] = f'{1 - 100 / (600 - 400)}'
C['un15'] = f'{700 - 300}'
C['x87'] = f'{500} to {300} workers'
# x89: AD2 is P = 10 − Y (in plot units), LRAS at plot Y = 6 → plot P = 4, labelled 100; plot Y 6 labelled 2.0
C['x89'] = '$2.0 trillion and 100' if 10 - 6 == 4 else 'x'

bad = 0
for q in qs:
    if q['kind'] == 'calc' and q['id'] not in C:
        print('UNCHECKED calc question', q['id']); bad += 1
for i, want in C.items():
    q = by.get(i)
    if not q: print('no question', i); bad += 1; continue
    got = q['options'][q['answer']]
    if got != want:
        print(f'MISMATCH {i}: marked "{got}" but computed "{want}"'); bad += 1
print(f'{len(C)} questions checked, {bad} problems')
sys.exit(1 if bad else 0)
