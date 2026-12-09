"""theory.json + figures → docs/qa/adsp-theory-preview.html (검수용 단독 HTML).

사이트(src/index.css)의 디자인 토큰 값을 그대로 옮겨, 라이트/다크에서 도식이 어떻게 보이는지 확인한다.
UI 연결 전 검수용이며 사이트 코드는 건드리지 않는다.
"""
import html, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
AUTH = os.path.join(ROOT, 'scripts', 'authored', 'adsp')
OUT = os.path.join(ROOT, 'docs', 'qa', 'adsp-theory-preview.html')

CSS = """
:root{--bg-page:#F5F7F6;--bg-card:#FFFFFF;--bg-code:#EEF1EE;--bg-muted:#F3F5F3;--point-600:#2E7D32;--point-500:#4CAF50;--point-300:#A5D6A7;--point-100:#EBF5EC;--point-050:#F0F7F1;
--fg-1:#1F2320;--fg-2:#333333;--fg-3:#6B7280;--fg-4:#9CA3AF;--fg-inverse:#FFFFFF;--correct-fg:#256B29;--correct-bg:#E6F3E7;--correct-border:#BFDFC2;--wrong-fg:#A9562E;--wrong-bg:#FCEEE5;--wrong-border:#F1D6C1;
--info-fg:#2F5D80;--info-bg:#E9F0F6;--border-subtle:#EEF1EE;--border-default:#E5E7EB;--border-strong:#D1D5DB;
--font-sans:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;--font-mono:"D2Coding","JetBrains Mono",ui-monospace,monospace}
html[data-theme=dark]{--bg-page:#14181A;--bg-card:#1F2427;--bg-code:#161A1C;--bg-muted:#232A2D;--point-600:#7BC47F;--point-500:#A5D6A7;--point-300:#4E7352;--point-100:#2A3D2D;--point-050:#1F2A22;
--fg-1:#F5F6F3;--fg-2:#D7DBD6;--fg-3:#9AA39E;--fg-4:#6D7672;--fg-inverse:#14181A;--correct-fg:#A8D8AB;--correct-bg:#243128;--correct-border:#3E5542;--wrong-fg:#E8B699;--wrong-bg:#3A2A22;--wrong-border:#6B4C3B;
--info-fg:#A8C7E3;--info-bg:#223341;--border-subtle:#272E30;--border-default:#323A3D;--border-strong:#454E51}
*{box-sizing:border-box}body{margin:0;background:var(--bg-page);color:var(--fg-2);font-family:var(--font-sans);line-height:1.7;font-size:15px}
.wrap{max-width:760px;margin:0 auto;padding:16px}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:8px 0 16px}
header h1{font-size:20px;margin:0;color:var(--fg-1)}button{font:inherit;border:1px solid var(--border-default);background:var(--bg-card);color:var(--fg-2);border-radius:10px;padding:6px 12px;cursor:pointer}
nav{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px}nav a{font-size:12.5px;padding:4px 10px;border-radius:999px;background:var(--bg-card);border:1px solid var(--border-default);color:var(--fg-2);text-decoration:none}
.chap{background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;padding:20px;margin-bottom:22px}
.chap .meta{font-size:12px;color:var(--point-600);font-weight:700}.chap h2{margin:2px 0 4px;color:var(--fg-1);font-size:21px}.chap .sub{color:var(--fg-3);font-size:13.5px;margin:0 0 6px}
.chap .qn{font-size:12px;color:var(--fg-3)}
.sec{border-top:1px solid var(--border-subtle);padding-top:18px;margin-top:18px}
.sec h3{margin:0 0 8px;font-size:17px;color:var(--fg-1);display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.pill{font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;background:var(--point-100);color:var(--point-600)}
.pill.L3{background:var(--point-600);color:var(--fg-inverse)}.pill.L2{background:var(--info-bg);color:var(--info-fg)}
.stars{font-size:12px;color:var(--wrong-fg);font-weight:800}.stars .n{color:var(--fg-3);font-weight:600;margin-left:4px}
p{margin:6px 0}
figure{margin:14px 0;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.04)}
figure figcaption.t{padding:9px 14px;font-size:12px;font-weight:700;color:var(--point-600);background:var(--point-050);border-bottom:1px solid var(--point-100)}
figure .body{padding:14px 12px}figure .cap{margin-top:8px;font-size:12.5px;color:var(--fg-3);text-align:center;line-height:1.6}
.tbl{overflow-x:auto;margin:10px 0}table{border-collapse:collapse;width:100%;font-size:13.5px}th,td{border:1px solid var(--border-default);padding:7px 9px;text-align:left;vertical-align:top}
th{background:var(--point-050);color:var(--point-600);font-weight:700}tbody tr:nth-child(even){background:var(--bg-muted)}.tcap{font-size:12px;color:var(--fg-3);font-weight:700;margin:12px 0 4px}
ul.bl{padding-left:0;list-style:none;margin:10px 0}ul.bl li{margin:6px 0;padding-left:14px;position:relative}ul.bl li:before{content:"";position:absolute;left:2px;top:.75em;width:5px;height:5px;border-radius:50%;background:var(--point-500)}
ul.bl b{color:var(--fg-1)}
pre{background:var(--bg-code);border-radius:10px;padding:10px 12px;overflow-x:auto;font-family:var(--font-mono);font-size:12.5px;line-height:1.5;margin:8px 0}
pre.out{background:var(--bg-muted);border:1px dashed var(--border-strong)}.lab{font-size:11.5px;font-weight:700;color:var(--fg-3);margin-top:10px}
.traps{background:var(--wrong-bg);border:1px solid var(--wrong-border);border-radius:12px;padding:10px 14px;margin:12px 0}.traps .h{font-size:12px;font-weight:800;color:var(--wrong-fg)}
.traps ul{margin:4px 0 0;padding-left:18px}.traps li{color:var(--fg-2);font-size:13.5px}
.note{font-size:12.5px;color:var(--fg-3);background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:12px;padding:10px 14px;margin-bottom:16px}
@media (max-width:520px){figure .body{overflow-x:auto}figure .body svg{min-width:480px}body{font-size:14.5px}.chap{padding:16px}.wrap{padding:12px 16px}}
"""

