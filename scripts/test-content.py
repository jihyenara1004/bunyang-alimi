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
 share=s.select('main > #article + #article-share[hidden]')
 assert len(share)==1 and share[0].button.get_text(strip=True)=='링크 복사'
 assert share[0].p.get_text(' ',strip=True)=='이 글이 도움이 되셨나요? 가족이나 친구에게도 공유해 주세요.'
 entries=data['guides' if kind=='guide' else 'news']
 articles=[x for x in entries if 'body' in x]
 assert len({x['url'] for x in entries})==len(entries)
 assert len({x['id'] for x in articles})==len(articles)
 assert [x['date'] for x in entries]==sorted([x['date'] for x in entries],reverse=True)
 for card,entry in zip(s.select('.editorial-card'),entries):
  assert card.a['href']==m.article_url(entry,kind=='guide')
 packed=json.loads(s.select_one('#'+kind+'-data').string)
 expected_articles=copy.deepcopy(articles)
 for entry in expected_articles:
  entry['body']=m.public_guide_body(entry['body'],m.article_links(data))
  entry['url']=m.article_url(entry,kind=='guide')
 assert packed==expected_articles
 for original,published in zip(articles,packed):
   source=B(original['body'],'html.parser');visible=B(published['body'],'html.parser')
   assert '⚠' not in visible.get_text()
   assert '아파트갤러리' not in visible.get_text() and '아파트 갤러리' not in visible.get_text()
   assert '1877-2027' not in visible.get_text() and '@aptgallery' not in visible.get_text()
   assert not visible.select('a[href*="aptgallery.kr"]')
   assert all(a['href']=='tel:16885650' for a in visible.select('a[href^="tel:"]'))
   assert [x.get_text() for x in source.select('h1,h2,h3')]==[x.get_text() for x in visible.select('h1,h2,h3')]
   assert [x.get('src') for x in source.select('img')]==[x.get('src') for x in visible.select('img')]
for x in data['guides']+[n for n in data['news'] if 'body' in n]:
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

# A failed article or an absent tab must not drop the archive or block the other feed.
fixture=B('<main><a data-kind="news" href="/guide/broken/"></a><a data-kind="news" href="/guide/new-release/"></a><a data-kind="news" href="/guide/new-release/"></a></main>','html.parser')
def fake_fetch(url):
 if url==m.ORIGIN+'/guide/':return fixture
 if url.endswith('/broken/'):raise ValueError('unavailable')
 return B('<article class="article-wrap"><h1>Title with <span>space</span></h1><time datetime="2027-01-01"></time><div class="article-copy"><p>Body</p></div></article>','html.parser')
with patch.object(m,'fetch',side_effect=fake_fetch),patch('builtins.print'):
 result=m.editorial()
 assert result['guides']==data['guides']
 assert sum(n.get('id')=='new-release' for n in result['news'])==1
 assert all(n in result['news'] for n in data['news'])
 assert next(n for n in result['news'] if n.get('id')=='new-release')['title']=='Title with space'
print('News, guides and archived links validated independently')

sample=B(m.public_guide_body('<div class="article-copy"><p>아파트갤러리 분양 상담 1877-2027</p></div>'),'html.parser')
assert sample.a['href']=='tel:16885650' and sample.get_text(strip=True).endswith('1688-5650')

sample='<article class="article-wrap"><div class="article-copy"><p>저장해 두고, 전세 구하는 가족이나 친구에게 보내 주세요.</p><p>※ 실제 대출 금액은 은행 심사로 정해집니다.</p><p>※ 표지는 AI로 만든 이미지입니다.</p></div></article>'
assert B(m.public_guide_body(sample),'html.parser').get_text(strip=True)=='※ 실제 대출 금액은 은행 심사로 정해집니다.'
assert 'AI로 만든 이미지' in m.public_guide_body(sample.replace('<article class="article-wrap">','<article class="article-wrap"><img src="/cover.jpg">'))
print('Share banner and disclaimer preservation passed')

markers='<div class="article-copy"><p>⚠️ 확인</p><table><tr><th>⚠ 주의점</th></tr></table><p>✅ 유지</p></div>'
assert B(m.public_guide_body(markers),'html.parser').get_text('|',strip=True)=='✅ 확인|✅ 주의점|✅ 유지'
