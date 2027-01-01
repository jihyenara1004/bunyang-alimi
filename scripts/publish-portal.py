"""Deploy only approved public objects. Never delete or overwrite untracked versions."""
import concurrent.futures as futures
import hashlib, json, mimetypes, os, re, subprocess, sys, time, urllib.request, urllib.parse
from pathlib import Path
BASE = 'a645542bbb403fbca11f889e63d1ea6e3a75b552'
# Last successful full release (run 52432264697). Leave unrelated live edits alone.
RELEASE = '77951d6ecf41e1fad790d3ec01a0b2d76e1f1ab1'
MAIN = 'bunyang-alimi-site-801178768218'
GD = 'gdmetro-site-801178768218'
CF = {MAIN:'E32LEWGSB3SNIZ', GD:'E3M5DDZ45DY2F9'}
DED = 'sites/gdmetro/site/index.html'
P = 'outputs/portal/'
PUBLIC = set(json.loads(Path('scripts/portal-files.json').read_text()))
HOSTS = {x['id']:x['url'] for x in json.loads(Path('sites/dedicated/sites.json').read_text())}
def git(*args):
    return subprocess.check_output(['git',*args])
def sha(data):
    return hashlib.sha256(data).hexdigest()
def asset(p):
    return re.fullmatch(r'outputs/portal/assets/[^/\\\x00-\x1f]+\.(jpg|jpeg|png|gif|svg|webp|avif|ico)',p,re.I)
def approved(p):
    return p in PUBLIC or asset(p)
def build_css():
    parts=['style portal-v2 portal-v3 portal-v4 property-detail home-search hero-v5 mobile-cta cheongyak','kakao-channel site-detail-unified']
    for i,names in enumerate(parts,1):
        files=[P+x+'.css' for x in names.split()]
        target=Path(P+f'home-bundle-{i}.css')
        if not git('diff','--name-only',BASE,'HEAD','--',*files): continue
        css=[Path(p).read_text().strip() for p in files]
        if i==1 and '/* 서초 PH1603 내부사진 */' in css[4]:
            css[4],marker,tail=css[4].partition('/* 서초 PH1603 내부사진 */')
            css.append(marker+tail)
        target.write_text('\n'.join(css)+'\n')
def location(p):
    return (GD,'index.html') if p==DED else (MAIN,p)
def url(p):
    if p==DED: return 'https://gdmetro.bunyang-alimi.com/'
    if p.endswith('/index.html') and p.split('/')[0] in HOSTS: return HOSTS[p.split('/')[0]]
    return 'https://bunyang-alimi.com/'+urllib.parse.quote(p.removesuffix('index.html') if p=='index.html' or p.endswith('/index.html') else p)
def local(p):
    path=Path(p)
    if path.is_symlink() or path.resolve()!=Path.cwd()/path or not path.is_file(): raise ValueError(p)
    data=path.read_bytes()
    if not data or data.startswith(b'version https://git-lfs'): raise ValueError(p)
    if p.endswith('.html') and b'</html>' not in data.lower(): raise ValueError(p)
    if p.endswith('.json'): json.loads(data)
    if p.endswith('.js'): subprocess.run(['node','--check',p],check=True)
    return data
def compare(p):
    bucket,key=location(p)
    data=local(p)
    try:
        obj=s3.get_object(Bucket=bucket,Key=key)
    except ClientError as exc:
        if not approved(p) or exc.response['ResponseMetadata']['HTTPStatusCode'] not in (403,404): raise
        if git('ls-tree',BASE,'--',p): raise
        return p,{'IfNoneMatch':'*'}
    current=obj['Body'].read()
    if current==data: return None
    if audit: raise RuntimeError('Audit mismatch '+p)
    h=hashlib.sha1(b'blob '+str(len(current)).encode()+b'\0'+current).hexdigest()
    known={line.split()[0] for line in git('rev-list','--objects',BASE+'..HEAD','--',p).decode().splitlines()}
    known.update(line.split()[2] for line in git('ls-tree',BASE,'--',p).decode().splitlines())
    if h not in known and p==P+'cheongyak-data.json':
        # The public calendar also receives independent updates. Never overwrite drift.
        print('::warning::Retained independently updated live calendar. Compare with repository before re-publishing.')
        return None
    if h not in known: raise RuntimeError('Conflicting production edit: '+p)
    return p,{'IfMatch':obj['ETag']}
