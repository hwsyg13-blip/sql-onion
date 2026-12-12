#!/usr/bin/env python3
"""ADsP 저작 문항 검증기.

1) 구조: 50문항, 과목별 10/10/30, 보기 4개(중복 없음), 해설의 "정답은 N번" 과 correctIndex 일치,
   오답 보기 번호가 해설에 모두 언급되는지.
2) 계산: 회차별 CHECKS 의 숫자 주장을 numpy/scipy 로 독립 재계산.
3) R: --with-r 이면 scripts/adsp/r/round-NN.R 을 실행해, 문항에 실린 R 출력 숫자가 실제 출력에 있는지 대조.
"""
import json, math, re, subprocess, sys, glob, os
import numpy as np
from scipy import stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CIRC = '①②③④'

def q7(x, p):  # R quantile type 7
    return float(np.quantile(np.array(x, float), p))

def checks47():
    out = []
    v = [6,9,10,11,12,12,13,14,15,16,17,18,29,35]
    q1, q3 = q7(v,.25), q7(v,.75); iqr = q3-q1
    lo, hi = q1-1.5*iqr, q3+1.5*iqr
    out += [('23 fences', (q1, q3, lo, hi) == (11.25, 16.75, 3.0, 25.0) and [x for x in v if x < lo or x > hi] == [29, 35])]
    out += [('26 skew order', 3800 < 4300 < 5420)]
    b = dict(lo=40, q1=60, med=75, q3=80, hi=88, out=[22]); i = b['q3']-b['q1']
    out += [('29 box', i == 20 and b['q1']-1.5*i == 30 and 22 < 30 <= b['lo'] and b['hi'] <= b['q3']+1.5*i)]
    cum = [0.3294,0.6087,0.7817,0.9320]; out += [('30 cum80', next(k+1 for k,c in enumerate(cum) if c >= .8) == 4 and 1.0188 >= 1 > 0.9498)]
    h = np.array([2,3,3,4,5,5,6,7,7,8,9,10],float); y = np.array([52,55,61,58,66,63,70,69,75,74,80,83],float)
    b1, b0 = np.polyfit(h, y, 1); sse = float(((y-(b0+b1*h))**2).sum()); mse = sse/10
    out += [('31 mse', round(sse,2) == 57.79 and round(mse,2) == 5.78 and round(math.sqrt(mse),2) == 2.40 and round(sse/12,2) == 4.82 and round(sse/11,2) == 5.25)]
    gn = [78,82,75,88,80,79,85,77,83,81,86,76]; pg = [74,79,70,77,72,81,75,73,78,71,76,80]
    t = stats.ttest_ind(gn, pg, equal_var=False)
    out += [('34 welch', round(t.statistic,4) == 3.3799 and round(t.pvalue,6) == .002743 and round(np.mean(gn)-np.mean(pg),2) == 5.33)]
    out += [('35 r', round(math.sqrt(.6989),3) == .836 and round(101.3074+3.9616*20,1) == 180.5 and 28+2 == 30)]
    x = np.arange(1,13); yy = np.array([456,691,841,906,954,967,987,995,994,1000,997,1000])
    out += [('37 cor', round(np.corrcoef(x,yy)[0,1],4) == .7879 and round(stats.spearmanr(x,yy)[0],4) == .9807)]
    e = [math.exp(2), math.exp(1), math.exp(.1)]
    out += [('41 softmax', round(e[0]/sum(e),3) == .659 and round(1/(1+math.exp(-2)),3) == .881 and round(2/3.1,3) == .645)]
    TP, FN, FP, TN = 180, 60, 40, 220
    out += [('44 sens/spec', TP/(TP+FN) == .75 and round(TN/(TN+FP),3) == .846 and round(TP/(TP+FP),3) == .818 and round(TN/(TN+FN),3) == .786)]
    ev = [3.310,2.393,1.712,0.997,0.360,0.300,0.277,0.244,0.220,0.186]
    out += [('46 kaiser', sum(x >= 1 for x in ev) == 3 and round(sum(ev[:3])/10*100,1) == 74.2 and round(sum(ev[:4])/10*100,1) == 84.1 and abs(sum(ev)-10) < .01)]
    ward = lambda a, b: len(a)*len(b)/(len(a)+len(b))*(np.mean(a)-np.mean(b))**2
    A_, B_, C_ = [0,2], [4.5], [6,8,10,12]
    w = {'AB': ward(A_,B_), 'BC': ward(B_,C_), 'AC': ward(A_,C_)}
    out += [('49 ward', min(w, key=w.get) == 'AB' and round(w['AB'],2) == 8.17 and round(w['BC'],1) == 16.2 and 6-4.5 < 4.5-2)]
    N, cof, milk, both = 100, 45, 55, 20
    out += [('50 assoc', both/N == .2 and round(both/milk,3) == .364 and round(both/milk/(cof/N),2) == .81 and round(both/cof,2) == .44)]
    return out

