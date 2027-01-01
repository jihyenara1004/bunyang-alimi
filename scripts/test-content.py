import copy, importlib.util, json, tempfile
from pathlib import Path
from bs4 import BeautifulSoup as B
spec=importlib.util.spec_from_file_location('sync_content',Path(__file__).with_name('sync-content.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
root=m.ROOT
data=json.loads((root/'scripts/content-snapshot.json').read_text(encoding='utf8'))
calendar=json.loads((root/'outputs/portal/cheongyak-data.json').read_text(encoding='utf8'))
assert len(data['news'])>=1 and len(data['guides'])>=1 and len(calendar['items'])>=1
ids=[x['id'] for x in calendar['items']];assert len(ids)==len(set(ids))
for x in calendar['items']:
 assert x['applyStart']<=x['applyEnd'] and x['confirmed'] and (x['source'].startswith(m.APPLY) or x['source']==m.NOTICE_PDFS.get(x['id']))
 assert not x['winnerDate'] or x['applyEnd']<=x['winnerDate'],x
for file in ['index.html','outputs/portal/index.html']:
 s=B((root/file).read_text(encoding='utf8'),'html.parser')
 assert [x.get_text() for x in s.select('.portal-header nav a')]==['분양지도','분양정보','청약일정','분양뉴스','분양가이드']
 sections=[x.get('id') for x in s.main.select(':scope > section')]
 assert sections.index('map')<sections.index('featured')<sections.index('news')<sections.index('guide')
for page in ('news','guide','cheongyak','cheongyak/calculator'):
 nav=B((root/page/'index.html').read_text(encoding='utf8'),'html.parser').select_one('nav a')
 assert nav['href']=='/#map' and nav.get_text()=='분양지도',page
for kind,expected in [('news',len(data['news'])),('guide',len(data['guides']))]:
 s=B((root/kind/'index.html').read_text(encoding='utf8'),'html.parser')
 assert len(s.select('.editorial-card'))==expected
 if kind=='guide':
  packed=json.loads(s.select_one('#guide-data').string)
  expected_guides=copy.deepcopy(data['guides'])
  for entry in expected_guides: entry['body']=m.public_guide_body(entry['body'])
  assert packed==expected_guides
  for original,published in zip(data['guides'],packed):
   source=B(original['body'],'html.parser');visible=B(published['body'],'html.parser')
   assert '아파트갤러리' not in visible.get_text() and '아파트 갤러리' not in visible.get_text()
   assert '1877-2027' not in visible.get_text()
   assert [x.get_text() for x in source.select('h1,h2,h3')]==[x.get_text() for x in visible.select('h1,h2,h3')]
   assert [x.get('src') for x in source.select('img')]==[x.get('src') for x in visible.select('img')]
for x in data['guides']:
 s=B(x['body'],'html.parser');assert s.h1.get_text()==x['title']
 assert not s.select('script,iframe,form')
 assert not any(k.startswith('on') for el in s.find_all(True) for k in el.attrs)
bad=B('<article class="article-wrap"><h1>T</h1><div class="article-copy"><p onclick="alert(1)">safe</p><script>bad()</script><a href="javascript:bad()">link</a></div></article>','html.parser')
clean=m.article_body(bad);assert 'onclick' not in clean and '<script' not in clean and 'javascript:' not in clean
# A second offline build must be byte-identical, preventing duplicate homepage sections.
paths=[root/x for x in ['index.html','outputs/portal/index.html','news/index.html','guide/index.html']]
before=[p.read_bytes() for p in paths];m.render(data);assert before==[p.read_bytes() for p in paths]
print('Content validation passed: navigation, ordering, unique official notices, full article preservation, sanitization, idempotent build')

# Simulate an editorial outage during a calendar update without touching production files.
from unittest.mock import patch
with tempfile.TemporaryDirectory() as tmp:
 testroot=Path(tmp)
 for file in paths+[root/'scripts/content-snapshot.json']:
  dest=testroot/file.relative_to(root)
  dest.parent.mkdir(exist_ok=True,parents=True)
  dest.write_bytes(file.read_bytes())
 with patch.object(m,'ROOT',testroot), patch.object(m,'editorial',side_effect=ValueError('Empty feed')), patch.object(m,'schedules',return_value=calendar), patch('builtins.print'):
  m.refresh()
 assert json.loads((testroot/m.CALENDAR).read_bytes())==calendar
 assert before==[(testroot/p.relative_to(root)).read_bytes() for p in paths]
print('Calendar refresh independent of unavailable editorial feeds')