def e(s): return html.escape(str(s))

def table(t):
    h = ''
    if t.get('caption'): h += f'<div class="tcap">{e(t["caption"])}</div>'
    h += '<div class="tbl"><table><thead><tr>' + ''.join(f'<th>{e(x)}</th>' for x in t['headers']) + '</tr></thead><tbody>'
    h += ''.join('<tr>' + ''.join(f'<td>{e(c)}</td>' for c in r) + '</tr>' for r in t['rows']) + '</tbody></table></div>'
    return h

def main():
    d = json.load(open(os.path.join(AUTH, 'theory.json')))
    figs = d['figures']
    out = ['<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
           f'<title>ADsP 이론 검수본</title><style>{CSS}</style></head><body><div class="wrap">',
           '<header><h1>ADsP 이론 검수본</h1><button onclick="var r=document.documentElement;r.dataset.theme=r.dataset.theme===\'dark\'?\'light\':\'dark\'">라이트/다크</button></header>',
           '<div class="note">scripts/authored/adsp/theory.json 으로 만든 검수용 페이지입니다. 사이트에는 아직 연결되지 않았습니다. ★ = 2026년 48~51회 출제 빈도, L1·L2·L3 = 양파 레이어.</div><nav>']
    for c in d['chapters']:
        out.append(f'<a href="#{c["id"]}">{e(c["chapterTag"] if c["id"] != "a00" else "공부법")} {e(c["title"])}</a>')
    out.append('</nav>')
    for c in d['chapters']:
        out.append(f'<section class="chap" id="{c["id"]}"><div class="meta">{e(c["subjectCode"])} · {e(c["subjectTitle"])} · {e(c["chapterNum"])}</div>'
                   f'<h2>{e(c["title"])}</h2><p class="sub">{e(c["subtitle"])}</p>')
        if c['pastQuestions']: out.append(f'<div class="qn">연결 기출 {len(c["pastQuestions"])}문항</div>')
        for s in c['sections']:
            fq = s.get('freq')
            st = ''
            if fq:
                st = f'<span class="stars">{"★" * fq["stars"] + "☆" * (3 - fq["stars"])}<span class="n">{fq["count"]}문항 · {fq["rounds"]}/4회</span></span>' if fq['count'] else '<span class="stars"><span class="n">4회 중 출제 없음</span></span>'
            out.append(f'<div class="sec"><h3>{e(s["heading"])} <span class="pill {s["layer"]}">{s["layer"]} {e(d["layers"][s["layer"]])}</span>{st}</h3>')
            out += [f'<p>{e(p)}</p>' for p in s['paragraphs']]
            for fid in s.get('figures', []):
                m = figs[fid]; svg = open(os.path.join(AUTH, m['file']), encoding='utf-8').read()
                out.append(f'<figure><figcaption class="t">{e(m["title"])}</figcaption><div class="body">{svg}<div class="cap">{e(m["caption"])}</div></div></figure>')
            if s.get('table'): out.append(table(s['table']))
            for t in s.get('tables', []): out.append(table(t))
            if s.get('bullets'): out.append('<ul class="bl">' + ''.join(f'<li><b>{e(x["t"])}</b> — {e(x["d"])}</li>' for x in s['bullets']) + '</ul>')
            if s.get('code'):
                out.append(f'<div class="lab">R 코드</div><pre>{e(s["code"]["text"])}</pre><div class="lab">실행 결과 (R 4.3)</div><pre class="out">{e(s["code"]["output"])}</pre>')
            if s.get('traps'): out.append('<div class="traps"><div class="h">시험 함정</div><ul>' + ''.join(f'<li>{e(t)}</li>' for t in s['traps']) + '</ul></div>')
            out.append('</div>')
        out.append('</section>')
    out.append('</div></body></html>')
    with open(OUT, 'w', encoding='utf-8') as f: f.write('\n'.join(out) + '\n')
    print('wrote', os.path.relpath(OUT, ROOT), os.path.getsize(OUT) // 1024, 'KB')

if __name__ == '__main__':
    main()