def checks48():
    out = []
    x = [12,15,17,18,18,20,21,22,23,25,26,28,45]
    q1, q3 = q7(x,.25), q7(x,.75)
    out += [('21 IQR', q3-q1 == 7), ('21 fence', q3+1.5*(q3-q1) == 35.5), ('21 whisker', max(v for v in x if v <= 35.5) == 28)]
    v = np.array([31,33,34,35,35,36,37,38,39,58], float)
    m, s = v.mean(), v.std(ddof=1); se = s/math.sqrt(len(v))
    q1, q3 = q7(v,.25), q7(v,.75)
    out += [('22 3sd not outlier', m+3*s > 58), ('22 iqr outlier', q3+1.5*(q3-q1) == 43.0 and 58 > 43),
            ('22 se band', [x for x in v if abs(x-m) > 2*se] == [31, 58])]
    w = [497.1,498.4,496.2,499.0,497.8,495.9,498.7,497.3,499.5,496.8,498.1,497.6,496.4,498.9,497.0,498.2]
    t = stats.ttest_1samp(w, 500); out += [('23 t', round(t.statistic,4) == -8.6404)]
    tb = np.array([[42,35,23],[25,30,45]]); c = stats.chi2_contingency(tb, correction=False)
    out += [('27 chi2', round(c[0],3) == 11.816 and c[2] == 2 and (c[3] >= 5).all())]
    rng = np.random.default_rng(1); a = rng.normal(size=200); b = 0.6*a + rng.normal(size=200)
    r = np.corrcoef(a,b)[0,1]
    out += [('28 invariance', abs(np.corrcoef(-a,-2*b)[0,1]-r) < 1e-12 and abs(np.corrcoef(-a,b)[0,1]+r) < 1e-12)]
    out += [('30 width', abs(1/math.sqrt(4)-0.5) < 1e-12), ('30 z', round(stats.norm.ppf(.995),3) == 2.576)]
    A = [62,70,58,75,66,61,73,68,59,64]; B = [69,64,78,66,74,80,60,75,70,62]
    t = stats.ttest_ind(B, A, equal_var=True)
    out += [('31 indep t', round(t.statistic,4) == 1.4767 and round(t.pvalue,3) == .157 and round(np.mean(B) - np.mean(A), 4) == 4.2)]
    out += [('37 n/R2', 38 + 2 == 40 and round(.7072*100,1) == 70.7)]
    sd = [1.3831,1.2885,0.9868]; out += [('32 eigen>=1', sum(s*s >= 1 for s in sd) == 2)]
    out += [('34 odds', round(math.exp(.7),2) == 2.01 and abs(.8/.2-4) < 1e-12)]
    xs = np.linspace(-3,3,61); out += [('35 r(x,x^2)', abs(np.corrcoef(xs, xs**2)[0,1]) < 1e-9)]
    g = lambda p: 1-sum(pi*pi for pi in p)
    out += [('41 gini', abs(g([.9,.1])-.18) < 1e-12 and abs(g([.5,.5])-.5) < 1e-12)]
    z = .5*2 + 1.5*(-1) + .2; out += [('42 relu', abs(z+.3) < 1e-12 and max(0,z) == 0 and round(1/(1+math.exp(-z)),2) == .43)]
    out += [('43 dist', math.hypot(3,4) == 5 and 3+4 == 7 and max(3,4) == 4)]
    P, R_ = 40/50, 40/60; out += [('44 f1', round(2*P*R_/(P+R_),2) == .73 and (40+130)/200 == .85)]
    T = [{'빵','우유'},{'빵','버터'},{'우유','계란'},{'빵','우유','계란'},{'빵','우유','버터'},{'계란'},{'빵'},{'우유','버터'}]
    both = sum({'빵','우유'} <= t for t in T); bread = sum('빵' in t for t in T); milk = sum('우유' in t for t in T)
    out += [('45 support', both/8 == .375 and both/bread == .6 and milk/8 == .625)]
    out += [('46 missing', round(1-.9*.8*.95,3) == .316)]
    tx = {'A':60,'B':50,'C':90,'AB':150,'AC':90,'BC':60,'ABC':100}; N = sum(tx.values())
    nA = sum(v for k,v in tx.items() if 'A' in k); nB = sum(v for k,v in tx.items() if 'B' in k); nAB = sum(v for k,v in tx.items() if 'A' in k and 'B' in k)
    out += [('49 conf', N == 600 and nAB/nA == .625 and round(nAB/nB,3) == .694 and nB/N == .6)]
    out += [('50 lift', abs((80/200)/(250/1000)-1.6) < 1e-12)]
    return out

