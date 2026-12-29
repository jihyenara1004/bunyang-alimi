const $=s=>document.querySelector(s);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const properties=window.PORTAL_PROPERTIES||[];
const publishedPrices={"byeolnae":"분양가 6억 930만~","theraum":"분양가 10.3억~","roche":"보증금 10.1억~","celstone":"분양가 3억 9,250만~","tiamo":"분양가 8억 2,814만원~","lewest":"분양가 11.9억~","ph1603":"분양가 16억~","deokgye":"분양가 3억 2,600만~","paragon":"분양가 4억 1,700만~","gdmetro":"분양가 3억 2,475만~","detre":"분양가 4억 5,658만~","insignia":"분양가 15.9억~","dk":"분양가 5억 9,900만~","firstworld":"분양가 7억 8,859만~","thegrid":"분양가 4억 3,364만~","luca831":"분양가 15.4억~","clav60":"분양가 10.6억~","metroble":"분양가 13.2억~","feliz":"분양가 6억 334만~","oceanpark":"분양가 4억 5,720만~","hwaseo":"분양가 8억 1,400만~","elif":"분양가 5억 6,910만~","hyangnam":"분양가 4억 6,700만~","artpalace":"분양가 8억 3,740만~","sangok":"분양가 5억 1,100만~","foredu":"분양가 6억 300만~","riverfront":"분양가 6억 4,300만~","parkfore":"최초 분양가 8억 3,600만~","seonyu":"분양가 3억대~","gochon":"분양가 5억 6,110만~","arkoffice":"분양가 7억 2,712만~","arkapt":"분양가 8억 3,780만~","js-tower":"분양가 2억 4,000만~","vl-lewest":"입소보증금 7억 5,800만~","parkside":"원분양가 32.7억원~"};
for(const p of properties)if(publishedPrices[p.id])p.price=publishedPrices[p.id];
const all = window.PORTAL_PROPERTIES;
const totalLink = document.querySelector('.jump-list');
if(totalLink){
 totalLink.textContent='전체 현장 '+all.length+'곳 목록·지도로 보기 →';
 document.querySelector('#featured h2').textContent='전체 분양현장 '+all.length+'곳';
 const areas=document.querySelector('.area-counts');
 for(const key of ['', '서울','경기','인천','기타','상가']){
  const button=document.createElement('button');
  button.dataset.mapRegion=key;
  button.textContent=key||'전체';
  const number=document.createElement('b');
  number.textContent=all.filter(x=>!key||(key==='상가'?x.category===key:x.region===key)).length;
  button.append(number);areas.append(button);
  const filter=button.cloneNode(true);
  delete filter.dataset.mapRegion;
  filter.dataset.featuredRegion=key;
  filter.type='button';
  filter.setAttribute('aria-controls','featured-cards');
  if(key!=='상가')document.querySelector('#featured .featured-region-tabs')?.append(filter);
 }
 const refreshMap=()=>requestAnimationFrame(()=>{
  if(liveMap) window.naver.maps.Event.trigger(liveMap,'resize');
  fitLiveMap()
 });
 const wide=document.querySelector('.map-wide');
 wide.onclick=()=>{
  const open=document.querySelector('#map').classList.toggle('large');
  wide.textContent=open?'원래 크기':'지도 크게 보기 →';
  wide.setAttribute('aria-pressed',open);
  document.querySelector('#map').scrollIntoView({block:'start'});refreshMap()
 };
 document.querySelector('#sort-list').onchange=e=>{mapSort=e.target.value;renderMap();document.querySelector('#map-list').scrollTop=0};
 totalLink.onclick=e=>{
  e.preventDefault();clearMapSelection();applySearch('','');document.querySelector('#map-list').scrollTop=0;
 };
 areas.addEventListener('click',()=>{document.querySelector('#map-list').scrollTop=0});
 document.querySelector('#map-query').addEventListener('input',refreshMap);
}

const isRetail=p=>p.category==='상가';
const promotion=p=>p.promotion?`<button type="button" class="property-promotion" data-detail="${p.id}" aria-label="${esc(p.promotion)} · ${esc(p.name)} 상세페이지 열기" title="${esc(p.promotion)}">${esc(p.promotionLabel||'프로모션 진행 중')}</button>`:'';
const nameButton=p=>`<button class="property-name${p.buildingLabel?" has-building":""}" data-detail="${p.id}">${p.buildingLabel?`<small class="street-label">${esc(p.name)}</small><span class="building-main">${esc(p.buildingLabel)}</span>`:esc(p.name)}</button>`;
document.addEventListener('error',event=>{
 const image=event.target;
 if(!image.matches?.('.property-thumb img'))return;
 const p=properties.find(x=>x.id===image.parentElement.dataset.detail);
 if(!p?.detail)return;
 const label=document.createElement('span');label.className='project-tile';label.textContent=p.area;
 image.replaceWith(label)
},true);
function thumb(p){return `<button type="button" class="property-thumb" data-detail="${p.id}" aria-label="${esc(p.name)} 상세페이지 열기">${p.img?`<img src="${p.img}" alt="${esc(p.name)} 현장 안내 이미지" loading="lazy">`:`<span class="project-tile">${esc(p.area)}</span>`}<span class="property-status">${p.status}</span></button>`}
function summary(p){return `<div class="compact-content">${nameButton(p)}<p class="feature-text">${esc(p.tag)}</p><p class="spec-text">${esc(p.type)} · ${esc(p.area)}</p><p class="spec-text">${esc(p.sizes?.join(' · ')||'타입 안내 확인')}</p><div class="price-line"><strong>${esc(p.price==='상담문의'?'분양가 확인 중':p.price)}</strong><span>${p.priceNote?'부가세 별도':'현재 조건 확인'}</span></div></div>`}
const card=p=>`<article class="compact-property">${thumb(p)}${summary(p)}</article>`;
let propertyKind='';
const projectKinds=['아파트','오피스텔','재개발','사무실·상가'];

