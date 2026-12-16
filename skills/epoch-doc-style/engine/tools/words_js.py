# audio/vo.words.json (from kit/words.py) + title.txt -> web/words.js
# Adds a title card gap after the last word: TITLE = last word end + .3, END = TITLE + 4.4 s.
import json, os
W = json.load(open('audio/vo.words.json')); line = 0; out = []
for w in W: out.append(dict(w=w['w'], s=round(w['s'], 2), e=round(w['e'], 2), line=line)); line += w['w'][-1] in '.?!…'
vend = out[-1]['e']; title = round(vend + .3, 2); end = round(title + 4.4, 2)
name = open('title.txt').read().strip() if os.path.exists('title.txt') else ''
cards = [dict(n=0, start=title, end=end, name=name)] if name else []
open('web/words.js', 'w').write('const WORDS=' + json.dumps(out) + ';\nconst CARDS=' + json.dumps(cards) + f';\nconst VEND={vend}, TOTAL={title}, TITLE={title}, END={end};\n')
print(len(out), 'words; voice ends', vend, '; title card', title, '->', end)