def checks49():
    out = []
    x = np.array([0,1,2,3]); p = np.array([.1,.3,.4,.2])
    E = (x*p).sum(); V = (x*x*p).sum() - E*E
    out += [('27 E', round(E,6) == 1.7), ('27 Var(2X+1)', round(4*V,6) == 3.24 and round(2*V+1,2) == 2.62), ('27 P', round(p[2:].sum(),6) == .6), ('27 E(2X+1)', round(2*E+1,6) == 4.4)]
    rng = np.random.default_rng(2); c = rng.gamma(2, 3, 500); f = 1.8*c + 32
    out += [('28 skew', abs(stats.skew(c)-stats.skew(f)) < 1e-9 and abs(np.std(f)-1.8*np.std(c)) < 1e-9)]
    r = 6/(2*5); out += [('29 r', r == .6)]
    hours = [2,3,3,4,5,5,6,7,7,8,9,10]; score = [55,58,62,60,66,64,70,71,75,74,80,83]
    lr = stats.linregress(hours, score); t = lr.slope/lr.stderr
    out += [('30 t', round(t,2) == 15.96 and round(lr.slope,4) == 3.4235)]
    gain = np.array([-1.2,-0.8,-0.5,-0.3,-0.1,0.0,0.4,0.6,0.8,0.9,1.0,1.1,1.3,1.6,1.9,2.2,2.6,3.1,3.8,4.6])
    out += [('32 summary', round(q7(gain,.25),3) == -0.025 and round(np.median(gain),2) == .95 and round(gain.mean(),2) == 1.15)]
    sales = [41,44,39,47,52,45,43,40,48,55,44,42,46,45,12]
    a, b = q7(sales,.25), q7(sales,.75); lo, hi = a-1.5*(b-a), b+1.5*(b-a)
    out += [('34 sales', (a, b, lo, hi) == (41.5, 46.5, 34.0, 54.0) and [v for v in sales if v < lo or v > hi] == [55, 12])]
    visits = [120,135,128,142,150,138,131,126,145,160,133,129,140,137,310]
    a, b = q7(visits,.25), q7(visits,.75); out += [('34 visits', b+1.5*(b-a) == 163.75)]
    ad = [3.1,2.8,3.5,3.0,2.9,3.3,3.2,2.7,3.4,3.6,3.0,3.1,2.9,3.2,3.3]
    a, b = q7(ad,.25), q7(ad,.75); out += [('34 adcost', a-1.5*(b-a) < min(ad) and b+1.5*(b-a) > max(ad))]
    i = 20; out += [('38 fences', (40-3*i, 60+3*i) == (-20, 120) and (40-1.5*i, 60+1.5*i) == (10, 90))]
    from fractions import Fraction as F
    tp, fn, fp, tn = 6, 10, 4, 80; out += [('44 f1', F(2*tp, 2*tp+fp+fn) == F(6,13) and F(tp,tp+fp) == F(3,5) and F(tp,tp+fn) == F(3,8) and F(tp+tn,100) == F(43,50))]
    pY = .75; gini = 1-(pY**2+(1-pY)**2); ent = -(pY*math.log2(pY)+(1-pY)*math.log2(1-pY))
    out += [('46 gini/entropy', round(gini,3) == .375 and round(ent,3) == .811)]
    out += [('48 dist', math.hypot(6,8) == 10 and 6+8 == 14 and max(6,8) == 8)]
    T = [{'라면','김치','계란'},{'라면','김치'},{'라면','우유'},{'김치','계란'},{'우유','빵'},{'빵','계란'},{'라면','김치','우유'},{'우유'}]
    nA = sum('라면' in t for t in T); nB = sum('김치' in t for t in T); nAB = sum({'라면','김치'} <= t for t in T)
    out += [('49 rule', nAB/8 == .375 and nAB/nA == .75 and (nAB/nA)/(nB/8) == 1.5)]
    T = [set(s) for s in ['ABC','BC','AB','BCD','AC','BCD','AD','BD','C','BC']]
    nB = sum('B' in t for t in T); nC = sum('C' in t for t in T); nBC = sum({'B','C'} <= t for t in T)
    out += [('50 support/conf', (nB, nC, nBC) == (7, 7, 5) and nBC/10 == .5 and round(nBC/nB,2) == .71 and round((nBC/nB)/(nC/10),2) == 1.02)]
    def sse(v): m = sum(v)/len(v); return sum((x-m)**2 for x in v)
    inc = {k: sse(a+b)-sse(a)-sse(b) for k,(a,b) in {'13+6':([1,3],[6]),'6+1214':([6],[12,14]),'13+1214':([1,3],[12,14])}.items()}
    out += [('47 ward', min(inc, key=inc.get) == '13+6' and round(inc['13+6'],2) == 10.67 and round(inc['6+1214'],2) == 32.67 and inc['13+1214'] == 121)]
    return out