function matchesKind(p,kind=propertyKind){
 switch(kind){
 case '아파트':return /아파트|주상복합/.test(p.type);
 case '오피스텔':return /오피스텔/.test(p.type)||p.id==='hanam';
 case '재개발':return p.category==='재개발';
 case '사무실·상가':return isRetail(p)||/사무실|오피스(?!텔)|상가|상업시설/.test(p.type);
 default:return true;
 }
}
const quick=document.querySelector('.quick');
quick.replaceChildren();quick.className='featured-type-tabs';quick.setAttribute('aria-label','분양정보 유형 선택');quick.setAttribute('role','group');
const regionTabs=document.querySelector('#featured .featured-region-tabs');
const filterPanel=document.createElement('div');filterPanel.className='featured-filter-panel';regionTabs.before(filterPanel);
const typeRow=document.createElement('div');typeRow.className='featured-filter-row';
const typeLabel=document.createElement('span');typeLabel.className='filter-label';typeLabel.textContent='유형';typeRow.append(typeLabel,quick);
const regionRow=document.createElement('div');regionRow.className='featured-filter-row';
const regionLabel=document.createElement('span');regionLabel.className='filter-label';regionLabel.textContent='지역';regionRow.append(regionLabel,regionTabs);
filterPanel.append(typeRow,regionRow);
for(const kind of ['',...projectKinds]){
 const b=document.createElement('button');b.type='button';b.append(document.createTextNode(kind||'전체'),document.createElement('b'));b.dataset.kind=kind;b.setAttribute('aria-controls','featured-cards');
 b.onclick=()=>{propertyKind=propertyKind===kind?'':kind;renderFeatured()};
 quick.append(b)
}
const heading=$('#featured h2');heading.tabIndex=-1;
heading.setAttribute('aria-live','polite');heading.setAttribute('aria-atomic','true');
const resetKind=document.createElement('button');resetKind.type='button';resetKind.className='kind-clear';heading.after(resetKind);
resetKind.onclick=()=>{featuredRegion='';propertyKind='';if(featuredSearch)featuredSearch.value='';renderFeatured();heading.focus({preventScroll:true})};
const kindStyle=document.createElement('style');
kindStyle.textContent=`
#featured{scroll-margin-top:98px}
#featured .kind-clear{border:1px solid #b6c8e6;padding:7px 15px;border-radius:22px;color:#164498;background:white;font-size:14px;font-weight:700;margin-top:8px;cursor:pointer}
#featured .kind-clear[hidden]{display:none!important}
body #featured .featured-filter-panel{background:linear-gradient(115deg,#132f66,#214fa8);border-radius:15px;padding:18px;margin-top:16px;width:100%;box-sizing:border-box}
body #featured .featured-filter-row{display:flex;align-items:flex-start;gap:16px}
body #featured .featured-filter-row+.featured-filter-row{margin-top:14px;padding-top:14px;border-top:1px solid #ffffff38}
body #featured .filter-label{flex:0 0 32px;color:#fff;font-size:14px;font-weight:700;padding-top:10px}
body #featured .featured-filter-panel .featured-region-tabs,body #featured .featured-type-tabs{display:flex;flex-wrap:wrap;gap:8px;flex:1;min-width:0;width:auto;padding:0;margin:0;border:0;background:none;border-radius:0}
body #featured .featured-filter-panel button{flex:0 0 auto;width:auto;min-width:0;white-space:nowrap;min-height:41px;padding:8px 13px;border:1px solid #ffffff96;background:transparent;color:#fff;border-radius:30px;font-size:15px;font-weight:700;line-height:1.4;cursor:pointer}
body #featured .featured-filter-panel button b{color:#ffde54;margin-left:5px}
body #featured .featured-filter-panel button:hover{background:#ffffff22}
body #featured .featured-filter-panel button[aria-pressed=true]{background:white;color:#153770}
body #featured .featured-filter-panel button[aria-pressed=true] b{color:#1c55bd}
body #featured .featured-filter-panel button:focus-visible{outline:2px solid #ffde54;outline-offset:3px}
@media(max-width:650px){body #featured .featured-filter-panel{padding:14px 12px}body #featured .featured-filter-row{gap:8px}body #featured .filter-label{flex-basis:28px;font-size:12px}body #featured .featured-filter-panel button{font-size:13px;padding:7px 10px;min-height:37px}body #featured .featured-type-tabs,body #featured .featured-filter-panel .featured-region-tabs{gap:7px}}
`;document.head.append(kindStyle);
function showKind(list,tokens){
 heading.textContent=(featuredRegion?featuredRegion+' ':'')+(propertyKind==='재개발'?'재개발 사업안내':(propertyKind||'전체')+' 분양현장 '+list.length+'곳');
 resetKind.hidden=!propertyKind&&!featuredRegion&&!tokens.length;resetKind.textContent='전체 조건 초기화 ×';
 quick.querySelectorAll('button').forEach(b=>{
  const on=b.dataset.kind===propertyKind;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));
  const count=b.querySelector('b');count.textContent=properties.filter(p=>matchesKind(p,b.dataset.kind)&&matchesFeaturedRegion(p)&&matchesFeaturedQuery(p,tokens)).length;
 });
 for(const b of document.querySelectorAll('[data-featured-region]')){
  b.querySelector('b').textContent=properties.filter(p=>matchesKind(p)&&matchesFeaturedRegion(p,b.dataset.featuredRegion)&&matchesFeaturedQuery(p,tokens)).length;
 }
}
let featuredRegion='';
const featuredSearch=$('#featured-search');
const normalizeFeaturedName=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
featuredSearch?.addEventListener('input',()=>renderFeatured());
function matchesFeaturedRegion(p,region=featuredRegion){return !region||p.region===region}
function matchesFeaturedQuery(p,tokens){
 const hay=normalizeFeaturedName([p.name,p.buildingLabel,p.buildingName,p.region,p.area,p.type,p.tag,p.address,p.builder,p.intro,p.location,p.keywords].flat().join(' '));
 return tokens.every(t=>['서울','경기','인천','기타'].includes(t)?p.region===t:hay.includes(t));
}
function renderFeatured(){
 const tokens=String(featuredSearch?.value??'').split(/\s+/).map(normalizeFeaturedName).filter(Boolean);
 const list=properties.filter(p=>matchesKind(p)&&matchesFeaturedRegion(p)&&matchesFeaturedQuery(p,tokens)).sort((a,b)=>(a.sort??99)-(b.sort??99));
 showKind(list,tokens);
 $('#featured-cards').innerHTML=list.length?list.map(card).join(''):'<p role="status">선택한 조건에 맞는 현장이 없습니다. 유형이나 지역을 바꾸거나 전체 조건을 초기화해 주세요.</p>';
 document.querySelectorAll('[data-featured-region]').forEach(b=>{const on=b.dataset.featuredRegion===featuredRegion;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})
}
renderFeatured();document.addEventListener('click',e=>{const b=e.target.closest('[data-featured-region]');if(!b)return;featuredRegion=featuredRegion===b.dataset.featuredRegion?'':b.dataset.featuredRegion;renderFeatured()});
/* 매주 월요일 한국시간 기준으로 아파트 두 곳을 순환하고 기존 고정 현장도 유지한다. */
(function(){
 const box=$('#pick-cards');if(!box)return;
 const apartments=properties.filter(p=>p.type==='아파트'&&!isRetail(p));
 const week=Math.floor((Date.now()+9*36e5-Date.UTC(2026,0,5))/(7*864e5));
 const picks=[];
 for(let i=0;i<Math.min(2,apartments.length);i++){
  const n=apartments.length;
  picks.push(apartments[((week*2+i)%n+n)%n]);
 }
 const pinned=properties.filter(p=>p.pinned&&!picks.includes(p)).sort((a,b)=>Number(a.pinned)-Number(b.pinned));
 box.innerHTML=picks.concat(pinned).map(card).join('');
})();
$('#property').innerHTML='<option value="">관심 현장을 선택해 주세요</option>'+properties.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
let mapRegion='',mapQuery='',mapSort='recommended',selected=null,hoverTimer=null,liveMap=null,liveMarkers=[];
function filtered(){let out=properties.filter(p=>(mapRegion==='상가'?isRetail(p):((!mapRegion||p.region===mapRegion)))&&(!mapQuery||[p.name+" "+(p.buildingLabel||""),p.region,p.area,p.type,p.tag,p.address,p.buildingName,p.builder,p.intro,p.location,p.keywords].flat().join(' ').replace(/[\s·\/\-_.(),]+/g,'').toLowerCase().includes(mapQuery.replace(/[\s·\/\-_.(),]+/g,'').toLowerCase())));return out.sort((a,b)=>mapSort==='name'?a.name.localeCompare(b.name,'ko'):mapSort==='region'?a.region.localeCompare(b.region,'ko')||a.sort-b.sort:a.sort-b.sort)}
function markerContent(p){return `<button class="house-marker ${selected===p.id?'selected':''}" data-map-select="${p.id}" aria-label="분양 ${esc(p.name)}"><span class="house-shape">분양</span><b>${esc(p.name)}</b></button>`}
function renderMap(){const list=filtered();$('#map-count').textContent=`${mapRegion?({'기타':'그 외 지역'}[mapRegion]||mapRegion)+' ':'전체 '}${list.length}개 현장${mapRegion?' · 한 번 더 누르면 전체':''}`;
$('#map-list').innerHTML=list.length?list.map(p=>`<article class="sidebar-property ${selected===p.id?'selected':''}" data-property="${p.id}">${thumb(p)}<div>${nameButton(p)}${promotion(p)}<p class="spec-text">${esc(p.type)} · ${esc(p.area)}</p><p class="spec-text">${esc(p.sizes?.join(' · ')||'타입 안내 확인')}</p><div class="price-line"><strong>${esc(p.price==='상담문의'?'분양가 확인 중':p.price)}</strong></div><button class="locate" data-map-select="${p.id}">지도에서 보기</button></div></article>`).join(''):'<p class="empty-results">검색 결과가 없습니다.<br>지역이나 현장명을 다시 확인해 주세요.</p>';
$('#demo-markers').innerHTML=list.filter(p=>p.x!=null).map(p=>`<div class="demo-marker" style="left:${p.x}%;top:${p.y}%">${markerContent(p)}</div>`).join('');if(liveMap)renderLiveMarkers(list);if(selected&&!list.some(p=>p.id===selected)){$('#map-selection').hidden=true;$('#map-list').hidden=false;selected=null}}
function kakaoUrl(){const u=window.PORTAL_MAP_CONFIG?.kakaoChannelUrl||'';return ['https://pf.kakao.com/','https://open.kakao.com/'].some(prefix=>u.startsWith(prefix))?u:''}
function showSelectedProperty(p){const chat=kakaoUrl();$('#map-list').hidden=true;$('#map-selection').hidden=false;$('#map-selection').innerHTML=`<button type="button" class="selection-back" data-map-back>‹ 전체 현장 목록</button><div class="selected-property-image">${thumb(p)}</div><div class="selected-property-heading"><span class="selection-label">${esc(p.region)} · ${esc(p.type)}</span><h3>${esc(p.name)}</h3>${promotion(p)}${p.buildingLabel||p.buildingName?' <p>건물명: '+esc(p.buildingLabel||p.buildingName)+'</p>':''}<p>${esc(p.tag)}</p><strong>${esc(p.price==='상담문의'?'분양가 확인 중':p.price)}</strong>${p.priceNote?'<p class="selected-price-note">'+esc(p.priceNote)+'</p>':''}</div><div class="selected-property-actions"><button type="button" data-detail="${p.id}">홈페이지 바로가기</button><a href="tel:16885650" aria-label="1688-5650 전화하기">전화하기</a></div><dl class="selected-property-facts">${[['현장 위치',p.address],['건축 규모',p.scale],['공급 규모',p.count],['시공',p.builder],['대표전화','1688-5650']].map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v||'확인 중')+'</dd></div>').join('')}</dl><div class="selected-property-alert"><h4>카카오톡 문의하기</h4><p>태양D&amp;C 카카오톡에서<br>궁금한 현장과 문의 내용을 남겨주세요.</p>${chat?'<a class="kakao-alert-link" href="'+esc(chat)+'" target="_blank" rel="noopener">카카오톡 문의하기</a>':'<button type="button" class="kakao-alert-link" disabled>카카오톡 문의하기</button><small>태양D&amp;C 카카오톡 연결 준비 중</small>'}</div>`;$('#map-selection').scrollTop=0}
function clearMapSelection(){selected=null;$('#map-selection').hidden=true;$('#map-list').hidden=false;renderMap()}
function selectProperty(id){const p=properties.find(p=>p.id===id);if(!p)return;selected=id;renderMap();showSelectedProperty(p);const coord=(window.PORTAL_MAP_CONFIG.locations||{})[id];if(liveMap&&validCoord(coord))liveMap.panTo(new naver.maps.LatLng(coord.lat,coord.lng))}
function openDetail(id){const p=properties.find(p=>p.id===id);if(!p)return;window.location.assign(p.detail||'/'+encodeURIComponent(p.id)+'/')}
// 상세창을 열면 주소창을 현장 주소(/현장id/)로 바꾸고, 닫거나 뒤로가기 하면 원래 주소로 돌려놓음
let detailBackUrl=null;
function pushDetailUrl(id){const url='/'+id+'/';if(location.pathname===url||!document.querySelector('a[href="'+url+'"]'))return;try{if(history.state&&history.state.bunyangDetail)history.replaceState({bunyangDetail:id},'',url);else{detailBackUrl=location.pathname+location.search+location.hash;history.pushState({bunyangDetail:id},'',url)}}catch(e){}}
function restoreDetailUrl(){if(detailBackUrl===null)return;const u=detailBackUrl;detailBackUrl=null;try{history.replaceState(null,'',u)}catch(e){}}
$('#detail').addEventListener('close',()=>setTimeout(()=>{if($('#detail').open||detailBackUrl===null)return;if(history.state&&history.state.bunyangDetail){detailBackUrl=null;history.back()}else restoreDetailUrl()},0));
addEventListener('popstate',e=>{if(e.state&&e.state.bunyangDetail){if(!$('#detail').open){detailBackUrl='/';openDetail(e.state.bunyangDetail)}return}detailBackUrl=null;if($('#detail').open)$('#detail').close()});
// 관심고객 칸으로 즉시 이동(부드러운 스크롤 대신). 위쪽 사진이 늦게 로딩돼 위치가 밀려도 잠시 동안 다시 맞춤, 사용자가 직접 스크롤하면 중단
function jumpTo(sel){const el=$(sel);if(!el)return;let stop=false;const ev=['wheel','touchstart','keydown'],cancel=()=>{stop=true};ev.forEach(e=>addEventListener(e,cancel,{passive:true}));const go=()=>{if(stop)return;const h=document.documentElement,b=h.style.scrollBehavior;h.style.scrollBehavior='auto';el.scrollIntoView({block:'start'});h.style.scrollBehavior=b};go();[120,400,1000].forEach(t=>setTimeout(go,t));setTimeout(()=>ev.forEach(e=>removeEventListener(e,cancel)),1100)}
function register(id){clearTimeout(hoverTimer);restoreDetailUrl();$('#detail').close();if(id)$('#property').value=id;$('#form-status').textContent='';try{history.replaceState(history.state,'',location.pathname+location.search+'#register')}catch(e){}const dialog=$('#home-register-dialog');if(dialog){if(!dialog.open)dialog.showModal()}else{jumpTo('#register');setTimeout(()=>$('#registration input[name=name]').focus({preventScroll:true}),300)}}
function applySearch(q,r=''){mapQuery=q;mapRegion=r;$('#map-query').value=q;renderMap();syncRegionTabs();setTimeout(fitLiveMap,0);document.querySelectorAll('.quick [data-region]').forEach(x=>x.classList.toggle('active',x.dataset.region===r));try{history.replaceState(null,'','#map')}catch(e){}const m=document.getElementById('map');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;clearTimeout(hoverTimer);if(b.matches('.close'))b.closest('dialog').close();if(b.matches('.selection-close')||b.hasAttribute('data-map-back'))clearMapSelection();if(b.hasAttribute('data-register'))register(b.dataset.register);if(b.dataset.detail)openDetail(b.dataset.detail);if(b.dataset.mapSelect)selectProperty(b.dataset.mapSelect);if(b.dataset.region)applySearch('',b.dataset.region);if(b.dataset.guide){$('#detail-body').innerHTML=b.dataset.guide==='price'?'<h2>분양가 확인 체크포인트</h2><p>공식 공급 안내의 금액과 면적을 먼저 확인하세요. 옵션 비용과 계약금·중도금·잔금 일정도 함께 비교해 주세요.</p>':'<h2>현장에서 확인할 일상</h2><p>교통편과 주변 환경을 직접 확인하고 기본 제공 품목과 유상 옵션을 구분해 살펴보세요.</p>';$('#detail').showModal()}});
$('#search').addEventListener('submit',e=>{e.preventDefault();applySearch($('#query').value.trim())});$('#map-query').addEventListener('input',e=>{mapQuery=e.target.value.trim();renderMap()});function syncRegionTabs(){document.querySelectorAll('[data-map-region]').forEach(b=>{const on=b.dataset.mapRegion===mapRegion;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)})}document.addEventListener('click',e=>{const b=e.target.closest('[data-map-region]');if(!b)return;if(!b.dataset.mapRegion){mapQuery='';$('#map-query').value=''}mapRegion=mapRegion===b.dataset.mapRegion?'':b.dataset.mapRegion;if(selected){selected=null;$('#map-selection').hidden=true;$('#map-list').hidden=false}renderMap();syncRegionTabs();fitLiveMap()});syncRegionTabs();
$('#registration').addEventListener('submit',e=>{e.preventDefault();$('#form-status').textContent='온라인 접수 연결을 준비 중입니다. 입력 내용은 전송되지 않았습니다. 대표번호 1688-5650으로 문의해 주세요.'});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
function validCoord(c){return c&&Number.isFinite(c.lat)&&Number.isFinite(c.lng)&&c.lat>=-90&&c.lat<=90&&c.lng>=-180&&c.lng<=180}
let liveList=[],clusterZoomHook=null;
const isSmallMap=()=>window.innerWidth<=760;
function liveCoord(p){const c=(window.PORTAL_MAP_CONFIG.locations||{})[p.id];return validCoord(c)?c:null}
function renderLiveMarkers(list){liveList=list;drawLiveClusters()}
function clearLiveMarkers(){liveMarkers.forEach(m=>m.setMap(null));liveMarkers=[]}
function drawLiveClusters(){if(!liveMap)return;clearLiveMarkers();const proj=liveMap.getProjection(),zoom=liveMap.getZoom(),R=isSmallMap()?64:52,groups=[];
for(const p of liveList){const c=liveCoord(p);if(!c)continue;const ll=new naver.maps.LatLng(c.lat,c.lng),px=proj.fromCoordToOffset(ll);
let g=null;if(p.id!==selected&&zoom<17)g=groups.find(g=>!g.locked&&Math.abs(g.px.x-px.x)<R&&Math.abs(g.px.y-px.y)<R);
if(g){g.items.push({p,ll})}else groups.push({px,items:[{p,ll}],locked:p.id===selected})}
for(const g of groups){if(g.items.length===1){const {p,ll}=g.items[0];const m=new naver.maps.Marker({map:liveMap,position:ll,title:p.name,zIndex:p.id===selected?200:100,icon:{content:'<div class="live-marker-wrap">'+markerContent(p)+'</div>',anchor:new naver.maps.Point(0,0)}});naver.maps.Event.addListener(m,'click',()=>{selectProperty(p.id);showLiveInfo(p,ll)});liveMarkers.push(m);continue}
let lat=0,lng=0;g.items.forEach(i=>{lat+=i.ll.lat();lng+=i.ll.lng()});const center=new naver.maps.LatLng(lat/g.items.length,lng/g.items.length),n=g.items.length;
const names=g.items.map(i=>i.p.name).join(', ');
const m=new naver.maps.Marker({map:liveMap,position:center,title:names,zIndex:150,icon:{content:`<div class="live-marker-wrap cluster-wrap"><button type="button" class="map-cluster${n>=10?' big':''}" aria-label="${n}개 현장 묶음: ${esc(names)} — 눌러서 확대"><b>${n}</b><span>곳</span></button></div>`,anchor:new naver.maps.Point(0,0)}});
naver.maps.Event.addListener(m,'click',()=>{const b=new naver.maps.LatLngBounds();g.items.forEach(i=>b.extend(i.ll));const pad=isSmallMap()?50:80;liveMap.fitBounds(b,{top:pad,right:pad,bottom:pad,left:pad});if(liveMap.getZoom()<=zoom)liveMap.setZoom(zoom+2,true)});liveMarkers.push(m)}}
function fitLiveMap(){if(!liveMap)return;const pts=liveList.map(liveCoord).filter(Boolean);if(!pts.length)return;if(pts.length===1){liveMap.setCenter(new naver.maps.LatLng(pts[0].lat,pts[0].lng));liveMap.setZoom(15);return}const b=new naver.maps.LatLngBounds();pts.forEach(c=>b.extend(new naver.maps.LatLng(c.lat,c.lng)));const pad=isSmallMap()?30:60;liveMap.fitBounds(b,{top:pad,right:pad,bottom:pad,left:pad})}
let geocodingStarted=false;
function geocodeMissing(){if(geocodingStarted||!window.naver?.maps?.Service?.geocode)return;geocodingStarted=true;const CK='bunyang-geo-cache-v1';let cache={};try{cache=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch{}const locs=window.PORTAL_MAP_CONFIG.locations=window.PORTAL_MAP_CONFIG.locations||{};const clean=a=>String(a||'').replace(/\s*(외\s*\d+필지|일원)\s*$/,'').replace(/\(.*?\)/g,'').split(',')[0].trim();const todo=[];for(const p of properties){if(!p.address||validCoord(locs[p.id]))continue;const q=clean(p.mapAddress||p.address),c=cache[q];if(validCoord(c))locs[p.id]=c;else todo.push([p,q])}const finish=()=>{renderLiveMarkers(filtered());fitLiveMap();$('#map-caption').textContent=liveMarkers.length?'네이버 지도 · 등록 주소 기준 위치':'네이버 지도 · 현장 위치를 찾지 못했습니다'};if(!todo.length||!naver.maps.Service?.geocode){finish();return}renderLiveMarkers(filtered());fitLiveMap();let left=todo.length;todo.forEach(([p,q])=>naver.maps.Service.geocode({query:q},(st,res)=>{try{const a=st===naver.maps.Service.Status.OK&&res?.v2?.addresses?.[0];if(a){locs[p.id]=cache[q]={lat:Number(a.y),lng:Number(a.x)}}}catch{}if(--left===0){try{localStorage.setItem(CK,JSON.stringify(cache))}catch{}finish()}}))}
function initLiveMap(){if(liveMap)return;if(!window.naver?.maps?.Map)return;$('#naver-map').style.display='block';$('#map-demo').hidden=true;mapStatus('ok','');liveMap=new naver.maps.Map('naver-map',{center:new naver.maps.LatLng(37.52,127.02),zoom:11,zoomControl:true,zoomControlOptions:{style:isSmallMap()?naver.maps.ZoomControlStyle.SMALL:naver.maps.ZoomControlStyle.LARGE,position:isSmallMap()?naver.maps.Position.TOP_LEFT:naver.maps.Position.TOP_LEFT},mapTypeControl:false});document.querySelectorAll('.map-type-toggle').forEach(t=>t.hidden=false);naver.maps.Event.addListener(liveMap,'zoom_changed',()=>{clearTimeout(clusterZoomHook);clusterZoomHook=setTimeout(drawLiveClusters,120)});renderLiveMarkers(filtered());$('#map-caption').textContent='네이버 지도 · 현장 위치 불러오는 중';fitLiveMap();if(naver.maps.Service?.geocode)geocodeMissing();const showMap=()=>{if(location.hash==='#map'){naver.maps.Event.trigger(liveMap,'resize')}};window.addEventListener('hashchange',showMap)}
renderMap();
function mapStatus(state,msg){const box=$('#map-loading');if(!box)return;box.hidden=state==='ok';box.dataset.state=state;box.querySelector('p').textContent=msg;box.querySelector('button').hidden=state!=='fail'}
(function(){const st=$('.map-stage');if(st&&!$('#map-loading')){const d=document.createElement('div');d.id='map-loading';d.className='map-loading';d.innerHTML='<span class="map-spinner" aria-hidden="true"></span><p>지도를 불러오는 중입니다</p><button type="button" hidden>지도 다시 불러오기</button>';st.append(d);d.querySelector('button').addEventListener('click',()=>{mapStatus('loading','지도를 불러오는 중입니다');loadNaverMap(true)})}})();
let mapScriptTries=0,mapReadyTimer=null;
function loadNaverMap(force){const cfg=window.PORTAL_MAP_CONFIG;if(!cfg?.clientId)return;if(liveMap){mapStatus('ok','');return}
mapScriptTries++;document.querySelectorAll('script[data-naver-map]').forEach(x=>x.remove());
const s=document.createElement('script');s.dataset.naverMap='1';s.src='https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId='+encodeURIComponent(cfg.clientId)+'&submodules=geocoder&callback=initBunyangMap'+(mapScriptTries>1?'&_r='+Date.now():'');
s.onload=()=>{if(window.naver?.maps)window.naver.maps.onJSContentLoaded=window.initBunyangMap;initLiveMap()};
s.onerror=()=>{clearInterval(mapReadyTimer);if(mapScriptTries<3)setTimeout(()=>loadNaverMap(),1500);else{mapStatus('fail','지도 연결이 원활하지 않습니다');$('#map-caption').textContent='네이버 지도 연결 실패'}};
document.head.append(s);clearInterval(mapReadyTimer);let checks=0;
mapReadyTimer=setInterval(()=>{initLiveMap();if(liveMap){clearInterval(mapReadyTimer);mapStatus('ok','');return}if(++checks>=40){clearInterval(mapReadyTimer);if(mapScriptTries<3)loadNaverMap();else mapStatus('fail','지도 연결이 지연되고 있습니다')}},200)}
if(window.PORTAL_MAP_CONFIG?.clientId){window.initBunyangMap=()=>{const alreadyInitialized=!!liveMap;initLiveMap();if(alreadyInitialized&&window.naver?.maps?.Service?.geocode)geocodeMissing()};window.navermap_authFailure=()=>{mapStatus('fail','지도 인증을 확인하지 못했습니다');$('#map-caption').textContent='네이버 지도 인증 실패 · 접속 주소를 확인해 주세요'};
  let started=false;
  let observer;
  function startMap(){
    if(started)return;
    started=true;
    observer?.disconnect();
    $('#map-demo').hidden=true;
    $('#naver-map').style.display='block';
    loadNaverMap();
  }
  function startFromMapLink(event){
    const link=event.target.closest('a[href="#map"],a[href="/#map"]');
    if(link && new URL(link.href).pathname===location.pathname)startMap();
  }
  for(const event of ['pointerover','focusin','pointerdown','click']){
    document.addEventListener(event,startFromMapLink);
  }
  window.addEventListener('hashchange',()=>{if(location.hash==='#map')startMap()});
  if(location.hash==='#map')startMap();
  else if('IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))startMap();
    },{rootMargin:'240px 0px'});
    observer.observe($('.map-stage'));
  }
}

