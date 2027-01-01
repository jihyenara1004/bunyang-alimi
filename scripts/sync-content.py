"""Refresh licensed AptGallery content and public ApplyHome notices; fail closed."""
import argparse, copy, datetime as dt, hashlib, html, json, re, time, urllib.parse, urllib.request
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://aptgallery.kr'
APPLY = 'https://www.applyhome.co.kr/ai/aia/'
CALENDAR = 'outputs/portal/cheongyak-data.json'
NOTICE_PDFS = {'2026000608-2026000608': 'https://the-h-banpo124.com/assets/pdf/모집공고축약.pdf'}
KST = dt.timezone(dt.timedelta(hours=9))
NAV = '<a href="/#map">분양지도</a><a href="/#featured">분양정보</a><a href="/cheongyak/">청약일정</a><a href="/news/">분양뉴스</a><a href="/guide/">분양가이드</a>'

def fetch(url):
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent':'BunyangAlimiContentSync/1.0 (+https://bunyang-alimi.com/)'})
            with urllib.request.urlopen(req, timeout=40) as r:
                if r.status != 200: raise ValueError('HTTP '+str(r.status))
                return BeautifulSoup(r.read().decode('utf-8'), 'html.parser')
        except Exception:
            if attempt == 2: raise
            time.sleep(2*(attempt+1))

def safe_url(value, origin=ORIGIN):
    u = urllib.parse.urljoin(origin, value)
    return u if urllib.parse.urlsplit(u).scheme == 'https' else ''

def article_body(page):
    article = page.select_one('article.article-wrap')
    if not article or not article.select_one('h1') or not article.select_one('.article-copy'):
        raise ValueError('Article structure changed; refusing empty content')
    article = copy.copy(article)
    article.attrs={'class':['article-wrap']}
    for el in article.select('script,style,iframe,object,embed,form,svg,math,link,meta,base,template,.article-back,.post-navigation,.back-list'):
        el.decompose()
    for el in article.find_all(True):
        for key in list(el.attrs):
            if key not in ('class','id','href','src','alt','datetime','colspan','rowspan'): del el.attrs[key]
        for key in ('src','href'):
            if key in el.attrs: el[key] = safe_url(el[key])
        if el.name == 'a': el['rel']='noopener noreferrer'; el['target']='_blank'
        if el.name == 'img': el['loading']='lazy'
    return str(article)

def read_entry(link,kind):
    url=safe_url(link['href'])
    match=re.fullmatch(re.escape(ORIGIN)+r'/guide/([a-zA-Z0-9_-]+)/?',url)
    if not match: raise ValueError('Unexpected article URL')
    page=fetch(url)
    article=page.select_one('article.article-wrap')
    if not article or not article.select_one('.article-copy').get_text(strip=True):
        raise ValueError('Missing article text')
    title=article.h1.get_text().strip()
    date=dt.date.fromisoformat(article.select_one('time[datetime]')['datetime']).isoformat()
    if not title: raise ValueError('Missing article title')
    # The social carousel duplicates the copy and carries third-party contact details.
    for el in article.select('.ig-car'):
        el.decompose()
    for el in article.select('.article-copy p'):
        if re.search(r'@aptgallery\.kr',el.get_text(),re.I) and not el.select_one('.btn-call'):
            el.decompose()
    entry={'id':match[1],'title':title,'date':date,'url':url,'body':article_body(page)}
    if kind=='news':
        entry['publisher']='부동산 소식'
    else:
        meta=article.select_one('.article-meta').get_text(' ',strip=True).split('·')
        entry['category']=meta[1].strip() if len(meta)>2 else '부동산 정보'
    visible=BeautifulSoup(public_guide_body(entry['body']),'html.parser')
    if not visible.select_one('.article-copy').get_text(strip=True) or re.search(
            r'아파트\s*갤러리|@aptgallery\.kr|1877[- ]?2027',visible.get_text()):
        raise ValueError('Article content check failed')
    return entry

def editorial():
    # Both feeds now share one index. Keep archived press links and existing local URLs.
    data=json.loads((ROOT/'scripts/content-snapshot.json').read_text(encoding='utf8'))
    index=fetch(ORIGIN+'/guide/')
    successful=0
    for kind,key in [('news','news'),('guide','guides')]:
        links=index.select(f'main a[data-kind="{kind}"][href]')
        if not links:
            print(f'::warning::No {kind} links in source, retaining previous list')
            continue
        by_url={x['url']:x for x in data[key]}
        current={}
        for link in links:
            url=safe_url(link['href'])
            if url in current: continue
            try:
                entry=read_entry(link,kind)
            except Exception as exc:
                print(f'::warning::Skipping unavailable {kind} item ({type(exc).__name__})')
                continue
            current[url]=entry
        if current:
            successful+=1
            # Preserve source order within each publication date, even as the listing rotates.
            current.update({u:x for u,x in by_url.items() if u not in current})
            data[key]=sorted(current.values(),key=lambda x:x['date'],reverse=True)
    if not successful: raise ValueError('No valid articles found')
    return data

def parse_rows(page, kind, endpoint):
    headers=[re.sub(r'\s+','',x.get_text()) for x in page.select('thead th')]
    def col(prefix):
        return next(i for i,h in enumerate(headers) if h.startswith(prefix))
    region_i, period_i, winner_i = col('지역'),col('청약기간'),col('당첨자발표')
    records=[]
    for row in page.select('tr[data-hmno]'):
        cells=[x.get_text(' ',strip=True) for x in row.select('td')]
        dates=re.findall(r'\d{4}-\d{2}-\d{2}',cells[period_i])
        winners=re.findall(r'\d{4}-\d{2}-\d{2}',cells[winner_i])
        if not dates: raise ValueError('Missing application date: '+row['data-honm'])
        for d in dates+winners: dt.date.fromisoformat(d)
        if dates[-1]<dates[0]: raise ValueError('Reversed date range')
        actual_kind = cells[1] if kind=='기타' else kind
        query=urllib.parse.urlencode({'houseNm':row['data-honm']})
        records.append({'id':row['data-hmno']+'-'+row['data-pbno'],'name':row['data-honm'],'region':cells[region_i],
            'type':actual_kind,'applyStart':dates[0],'applyEnd':dates[-1],'winnerDate':winners[0] if winners else '',
            'confirmed':True,'source':APPLY+endpoint+'?'+query,'note':'청약홈 모집공고 기준. 특별공급·순위별 접수일과 자격은 원문 공고를 확인하세요.'})
    return records

def schedules():
    today=dt.datetime.now(KST).date()
    # Include the current month and the preceding four announcement months.
    begin=(today.replace(day=1)-dt.timedelta(days=93)).strftime('%Y%m')
    end=today.strftime('%Y%m')
    items={}
    for endpoint,kind in [('selectAPTLttotPblancListView.do','아파트'),('selectOtherLttotPblancListView.do','기타'),('selectAPTRemndrLttotPblancListView.do','무순위')]:
        seen=set()
        for n in range(1,101):
            query=urllib.parse.urlencode({'beginPd':begin,'endPd':end,'pageIndex':n})
            page=fetch(APPLY+endpoint+'?'+query)
            rows=parse_rows(page,kind,endpoint)
            if not rows:
                if n==1: raise ValueError('Empty official feed: '+endpoint)
                break
            signature=tuple(x['id'] for x in rows)
            if signature in seen: raise ValueError('Pagination repeated: '+endpoint)
            seen.add(signature)
            for row in rows: items[row['id']]=row
            pages=[int(x) for x in re.findall(r'fn_link_page\((\d+)\)',str(page))]
            if n >= max(pages or [n]): break
        else: raise ValueError('Pagination limit reached')
    if not items: raise ValueError('No official notices received; keeping previous data')
    old=json.loads((ROOT/'outputs/portal/cheongyak-data.json').read_text(encoding='utf8'))
    # Preserve hand-checked notices only while their official dates still agree.
    for prior in old['items']:
        key=prior['id']
        if key in items and key in NOTICE_PDFS and prior['source']==NOTICE_PDFS[key]:
            if all(items[key][field]==prior[field] for field in ('name','applyStart','applyEnd','winnerDate')):
                items[key]={**prior,**items[key],'source':prior['source'],'note':prior['note']}
    return {'updated':today.isoformat(),'kakaoUrl':old.get('kakaoUrl',''), 'source':'한국부동산원 청약홈',
        'coverage':'아파트·오피스텔/도시형/민간임대·무순위 최근 모집공고',
        'items':sorted(items.values(),key=lambda x:(x['applyStart'],x['id']),reverse=True)}

def write(path,text):
    p=ROOT/path; p.parent.mkdir(parents=True,exist_ok=True)
    if not p.exists() or p.read_text(encoding='utf8')!=text:
        p.write_text(text,encoding='utf8',newline='\n')

def article_url(entry,guide):
    if 'body' in entry:
        return ('/guide/' if guide else '/news/')+'?article='+urllib.parse.quote(entry['id'])
    return entry['url']

def cards(items,guide=False,limit=None):
    out=[]
    for x in items[:limit]:
        url=article_url(x,guide)
        attrs='' if 'body' in x else ' target="_blank" rel="noopener noreferrer"'
        out.append(f'<article class="editorial-card"><p>{html.escape(x.get("category",x.get("publisher","")))} · <time datetime="{x["date"]}">{x["date"]}</time></p><h3><a href="{html.escape(url,quote=True)}"{attrs}>{html.escape(x["title"])}</a></h3></article>')
    return ''.join(out)

def listing_cards(items,guide=False):
    out=[]
    for number,x in enumerate(items,1):
        title=html.escape(x['title']); date=html.escape(x['date'])
        if guide:
            url='/guide/?article='+urllib.parse.quote(x['id'])
            category=html.escape(x['category'])
            tone={'분양':'sale','부동산 상식':'knowledge'}.get(x['category'],'subscription')
            out.append(f'<tr class="editorial-card"><td class="guide-number">{number}</td><td><span class="topic topic-{tone}">{category}</span></td><td class="guide-title"><a href="{url}">{title}</a></td><td class="guide-date"><time datetime="{date}">{date.replace("-", ". ")}</time></td></tr>')
        else:
            url=html.escape(article_url(x,False),quote=True); publisher=html.escape(x['publisher'])
            attrs='' if 'body' in x else 'target="_blank" rel="noopener noreferrer"'
            label='자세히 보기 →' if 'body' in x else '기사 원문 ↗'
            out.append(f'<article class="editorial-card"><p class="publisher">{publisher}</p><h3><a href="{url}" {attrs}>{title}</a></h3><div class="card-bottom"><time datetime="{date}">{date.replace("-", ". ")}</time><a href="{url}" {attrs} aria-label="{html.escape(x["title"],quote=True)} {label}">{label}</a></div></article>')
    rows=''.join(out)
    return '<table class="guide-board" aria-label="분양가이드 목록"><thead><tr><th scope="col">번호</th><th scope="col">주제</th><th scope="col">제목</th><th scope="col">작성일</th></tr></thead><tbody>'+rows+'</tbody></table>' if guide else rows

def article_links(data):
    return {entry['url']:article_url(entry,kind=='guides')
            for kind in ('news','guides') for entry in data[kind] if 'body' in entry}

def public_guide_body(body,links=None):
    article=BeautifulSoup(body,'html.parser')
    # Only remove standalone social prompts and AI cover notes from text-only posts.
    for paragraph in article.select('.article-copy p'):
        text=re.sub(r'\s+', ' ', paragraph.get_text(' ',strip=True))
        if paragraph.find(['img','a']): continue
        prompt=re.fullmatch(r'(?:저장해\s*두고,? [^.?!]*|[^.?!]*떠오르면 )보내\s*주세요[.!]?',text)
        cover=re.fullmatch(r'[※&]?\s*표지는\s*AI로\s*만든\s*이미지(?:입니다|로 실제 (?:단지|세대)와 (?:다릅니다|달라요))[.!]?',text,re.I)
        if prompt or (cover and not article.select_one('.article-wrap img')):
            paragraph.decompose()
    for text in article.find_all(string=True):
        cleaned=re.sub(r'아파트\s*갤러리에서[^.]*\.', '', str(text))
        cleaned=re.sub(r'아파트\s*갤러리\s*·?\s*', '', cleaned)
        cleaned=re.sub(r'(?<!\d)1877[\s.-]*2027(?!\d)', '1688-5650', cleaned)
        cleaned=re.sub(r'⚠[\ufe0e\ufe0f]?', '✅', cleaned)
        if cleaned!=str(text): text.replace_with(cleaned)
    for a in article.select('a'):
        href=a.get('href','')
        if '관심고객' in a.get_text() or href.endswith('#contact'):
            a['href']='/#register'
        elif href.startswith('tel:') or '1688-5650' in a.get_text():
            a.string='1688-5650'
            a['href']='tel:16885650'
        elif urllib.parse.urlsplit(href).hostname=='aptgallery.kr':
            a['href']=(links or {}).get(href,'/guide/')
        else:
            continue
        a.attrs.pop('target',None)
    for paragraph in article.select('.article-copy p'):
        if '1688-5650' in paragraph.get_text() and not paragraph.find('a'):
            for text in paragraph.find_all(string=re.compile('1688-5650')):
                left,_,right=str(text).partition('1688-5650')
                call=article.new_tag('a',href='tel:16885650')
                call.string='1688-5650'
                text.replace_with(left,call,right)
    return str(article)

def render(data):
    data=copy.deepcopy(data)
    links=article_links(data)
    for entry in data['guides']+data['news']:
        if 'body' in entry:
            entry['body']=public_guide_body(entry['body'],links)
            entry['url']=links[entry['url']]
    template=(ROOT/'scripts/editorial-template.html').read_text(encoding='utf8')
    for section,title in [('news','부동산뉴스'),('guide','분양가이드')]:
        items=data['news' if section=='news' else 'guides']
        packed=json.dumps([x for x in items if 'body' in x],ensure_ascii=False).replace('<','\\u003c')
        page=template.replace('{{TITLE}}',title).replace('{{SECTION}}',section).replace('{{NAV}}',NAV)
        page=page.replace('{{CARDS}}',listing_cards(items,section=='guide')).replace('{{DATA}}',packed).replace('{{UPDATED}}',data['updated'])
        page=page.replace('{{INTRO}}','<p class="intro" id="intro">관심 있는 분양 소식에서 시작하는, 알아두면 쓸모 있는 청약 이야기.</p>' if section=='guide' else '')
        write(section+'/index.html',page)
    for file in ('index.html','outputs/portal/index.html'):
        text=(ROOT/file).read_text(encoding='utf8')
        text=re.sub(r'(<nav\b[^>]*aria-label="주 메뉴"[^>]*>).*?(</nav>)',lambda m:m[1]+NAV+m[2],text, count=1,flags=re.S)
        # Move complete existing sections without reserializing unrelated markup.
        soup=BeautifulSoup(text,'html.parser')
        def block(id):
            el=soup.find(id=id)
            if not el: raise ValueError('Missing section '+id)
            pattern=re.compile(r'<section\b[^>]*\bid="'+id+r'"[^>]*>')
            m=pattern.search(text)
            if not m: raise ValueError('Missing source section '+id)
            depth=1
            for tag in re.finditer(r'</?section\b[^>]*>',text[m.end():]):
                depth += -1 if tag[0].startswith('</') else 1
                if depth==0: return text[m.start():m.end()+tag.end()]
            raise ValueError('Unclosed section')
        featured,mapblock,weekly=block('featured'),block('map'),block('weekly')
        for b in (featured,mapblock,weekly): text=text.replace(b,'',1)
        text=re.sub(r'<!--EDITORIAL-HOME-START-->.*?<!--EDITORIAL-HOME-END-->','',text,flags=re.S)
        chunks=[]
        for section,title,items,isguide in [('news','부동산뉴스',data['news'],False),('guide','분양가이드',data['guides'],True)]:
            chunks.append(f'<section id="{section}" class="section editorial-home"><div class="section-heading"><h2>{title}</h2><a href="/{section}/" class="all-sites">전체보기</a></div><div class="editorial-grid">'+cards(items,isguide,6)+'</div></section>')
        css='<style id="editorial-home-style">.editorial-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}.editorial-card{padding:22px 0;border-bottom:1px solid #dce3ec;min-width:0}.editorial-card p{font-size:14px;color:#607189;margin:0 0 8px}.editorial-card h3{font-size:19px;line-height:1.55;margin:0;word-break:keep-all;overflow-wrap:anywhere}.editorial-card h3 a{color:#152b47;text-decoration:none}.editorial-card a:hover{text-decoration:underline}.editorial-home{scroll-margin-top:110px}@media(max-width:650px){.editorial-grid{grid-template-columns:1fr}.editorial-card h3{font-size:17px}}</style>'
        text,count=re.subn(r'<style id="editorial-home-style">.*?</style>',lambda _:css,text,flags=re.S)
        if not count: text=text.replace('</head>',css+'</head>')
        marker='<!--SITE-LIST-START-->'
        if marker not in text: raise ValueError('Missing home insertion marker')
        text=text.replace(marker,mapblock+featured+'<!--EDITORIAL-HOME-START-->'+''.join(chunks)+'<!--EDITORIAL-HOME-END-->'+weekly+marker,1)
        text=text.replace('cheongyak.js?v=20261103-m15','cheongyak.js?v=20270101-map')
        write(file,text)

def main():
    p=argparse.ArgumentParser();p.add_argument('--offline',action='store_true');args=p.parse_args()
    if args.offline:
        render(json.loads((ROOT/'scripts/content-snapshot.json').read_text(encoding='utf8')));return
    refresh()

def refresh():
    calendar_ok=False
    try:
        calendar=schedules()
        write(CALENDAR,json.dumps(calendar,ensure_ascii=False))
        print(f'Synced {len(calendar["items"])} official notices')
        calendar_ok=True
    except Exception as error:
        print(f'::warning::Kept previous calendar ({type(error).__name__})')
    # Failed editorial fetches or renders must not discard validated notices.
    paths=['scripts/content-snapshot.json','news/index.html','guide/index.html','index.html','outputs/portal/index.html']
    previous={p:(ROOT/p).read_bytes() for p in paths}
    try:
        data=editorial()
        if data!=json.loads(previous[paths[0]]):
            data['updated']=dt.datetime.now(KST).date().isoformat()
        render(data)
        write(paths[0],json.dumps(data,ensure_ascii=False,indent=2)+'\n')
        print(f'Synced {len(data["news"])} news, {len(data["guides"])} full guides')
    except Exception as error:
        for p,original in previous.items():
            if (ROOT/p).read_bytes()!=original: (ROOT/p).write_bytes(original)
        print(f'::warning::Kept previous news and guides ({type(error).__name__})')
        if not calendar_ok: raise

if __name__=='__main__': main()