def checks50():
    out = []
    out += [('21 esd', [v for v in [37,45,61,63] if abs(v-50) > 12] == [37, 63])]
    out += [('22 binom', abs(stats.binomtest(6, 6, .5).pvalue - 1/32) < 1e-12 and abs(stats.binomtest(5, 5, .5).pvalue - 1/16) < 1e-12)]
    out += [('24 indep', round(.4*.5,6) == .2 and round(.4+.5-.2,6) == .7 and round(.2/.4,6) == .5)]
    ssr, sst, dft = 160, 200, 17; sse = sst-ssr; dfe = dft-1; mse = sse/dfe
    out += [('25 anova', mse == 2.5 and ssr/mse == 64 and ssr/sst == .8 and dft+1 == 18)]
    sd = [1.5560,1.2859,1.0288,0.9890,0.9275,0.65699,0.59188,0.49659]
    cum = np.cumsum(np.square(sd))/8
    out += [('26 pca', round(sd[0]**2,2) == 2.42 and int(np.argmax(cum > .8))+1 == 5 and sum(s >= 1 for s in sd) == 3)]
    lg = lambda e: 1/(1+math.exp(-e))
    ps = lg(-9.2455+0.0925*90-0.7622); pn = lg(-9.2455+0.0925*90)
    out += [('27 logit', round(ps,2) == .16 and round(pn,2) == .28 and pn > ps and round(math.exp(.0925),3) == 1.097 and round(math.exp(-.7622),3) == .467)]
    out += [('29 error', (15+25)/200 == .2 and (45+115)/200 == .8 and round(25/70,2) == .36)]
    out += [('30 boot', round((4/5)**5,3) == .328)]
    out += [('32 rule', 100/1000 == .1 and 100/400 == .25 and 100/200 == .5 and round(.1/(.4*.2),6) == 1.25)]
    out += [('33 odds', round(math.exp(.45),2) == 1.57 and round(3.2/.45,2) == 7.11)]
    out += [('36 pca2', round((1+.086)/2,3) == .543)]
    T = [{'커피','쿠키'},{'커피','쿠키','우유'},{'커피','쿠키'},{'커피','쿠키','빵'},{'커피','우유'},{'쿠키','빵'},{'쿠키'},{'우유','빵'},{'빵'},{'우유'}]
    from fractions import Fraction as F
    nA = sum('커피' in t for t in T); nB = sum('쿠키' in t for t in T); nAB = sum({'커피','쿠키'} <= t for t in T)
    out += [('41 lift', F(nAB, nA) / F(nB, 10) == F(4,3) and F(nAB, nB) == F(2,3) and F(nB,10) == F(3,5))]
    rng = np.random.default_rng(3); X1 = rng.normal(size=(300,2)); y = X1 @ [1.5, -2] + rng.normal(size=300)
    A_ = np.c_[np.ones(300), X1]; beta = np.linalg.lstsq(A_, y, rcond=None)[0]; e = y - A_ @ beta
    r2 = 1 - (e@e)/((y-y.mean())@(y-y.mean()))
    out += [('45 resid', abs(e.mean()) < 1e-10 and abs(np.corrcoef(e, X1[:,0])[0,1]) < 1e-10 and abs(np.corrcoef(e,y)[0,1]-math.sqrt(1-r2)) < 1e-10)]
    acf = [0.464,-0.094,-0.251,-0.178,-0.092,-0.046,0.049,0.063]; pacf = [0.464,-0.395,-0.009,-0.074,-0.068,-0.046,0.072,-0.060]; lim = round(1.96/math.sqrt(200),3)
    sys.path.insert(0, os.path.join(ROOT, 'scripts', 'adsp', 'src')); import qfigs
    tx, ty = qfigs.tv50(); out += [('34 fig r', round(np.corrcoef(tx, ty)[0,1], 2) == .79)]
    out += [('47 fig = values', qfigs.LIM50 == .139 and qfigs.ACF50[0] == .464 and qfigs.PACF50[1] == -.395)]
    out += [('47 acf', lim == .139 and [i+1 for i,v in enumerate(pacf) if abs(v) > lim] == [1,2])]
    return out