// Refresh a locally saved preview periodically, preserving position and entered inquiry data.
(()=>{const key='bunyang-preview-refresh-scroll';try{const saved=sessionStorage.getItem(key);if(saved!==null){sessionStorage.removeItem(key);window.addEventListener('load',()=>requestAnimationFrame(()=>window.scrollTo(0,Number(saved)||0)),{once:true})}}catch{ }function hasInquiry(){return [...document.querySelectorAll('#registration input:not([type=checkbox]),#registration textarea')].some(i=>i.value.trim())||!!document.querySelector('#registration input[type=checkbox]:checked')||!!document.querySelector('#registration select')?.value}setInterval(()=>{if(document.visibilityState!=='visible'||hasInquiry()||document.querySelector('dialog[open]')||/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName||''))return;try{sessionStorage.setItem(key,String(window.scrollY))}catch{ }window.location.reload()},15*60*1000)})();


(()=>{const params=new URLSearchParams(location.search);const id=params.get('property');if(id&&properties.some(p=>p.id===id)){if(location.hash==='#register')$('#property').value=id;else openDetail(id)}})();

document.addEventListener('click',e=>{const d=e.target.closest('dialog.property-page-dialog');if(!d)return;const b=e.target.closest('[data-detail-size]');
 /* 최소화(아래로 내리기) 상태: 막대를 누르면 원래 창으로 복원. 닫기(×)는 그대로 닫힘 */
 if(d.classList.contains('detail-minimized')){if(e.target.closest('.close'))return;e.preventDefault();d.classList.remove('detail-minimized');d.close();d.showModal();d.style.scrollBehavior='auto';d.scrollTop=+d.dataset.keepScroll||0;d.style.scrollBehavior='';return}
 if(!b)return;
 if(b.dataset.detailSize==='compact'){d.classList.remove('detail-expanded');d.querySelector('[data-detail-size="expand"]').setAttribute('aria-pressed','false');d.dataset.keepScroll=d.scrollTop;d.close();d.classList.add('detail-minimized');d.show();return}
 const restore=d.classList.contains('detail-expanded');d.classList.toggle('detail-expanded',!restore);b.setAttribute('aria-pressed',String(!restore));});