def put(item):
    p,condition=item
    bucket,key=location(p)
    mime=mimetypes.guess_type(p)[0] or 'application/octet-stream'
    if p.endswith('.js'): mime='application/javascript'
    if not asset(p): mime+='; charset=utf-8'
    s3.put_object(Bucket=bucket,Key=key,Body=Path(p).read_bytes(),ContentType=mime,
        CacheControl='public,max-age=300,must-revalidate',**condition)
    if compare(p) is not None: raise RuntimeError('Upload verification failed: '+p)
    print('Published',p)
def invalidate(bucket,paths):
    dist=CF[bucket]
    paths=set(paths)
    # CloudFront permits at most 15 in-progress wildcard paths. Collapse asset
    # variants first; a full cache refresh handles larger page migrations.
    assets={p for p in paths if p.startswith('/outputs/portal/assets/')}
    if len(assets)>1:
        paths.difference_update(assets)
        paths.add('/outputs/portal/assets/*')
    if sum('*' in p for p in paths)>15:
        paths={'/*'}
    inv=cf.create_invalidation(DistributionId=dist,InvalidationBatch={
        'CallerReference':os.environ['GITHUB_RUN_ID']+'-'+os.environ['GITHUB_RUN_ATTEMPT']+'-'+dist,
        'Paths':{'Quantity':len(paths),'Items':sorted(paths)}})['Invalidation']['Id']
    cf.get_waiter('invalidation_completed').wait(DistributionId=dist,Id=inv,WaiterConfig={'Delay':6,'MaxAttempts':70})
    print('Cache refreshed',dist,inv)
def check_url(p):
    addr=url(p)
    for i in range(4):
        try:
            with urllib.request.urlopen(addr,timeout=25) as response:
                if response.read()!=Path(p).read_bytes(): raise RuntimeError('Public response mismatch: '+addr)
            print('Verified',addr)
            return
        except Exception:
            if i==3: raise
            time.sleep(4)
def parallel(fn,items):
    with futures.ThreadPoolExecutor(max_workers=10) as pool: return list(pool.map(fn,items))
def deploy():
    if sts.get_caller_identity()['Account']!='801178768218': raise ValueError('Wrong account')
    changed={p for p in git('diff','--name-only','--no-renames','-z',RELEASE,'HEAD').decode().split('\0') if approved(p)}
    gd=[Path(p).read_text() for p in ('gdmetro/index.html',P+'properties/gdmetro.html',DED)]
    photos=lambda s:[x.removeprefix('https://bunyang-alimi.com/') for x in re.findall(r'<img\b[^>]*\bsrc="([^"]+)"',s.replace('src="/outputs/','src="outputs/'))]
    assert photos(gd[0])==photos(gd[1])==photos(gd[2]) and len(photos(gd[0]))>0
    print('GD photos in identical order:',len(photos(gd[0])))
    if audit:
        changed=PUBLIC|{P+'assets/'+x for x in json.loads(Path('scripts/portal-images.json').read_text())}
    candidates=sorted(changed)
    updates=[x for x in parallel(compare,candidates) if x]
    print('Checked',len(candidates),'different',len(updates),flush=True)
    if audit: return
    paths={MAIN:set(),GD:set()}
    touched={p for p,_ in updates}
    if not touched and os.environ.get('GITHUB_RUN_ATTEMPT','1')!='1': touched=changed
    for p in touched:
        b,key=location(p)
        paths[b].add('/'+urllib.parse.quote(key)+'*')
        if key=='index.html': paths[b].add('/')
        if key.endswith('/index.html'):
            paths[b].add('/'+key.removesuffix('index.html'))
            if key.split('/')[0] in HOSTS: paths[b].update(['/','/index.html*'])
    for html in [False,True]:
        for item in updates:
            if item[0].endswith('.html')==html: put(item)
    parallel(lambda pair:invalidate(*pair),[(b,v) for b,v in paths.items() if v])
    parallel(check_url,sorted(touched))
    print('Deployment verified',len(touched))
if __name__=='__main__':
    if sys.argv[1]=='bundles': build_css()
    else:
        import boto3
        from botocore.exceptions import ClientError
        s3=boto3.client('s3')
        cf=boto3.client('cloudfront')
        sts=boto3.client('sts')
        audit=sys.argv[1]=='audit'
        deploy()