def checks51():
    from fractions import Fraction as F
    import itertools
    out = []
    pd = F(5,100)*F(9,10); pp = pd + F(95,100)*F(1,10)
    out += [('22 bayes', pd/pp == F(9,28) and pp == F(7,50))]
    out += [('24 strata', [round(100*k/1000) for k in (500,300,200)] == [50,30,20])]
    out += [('33 interaction', round(0.01638 + 0.001194*20, 3) == 0.040)]
    days = [3,8,15,20,26,31,35,40,44,47,50,52,55,57,58,60,61,62,63,64]
    solved = [20,45,80,110,150,170,210,240,260,290,300,330,350,360,370,385,390,400,410,415]
    out += [('34 summary', np.mean(days) < np.median(days) and round(q7(solved,.75)-q7(solved,.25),2) == 208.75 and max(days)-min(days) == 61)]
    x = np.arange(-5, 5.01, .5); y = 1/(1+np.exp(-1.5*x))
    out += [('35 corr', round(np.corrcoef(x,y)[0,1],4) == .9499 and stats.spearmanr(x,y).statistic == 1)]
    out += [('38 logit', round(-2.4+.4*11, 9) == 2.0)]
    draws = list(itertools.product(range(3), repeat=3)); allin = sum(len(set(d)) == 3 for d in draws)
    out += [('43 boot', F(len(draws)-allin, len(draws)) == F(7,9) and F(sum(0 not in d for d in draws), 27) == F(8,27))]
    d = np.array([2,3,3,5,7,10]); out += [('44 stats', d.mean() == 5 and np.median(d) == 4 and round(d.var(ddof=1),6) == 9.2)]
    pts = np.array([1,2,3,10,11,12.]); c = np.array([2,3.])
    for _ in range(10):
        lab = np.argmin(abs(pts[:,None]-c[None,:]), axis=1); c = np.array([pts[lab==k].mean() for k in range(2)])
    out += [('46 kmeans', list(c) == [2.0, 11.0])]
    T = [set(s) for s in ['ABC','AB','ABCD','AC','BC','ABC','CD','ABD','B','C']]
    nAB = sum({'A','B'} <= t for t in T); nABC = sum({'A','B','C'} <= t for t in T); nC = sum('C' in t for t in T)
    out += [('49 lift', (nAB, nABC, nC) == (5, 3, 7) and round((nABC/nAB)/(nC/10),2) == .86)]
    out += [('50 linkage', min(4,7) == 4 and max(4,7) == 7 and (4+7)/2 == 5.5)]
    return out