(function(){const h=document.querySelector('.portal-header');if(!h)return;const f=()=>h.classList.toggle('is-scrolled',scrollY>10);addEventListener('scroll',f,{passive:true});f()})();

/* 지도 마커 안내창 (2026-10-31): 배지·현장명·분양가·면적·상세 보기 */
let liveInfo=null;
function liveInfoHtml(p){const sizes=Array.isArray(p.sizes)?p.sizes.join(' · '):(p.sizes||'');return `<div class="map-info-card" role="dialog" aria-label="${esc(p.name)} 요약"><button type="button" class="mic-close" data-mic-close aria-label="안내창 닫기" onclick="window.closeLiveInfo&&window.closeLiveInfo();event.stopPropagation();return false">×</button>${p.promotionLabel?`<span class="mic-badge">${esc(p.promotionLabel)}</span>`:''}<strong class="mic-name">${esc(p.name)}</strong>${p.price?`<p class="mic-price">${/^분양가/.test(p.price)?esc(p.price):'분양가 '+esc(p.price)}</p>`:''}${sizes?`<p class="mic-size">${esc(sizes)}</p>`:''}<a class="mic-more" href="${p.detail||'/'+p.id+'/'}">상세 보기 ›</a></div>`}
function showLiveInfo(p,ll){if(!liveMap||!window.naver?.maps?.InfoWindow)return openDetail(p.id);if(!liveInfo){liveInfo=new naver.maps.InfoWindow({content:'',borderWidth:0,backgroundColor:'transparent',disableAnchor:true,pixelOffset:new naver.maps.Point(0,-12)});naver.maps.Event.addListener(liveMap,'click',()=>liveInfo.close())}liveInfo.setContent(liveInfoHtml(p));liveInfo.open(liveMap,ll);setTimeout(()=>{try{const sz=liveMap.getSize();liveMap.panBy(new naver.maps.Point(0,-Math.round(Math.min(sz.height*0.28,170))))}catch(e){}},450)}
window.closeLiveInfo=()=>{if(liveInfo)liveInfo.close()};
document.addEventListener('click',e=>{if(e.target.closest('[data-mic-close]')&&liveInfo){e.preventDefault();liveInfo.close()}else if(e.target.closest('.map-info-card .mic-more')&&liveInfo){liveInfo.close()}});