def checks46():
    out = []
    v = [4,7,5,9,6,3,8,5,6,10,4,7,5,6,8]; imp = v + [np.mean(v)]*5
    out += [('21 impute', len(v) == 15 and np.mean(v) == 6.2 and round(np.std(v,ddof=1),3) == 1.971 and round(np.std(imp,ddof=1),3) == 1.692)]
    x, p = [0,1,2,3], [.1,.3,.4,.2]; ex = sum(a*b for a,b in zip(x,p)); ex2 = sum(a*a*b for a,b in zip(x,p))
    out += [('24 EV', round(ex,2) == 1.7 and round(ex2,2) == 3.7 and round(ex2-ex**2,2) == .81 and round(math.sqrt(ex2-ex**2),2) == .9)]
    r2 = 300/500; out += [('25 adjR2', r2 == .6 and round(1-(1-r2)*24/22,2) == .56 and round(200/300,2) == .67)]
    w = [501.2,498.7,500.9,499.4,502.1,499.8,500.6,498.9,501.5,500.2,499.1,501.8,500.4,499.6,500.9]
    t = stats.ttest_1samp(w, 500); out += [('26 t', round(t.statistic,4) == 1.2296 and round(t.pvalue,4) == .2391)]
    v27 = [2.1,3.4,4.0,4.8,5.2,5.5,6.1,6.4,6.8,7.0,7.3,7.9,8.6,9.2,11.5,14.8]
    q1, q3 = q7(v27,.25), q7(v27,.75); i = q3-q1
    out += [('27 IQR', round(q1,3) == 5.1 and round(q3,3) == 8.075 and round(i,3) == 2.975 and [a for a in v27 if a < q1-1.5*i or a > q3+1.5*i] == [14.8] and round(max(v27)-min(v27),1) == 12.7)]
    X_, Y_ = [1,2,3,4,5], [3,4,6,7,10]
    out += [('30 cov', np.cov(X_,Y_)[0,1] == 4.25 and round(np.cov(X_,Y_,ddof=0)[0,1],2) == 3.4 and round(np.corrcoef(X_,Y_)[0,1],2) == .98)]
    out += [('35 OR', round(math.exp(.44651394),4) == 1.5629 and round(math.exp(-.03141914),4) == .9691)]
    out += [('38 weights', 12*8+8*3 == 120 and 120+8+3 == 131 and 12*8*3 == 288)]
    out += [('39 sigmoid', round(1/(1+math.exp(2.2)),2) == .10 and round(math.exp(2.2),2) == 9.03 and round(1/(1+math.exp(-2.2)),2) == .90)]
    fx, ty = [0,.2,.5,1], [0,.6,.8,1]
    out += [('43 AUC', round(sum((fx[k+1]-fx[k])*(ty[k]+ty[k+1])/2 for k in range(3)),2) == .72)]
    g = lambda a, b: 1-(a/(a+b))**2-(b/(a+b))**2; L, Rr = g(18,7), g(2,13); wg = 25/40*L+15/40*Rr
    out += [('45 gini', round(wg,3) == .339 and round((L+Rr)/2,3) == .317 and round(.5-wg,3) == .161 and g(20,20) == .5)]
    T6 = [{'빵','우유','계란'},{'빵','우유'},{'빵','계란','버터'},{'우유','계란'},{'빵','우유','계란','버터'},{'빵','우유','계란'}]
    cnt = lambda s: sum(s <= t for t in T6)
    out += [('47 apriori', cnt({'버터'}) == 2 and cnt({'빵','우유'}) == cnt({'빵','계란'}) == cnt({'우유','계란'}) == 4 and cnt({'빵','우유','계란'}) == 3 and cnt({'빵','계란','버터'}) == 2 and cnt({'빵','우유','계란','버터'}) == 1)]
    c, m, cm = 80+50+20+20, 60+50+30+20, 50+20
    out += [('49 rule', round(cm/300,3) == .233 and round(cm/c,3) == .412 and round(cm/m,2) == .44 and round(50/300,2) == .17 and round(50/c,2) == .29 and round(c/300,2) == .57)]
    d = dict(AB=2,AC=6,AD=10,BC=5,BD=9,CD=4)
    out += [('50 complete', min(d.values()) == 2 and min(max(6,5), max(10,9), 4) == 4 and max(6,10,5,9) == 10 and min(6,10,5,9) == 5 and (6+10+5+9)/4 == 7.5)]
    return out

def checks45():
    out = []
    w = [1.2,1.5,1.8,2.0,2.1,2.3,2.4,2.6,2.7,2.9,3.0,3.1,3.3,3.4,3.6,3.8,4.0,4.2,4.5,4.9,5.3,5.8,6.4,7.2,8.5,9.4,12.6,15.4]
    q1, q3 = q7(w,.25), q7(w,.75); i = q3-q1; hi = q3+1.5*i
    lo_h, hi_h = np.median(w[:14]), np.median(w[14:]); hi2 = hi_h+1.5*(hi_h-lo_h)
    out += [('21 summary', round(q1,3) == 2.55 and round(q3,3) == 5.425 and round(i,3) == 2.875 and round(np.mean(w),3) == 4.639 and np.median(w) == 3.5
             and [x for x in w if x > hi] == [12.6,15.4] == [x for x in w if x > hi2] and round(hi,1) == 9.7)]
    X_, Y_ = np.array([-2,-1,0,1,2]), np.array([4,1,0,1,4]); out += [('22 r0', abs(np.corrcoef(X_,Y_)[0,1]) < 1e-12)]
    out += [('24 adj', round(1-(1-.8811)*29/26,4) == .8674 or round(1-(1-.8811)*29/26,3) == .867)]
    TP, FN, FP, TN = 45, 5, 15, 125
    out += [('25 cm', TP/(TP+FP) == .75 and TP/(TP+FN) == .9 and round((TP+TN)/190,3) == .895 and FP/(TP+FP) == .25)]
    d = np.array([3,4]); out += [('26 dist', np.sqrt((d**2).sum()) == 5 and d.sum() == 7 and d.max() == 4)]
    dist = lambda a, b: math.hypot(a, 1-b)
    out += [('27 roc', round(dist(.1,.9),3) == .141 and round(dist(.4,.95),3) == .403 and round(dist(.05,.6),3) == .403)]
    obs = np.array([[30,30],[30,10]]); e = obs.sum(1)[:,None]*obs.sum(0)[None,:]/obs.sum()
    out += [('32 chi', e[0,0] == 36 and list(e.ravel()) == [36,24,24,16] and ((obs-e)**2/e).sum() == 6.25)]
    v = [2,4,4,4,5,5,7,9]
    out += [('33 desc', np.mean(v) == 5 and np.median(v) == 4.5 and round(np.var(v,ddof=1),3) == 4.571 and np.var(v) == 4)]
    out += [('36 pred', round(-21.2151+4.0763*27,1) == 88.8 and round(4.0763*27,1) == 110.1 and round(4.0763-21.2151*27,1) == -568.7 and round(1.8617+.0712*27,1) == 3.8)]
    temp = [18,20,21,23,24,25,26,28,29,30,32,33]; ice = [52,61,65,70,78,80,86,92,97,101,110,113]
    b1, b0 = np.polyfit(temp, ice, 1); out += [('36 fit', round(b1,4) == 4.0763 and round(b0,4) == -21.2151)]
    out += [('38 aic', min([135.2,118.9,121.0]) == 118.9 < 120.4)]
    sd = [1.634,1.381,.506]; out += [('40 pca', round(sd[0]**2,2) == 2.67 and round(sd[1]**2,2) == 1.91 and sd[2]**2 < 1 and round(sd[2]**2/5,3) == .051)]
    out += [('44 cut', sum(h > 1.5 for *_, h in [('a','b',.4),('d','e',.6),('f','g',.9),('c','de',1.2),('ab','cde',2.1),('abcde','fg',3.0)]) + 1 == 3)]
    tx = {('빵','버터'):30, ('빵',):20, ('버터',):10, ('우유',):25, ('빵','버터','우유'):15}
    c = lambda *it: sum(n for k, n in tx.items() if set(it) <= set(k))
    out += [('45 conf', sum(tx.values()) == 100 and c('빵') == 65 and c('빵','버터') == 45 and round(45/65,2) == .69 and round(45/55,2) == .82 and round(30/65,2) == .46 and round((45/65)/(c('버터')/100),2) == 1.26)]
    x = np.arange(1,7); y = 2.0**x
    out += [('50 corr', round(np.corrcoef(x,y)[0,1],3) == .906 and stats.spearmanr(x,y)[0] == 1)]
    return out

CHECKS = {45: checks45, 46: checks46, 47: checks47, 48: checks48, 49: checks49, 50: checks50, 51: checks51}

def structural(rnd, d):
    errs = []
    qs = d['authored']
    if [q['number'] for q in qs] != list(range(1,51)): errs.append('numbering')
    cnt = {s: sum(q['subject'] == s for q in qs) for s in ('1과목','2과목','3과목')}
    if cnt != {'1과목':10,'2과목':10,'3과목':30}: errs.append(f'subject count {cnt}')
    for q in qs:
        n = q['number']; o = q['options']; e = q['explanation']; ci = q['correctIndex']
        if len(o) != 4 or len(set(o)) != 4: errs.append(f'{n}: options')
        if f'정답은 {CIRC[ci]}번' not in e: errs.append(f'{n}: answer number')
        other = re.findall(r'정답은 ([①②③④])번', e)
        if len(set(other)) != 1: errs.append(f'{n}: multiple answer statements')
        covered = set(c for c in CIRC if c in e)
        for a, b in re.findall(r'([①②③④])\s*~\s*([①②③④])', e):
            covered |= set(CIRC[CIRC.index(a):CIRC.index(b)+1])
        for i in range(4):
            if i != ci and CIRC[i] not in covered: errs.append(f'{n}: option {CIRC[i]} not explained')
    dist = [sum(q['correctIndex'] == i for q in qs) for i in range(4)]
    if max(dist) - min(dist) > 4: errs.append(f'answer distribution {dist}')
    return errs