/* 일반/위성 전환 버튼을 지도 위쪽 바깥으로 (2026-10-31) */
document.addEventListener('click',e=>{const b=e.target.closest('[data-map-type]');if(!b||!liveMap||!window.naver?.maps?.MapTypeId)return;const t=b.dataset.mapType==='satellite'?naver.maps.MapTypeId.HYBRID:naver.maps.MapTypeId.NORMAL;liveMap.setMapTypeId(t);document.querySelectorAll('[data-map-type]').forEach(x=>{const on=x===b||x.dataset.mapType===b.dataset.mapType;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on)})});

const homeRegisterDialog = document.querySelector('#home-register-dialog');
if (homeRegisterDialog) {
  homeRegisterDialog.querySelector('.home-register-close').addEventListener('click', () => homeRegisterDialog.close());
  homeRegisterDialog.addEventListener('click', event => { if (event.target === homeRegisterDialog) homeRegisterDialog.close(); });
  homeRegisterDialog.addEventListener('close', () => { if (location.hash === '#register') history.replaceState(history.state, '', location.pathname + location.search); });
}

;(() => {
  const anchor = document.querySelector('.search-section');
  if (!anchor || !document.querySelector('#featured') || document.querySelector('#visit-picks')) return;
  const slides = [
    ['ph1603','ph1603-building','남부터미널역 가까이','서초동 신축 25평형','공간 구성과 동선을 직접 확인하세요'],
    ['dk','dk','용산역 생활권에서 만나는','도심 속 투룸','거실과 침실이 분리된 공간을 만나보세요'],
    ['riverfront','rf-card','한강을 곁에 둔 김포','2,432세대 푸르지오','단지 배치와 평면도를 살펴보세요'],
    ['insignia','ins-building-full','반포의 일상에 가까이','사평대로 12','인시그니아 반포의 공간을 만나보세요'],
    ['luca831','luca-hero','강남역 생활권을 누리는','나만의 오피스텔','루카831 타입별 구조를 확인하세요']
  ].filter(([id]) => properties.find(p => p.id === id)?.detail);
  if (!slides.length) return;
  const host = document.createElement('div');
  host.id = 'visit-picks';
  host.setAttribute('role','region');
  host.setAttribute('aria-label','추천 모델하우스 방문예약');
  anchor.after(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
  :host{display:block;width:min(1120px,92%);margin:26px auto 0;font-family:inherit;letter-spacing:-.5px}
  *{box-sizing:border-box}
  a{display:flex;align-items:center;position:relative;overflow:hidden;border-radius:18px;height:218px;text-decoration:none;color:#fff;background:linear-gradient(110deg,#193559,#101f38 70%,#234263);box-shadow:0 10px 24px #1128441c}
  a:after{content:'';position:absolute;right:-72px;top:-94px;width:370px;height:370px;border-radius:50%;border:1px solid #efca8429;box-shadow:0 0 0 16px #e8c6820a,0 0 0 34px #e8c68209,0 0 0 54px #e8c68208;pointer-events:none}
  picture{width:36%;height:100%;flex:none;position:relative;overflow:hidden;display:flex}
  picture:before{content:'';position:absolute;inset:-20px;background:var(--image) center/cover;filter:blur(14px);opacity:.55}
  img{position:relative;object-fit:contain;width:100%;height:100%}
  .room{display:none}
  .ph img:first-child{width:142px}
  .ph .room{display:block;width:calc(100% - 142px);object-fit:cover}
  section{padding:0 34px;flex:1;z-index:1}
  small{font-size:14px;font-weight:600;color:#f4cf90}
  b{display:block;font-size:clamp(23px,2.4vw,31px);margin:7px 0;line-height:1.28;letter-spacing:-1.4px}
  p{font-size:15px;color:#dce6f1;margin:0}
  span{display:flex;align-items:center;gap:9px;border-radius:99px;background:#f7d596;color:#122643;padding:15px 25px;font-size:17px;font-weight:700;margin-right:34px;z-index:1}
  a:hover span{background:#fff1cd}
  nav{display:flex;justify-content:center;align-items:center;margin:6px auto;gap:2px}
  button{font:20px Arial;cursor:pointer;background:transparent;border:none;color:#243951;width:36px;height:36px;padding:0}
  .dot{width:20px;display:grid;place-items:center}
  .dot:before{content:'';width:8px;height:8px;border-radius:10px;background:#c7d0db}
  [aria-current=true]{width:28px}
  [aria-current=true]:before{width:24px;background:#842944}
  #pause{font-size:14px}
  @media(max-width:920px){a{display:grid;grid-template-columns:36% 1fr;grid-template-rows:auto auto;height:190px}picture{grid-row:1/3;width:100%}section{padding:0 14px;align-self:end}span{justify-self:start;align-self:start;font-size:14px;padding:9px 17px;margin:10px 0 0 14px}small,p{font-size:12px}b{font-size:21px}}
  @media(max-width:640px){:host{margin-top:16px}a{height:184px;grid-template-columns:34% 1fr;border-radius:13px}.ph img:first-child{width:100%}.ph .room{display:none}section{padding:0 10px}b{font-size:clamp(15px,4.7vw,21px);letter-spacing:-.9px}small,p{font-size:11px}span{margin-left:10px;font-size:13px}a:after{right:-250px}p{line-height:1.4}}
  </style><a><picture><img alt=""><img class="room" alt="서초 PH1603 실내" src="/outputs/portal/assets/ph1603-interior-01.jpg"></picture><section><small></small><b></b><p></p></section><span>자세히보기<svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2L8 6L4 10"/></svg></span></a><nav aria-label="배너 넘기기"></nav>`;
  const el = s => root.querySelector(s);
  let index=0,timer,playing=true;
  function schedule(){
    clearTimeout(timer);
    if(playing && !document.hidden && root.activeElement!==el('a')) timer=setTimeout(()=>show(index+1),5000);
  }
  function button(label,text,action){
    const btn=document.createElement('button');
    btn.type='button';btn.setAttribute('aria-label',label);btn.textContent=text;
    btn.onclick=action;el('nav').append(btn);return btn;
  }
  button('이전 현장','‹',()=>show(index-1));
  const dots=slides.map(([id],k)=>{
    const dot=button(properties.find(p=>p.id===id).name,'',()=>show(k));
    dot.className='dot';return dot;
  });
  button('다음 현장','›',()=>show(index+1));
  const pause=button('자동 전환 일시정지','Ⅱ',()=>{
    playing=!playing;pause.textContent=playing?'Ⅱ':'▶';
    pause.setAttribute('aria-label',playing?'자동 전환 일시정지':'자동 전환 재생');schedule();
  });
  pause.id='pause';
  function show(k){
    index=(k+slides.length)%slides.length;
    const [id,file,line1,line2,detail]=slides[index], site=properties.find(p=>p.id===id);
    el('a').href=site.detail;
    el('picture').className=id==='ph1603'?'ph':'';
    el('img').src='/outputs/portal/assets/'+file+'.jpg';
    el('picture').style.setProperty('--image','url("'+el('img').src+'")');
    el('small').textContent=site.area+'  |  '+site.name;
    el('b').replaceChildren(line1,document.createElement('br'),line2);
    el('p').textContent=detail;
    dots.forEach((dot,n)=>dot.setAttribute('aria-current',String(index===n)));
    schedule();
  }
  document.addEventListener('visibilitychange',schedule);
  el('a').onfocus=()=>clearTimeout(timer);el('a').onblur=()=>setTimeout(schedule,0);
  show(0);
})();