def r_check(rnd, d):
    script = os.path.join(ROOT, 'scripts', 'adsp', 'r', f'round-{rnd}.R')
    if not os.path.exists(script): return ['R script missing']
    out = subprocess.run(['Rscript', script], capture_output=True, text=True, env={**os.environ, 'LANG': 'C.UTF-8'}).stdout
    errs = []
    for q in d['authored']:
        for ref in q.get('references', []):
            if ref.get('type') == 'ascii' and ref.get('caption', '').startswith('R'):
                nums = set(re.findall(r'(?<![\w.])-?\d+\.\d{3,}(?:e-?\d+)?', ref['text']))
                miss = [x for x in nums if x not in out]
                if miss: errs.append(f"{q['number']}: R output mismatch {sorted(miss)[:5]}")
    return errs

def theory_check(round_files):
    """theory.json 구조와 회차 문항 연결을 점검한다. R 출력은 build_theory.py 가 실제 실행으로 채운다."""
    errs = []
    path = os.path.join(ROOT, 'scripts', 'authored', 'adsp', 'theory.json')
    if not os.path.exists(path): return ['theory.json 없음']
    d = json.load(open(path)); layers = set(d['layers'])
    tags = {c['chapterTag']: c for c in d['chapters']}
    qids = set(); used = set()
    for f in round_files:
        r = json.load(open(f))
        for q in r['authored']:
            qids.add(f"r{r['round']}-{q['number']}"); used.add(q['chapter'].split()[0])
    for t in sorted(used - set(tags)): errs.append(f'theory: 문항 챕터 {t} 에 해당하는 이론 장 없음')
    for c in d['chapters']:
        if not c['sections']: errs.append(f"theory {c['id']}: 섹션 없음")
        for s in c['sections']:
            if s.get('layer') not in layers: errs.append(f"theory {c['id']}/{s['id']}: layer 오류")
            if not s.get('paragraphs'): errs.append(f"theory {c['id']}/{s['id']}: 본문 없음")
            if 'code' in s and not s['code'].get('output'): errs.append(f"theory {c['id']}/{s['id']}: R 출력 없음")
            t = s.get('table')
            if t and any(len(row) != len(t['headers']) for row in t['rows']): errs.append(f"theory {c['id']}/{s['id']}: 표 열 수 불일치")
        for s in c['sections']:
            for fid in s.get('figures', []):
                if fid not in d.get('figures', {}): errs.append(f"theory {c['id']}/{s['id']}: 도식 {fid} 메타 없음")
            for qid in s.get('pastQuestions', []):
                if qid not in qids: errs.append(f"theory {c['id']}/{s['id']}: 없는 문항 {qid}")
        for qid in c.get('pastQuestions', []):
            if qid not in qids: errs.append(f"theory {c['id']}: 없는 문항 {qid}")
    # 도식 파일: 존재, XML 파싱, 라이트/다크 대응을 위해 색은 CSS 변수만 사용
    import xml.etree.ElementTree as ET
    base = os.path.join(ROOT, 'scripts', 'authored', 'adsp')
    for fid, m in d.get('figures', {}).items():
        fp = os.path.join(base, m['file'])
        if not os.path.exists(fp): errs.append(f'figure {fid}: 파일 없음'); continue
        txt = open(fp, encoding='utf-8').read()
        try: ET.fromstring(txt)
        except ET.ParseError as ex: errs.append(f'figure {fid}: SVG 파싱 실패 {ex}')
        bare = re.findall(r'(?:fill|stroke):(#[0-9A-Fa-f]{3,6})', txt)
        if bare: errs.append(f'figure {fid}: CSS 변수 없이 쓴 색 {bare[:3]}')
    linked = sum(len(s.get('pastQuestions', [])) for c in d['chapters'] for s in c['sections'])
    if linked != len(qids): errs.append(f'theory: 섹션에 연결된 문항 {linked} ≠ 전체 {len(qids)}')
    return errs

def main():
    with_r = '--with-r' in sys.argv
    files = sorted(glob.glob(os.path.join(ROOT, 'scripts', 'authored', 'adsp', 'round-*.json')))
    bad = 0
    for f in files:
        d = json.load(open(f)); rnd = d['round']
        errs = structural(rnd, d)
        if rnd in CHECKS:
            errs += [f'calc {name}' for name, ok in CHECKS[rnd]() if not ok]
        else:
            errs.append('no calc checks registered')
        if with_r: errs += r_check(rnd, d)
        print(f'round-{rnd}: ' + ('OK' if not errs else 'FAIL'))
        for e in errs: print('   ', e)
        bad += len(errs)
    terrs = theory_check(files)
    print('theory: ' + ('OK' if not terrs else 'FAIL'))
    for e in terrs: print('   ', e)
    bad += len(terrs)
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
