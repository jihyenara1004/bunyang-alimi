(function(){const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const awaitingApproval=false;const endpoint='https://hook.eu1.make.com/p78rn0bgk2ntskkyku8vcekqrps82pgd';const privacy=`<details class="privacy-details"><summary>개인정보 수집·이용 안내</summary><p>수집·이용 주체: 태양D&amp;C (사업자등록번호 102-16-51882 · 문의 1688-5650)<br>수집 항목: 관심 현장명, 이름, 연락처<br>이용 목적: 선택한 현장의 분양 상담 및 접수 안내<br>보유·이용기간: 상담 목적 달성 시까지 (접수일로부터 최대 1년), 동의 철회 요청 시 지체 없이 파기<br>접수 알림 전송: 자동화 서비스(Make)와 카카오 알림톡 발송 서비스(SOLAPI)를 이용해 담당자에게 전달됩니다.<br>동의를 거부하실 수 있으며, 거부 시 온라인 접수가 제한됩니다. 전화 상담(1688-5650)은 이용하실 수 있습니다.</p></details><label class="check lead-consent"><input type="checkbox" name="consent" required> 개인정보 수집·이용에 동의합니다. (필수)</label>`;function form(p){return `<form class="gd-interest-form" data-lead-property="${E(p.id)}"><label>현장명<input name="propertyName" value="${E(p.name)}" readonly></label><div class="gd-fields"><label>이름 <span>*</span><input name="name" autocomplete="name" placeholder="성함을 입력해 주세요" maxlength="30" required></label><label>연락처 <span>*</span><input name="phone" type="tel" autocomplete="tel" placeholder="010-0000-0000" maxlength="20" required></label></div>${privacy}<button type="submit">관심고객등록</button><p role="status" aria-live="polite" class="gd-form-status">${awaitingApproval?'온라인 접수 시험 운영 중 · 상담 1688-5650':''}</p></form>`}const prev=window.renderProperty;window.renderProperty=function(p,opts={}){return prev(p,opts).replace(/<form class="gd-interest-form">[\s\S]*?<\/form>/,form(p))};const main=document.getElementById('registration');if(main){const field=main.querySelector('[name=message]');if(field)field.closest('label').remove();const select=main.querySelector('[name=property]');if(select){select.required=true;select.closest('label').firstChild.textContent='현장명 ';}const d=main.querySelector('.privacy-details');if(d)d.outerHTML=privacy;const old=main.querySelectorAll('.check');if(old.length>1)old[old.length-1].remove();const note=main.querySelector('.contact-note');if(note)note.textContent=awaitingApproval?'온라인 접수 시험 운영 중 · 상담 1688-5650':'접수 후 담당자가 확인하여 연락드립니다 · 상담 1688-5650';const intro=document.querySelector('.registration-heading>p:last-child');if(intro)intro.textContent='현장을 선택하고 성함과 연락처를 남겨주세요.';}

// 광고 링크로 유입된 GD메트로 문의만 구분하며, 같은 탭에서는 새로고침 후에도 유지한다.
const gdAttributionKey='bunyang-alimi:gdmetro:demandgen';
let gdDemandGen=false;
try{
 const params=new URLSearchParams(window.location.search);
 const campaign=params.get('utm_campaign');
 const hasAttribution=['utm_source','utm_medium','utm_campaign'].some(key=>params.has(key));
 if(hasAttribution){
  gdDemandGen=params.get('utm_source')==='google'&&params.get('utm_medium')==='cpc'&&campaign==='gdmetro_demandgen';
  try{if(gdDemandGen)window.sessionStorage.setItem(gdAttributionKey,'1');else window.sessionStorage.removeItem(gdAttributionKey);}catch{}
 }else{try{gdDemandGen=window.sessionStorage.getItem(gdAttributionKey)==='1';}catch{}}
}catch{}
const leadSource=id=>id==='gdmetro'&&gdDemandGen?'구글 디맨드젠 광고':'분양알리미 홈페이지';

const sending=new WeakSet();document.addEventListener('submit',async e=>{const f=e.target;if(!f.matches('.gd-interest-form,#registration'))return;e.preventDefault();e.stopImmediatePropagation();if(sending.has(f)||!f.reportValidity())return;const status=f.querySelector('[role=status]');const set=s=>{if(status)status.textContent=s};const field=n=>f.querySelector('[name="'+n+'"]');let propertyName=field('propertyName')?.value||'';const id=f.dataset.leadProperty||field('property')?.value;const p=(window.PORTAL_PROPERTIES||[]).find(x=>x.id===id);if(p)propertyName=p.name;if(!propertyName){set('현장명을 선택해 주세요.');return}const name=(field('name')?.value||'').trim(),phone=(field('phone')?.value||'').replace(/[^0-9]/g,'');if(!name||name.length>30){set('성함을 입력해 주세요.');return}if(!/^0[0-9]{8,10}$/.test(phone)){set('연락처를 확인해 주세요. 예: 010-0000-0000');field('phone')?.focus();return}if(!field('consent')?.checked){set('개인정보 수집·이용에 동의해 주세요.');return}const button=f.querySelector('button[type=submit]');sending.add(f);button.disabled=true;button.textContent='전송 중…';set('접수 요청을 전송하고 있습니다.');try{const response=await fetch(endpoint,{method:'POST',body:new URLSearchParams({propertyName,name,phone,submittedAt:new Date().toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}),source:leadSource(id)}),signal:AbortSignal.timeout(20000),credentials:'omit',referrerPolicy:'no-referrer'});if(!response.ok)throw Error('http');try{document.dispatchEvent(new CustomEvent('ba:accepted',{detail:id}))}catch(_){}if(id==='gdmetro'&&typeof window.gtag==='function'){try{window.gtag('event','conversion',{send_to:'AW-11126873407/p82-CNym67MdEL-62rkp'});}catch(trackingError){/* 접수 성공은 측정 오류와 무관하게 유지 */}}set(awaitingApproval?'접수 요청이 전송되었습니다. 현재 온라인 접수는 시험 운영 중입니다.':'접수 요청이 전송되었습니다. 확인 후 연락드리겠습니다. 급한 문의는 1688-5650으로 연락 주세요.');f.reset();if(field('propertyName'))field('propertyName').value=propertyName;}catch{try{document.dispatchEvent(new CustomEvent('ba:unconfirmed'))}catch(_){}set('전송 결과를 확인하지 못했습니다. 반복 등록하기 전에 1688-5650으로 문의해 주세요.');}finally{sending.delete(f);button.disabled=false;button.textContent='관심고객등록';}},true);

// 개별 현장의 문의 버튼은 해당 페이지의 관심고객 접수로 연결한다.
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-register]');
 if(!button||!document.body.classList.contains('standalone-property'))return;
 const form=document.querySelector('.gd-interest-form[data-lead-property]');
 const section=form?.closest('[id]');
 if(!section)return;
 e.preventDefault();
 e.stopImmediatePropagation();
 if(typeof window.gdScrollToSection==='function')window.gdScrollToSection(section);
 else section.scrollIntoView({behavior:'smooth',block:'start'});
},true);

const viewport=window.visualViewport;
if(viewport&&matchMedia('(max-width: 760px), (pointer: coarse)').matches){
 const root=document.documentElement;
 const style=document.createElement('style');
 style.textContent='.lead-keyboard-open .mobile-cta,.lead-keyboard-open .kakao-channel-shortcut{visibility:hidden}.lead-keyboard-open .gd-interest-form,.lead-keyboard-open #registration{padding-bottom:max(24px,var(--lead-keyboard-inset))}';
 document.head.append(style);
 let frame,restingHeight=viewport.height;
 const syncLeadField=()=>{
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   const field=document.activeElement;
   const editing=field?.matches('input:not([readonly]):not([type=checkbox]),textarea')&&field.closest('.gd-interest-form,#registration');
   if(!editing){
    root.classList.remove('lead-keyboard-open');
    restingHeight=Math.max(restingHeight,viewport.height);
    return;
   }
   const inset=Math.max(restingHeight,window.innerHeight)-viewport.height;
   const keyboardOpen=inset>100;
   root.classList.toggle('lead-keyboard-open',keyboardOpen);
   root.style.setProperty('--lead-keyboard-inset',Math.max(0,inset)+'px');
   if(!keyboardOpen)return;
   const bounds=field.getBoundingClientRect();
   const top=viewport.offsetTop;
   const bottom=top+viewport.height;
   if(bounds.top>=top+24&&bounds.bottom<=bottom-24)return;
   field.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
   const positioned=field.getBoundingClientRect();
   if(positioned.top<top+24||positioned.bottom>bottom-24){
    const delta=positioned.top+positioned.height/2-(top+viewport.height/2);
    window.scrollBy({top:delta,behavior:'instant'});
   }
  });
 };
 document.addEventListener('focusin',syncLeadField);
 document.addEventListener('focusout',syncLeadField);
 viewport.addEventListener('resize',syncLeadField);
 window.addEventListener('orientationchange',()=>{restingHeight=viewport.height;syncLeadField()});
}
})();

// BEGIN GENERATED SHARED QUICK ACTIONS
/* Shared quick actions: PC menu approved 2026-12-03; mobile TOP hidden and Kakao moved only. */
(function(){
 'use strict';
 if(location.pathname.indexOf('/previews/')===0)return;
 const css=`#shared-quick-actions{display:none}
 @media(min-width:768px){
 .gd-floating-actions,.kakao-channel-shortcut,.mobile-cta{display:none!important}
 #shared-quick-actions{position:fixed;right:20px;top:50%;transform:translateY(-50%);z-index:1100;width:82px;overflow:hidden;border-radius:18px;background:#282b2f;box-shadow:0 5px 18px #0003;display:flex;flex-direction:column;max-height:calc(100dvh - 32px);overflow-y:auto}
 #shared-quick-actions a,#shared-quick-actions button{appearance:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:74px;width:100%;padding:13px 3px;background:none;border:0;border-radius:0;color:white;text-decoration:none;text-align:center;font:700 12px/1.25 Arial,sans-serif;cursor:pointer;box-sizing:border-box}
 #shared-quick-actions>*+*{border-top:1px solid #ffffff24!important}
 #shared-quick-actions a:hover,#shared-quick-actions button:hover{background:#373a3e}
 #shared-quick-actions svg{width:20px;height:20px;flex:none}
 #shared-quick-actions .quick-kakao svg{width:26px;height:26px}
 #shared-quick-actions .quick-top svg{width:14px;height:14px}
 #shared-quick-actions .quick-top{min-height:63px;gap:5px}
 #shared-quick-actions .quick-phone span{white-space:nowrap;font-size:12px}
 #shared-quick-actions :focus-visible{outline:2px solid #fee500;outline-offset:-4px}
 .lead-keyboard-open #shared-quick-actions{visibility:hidden}
 }
 @media(max-width:767px){
 .gd-footer-top{display:none!important}
 .kakao-channel-shortcut{position:fixed!important;inset:auto 12px calc(76px + env(safe-area-inset-bottom)) auto!important;transform:none!important}
 }
 @media print{#shared-quick-actions{display:none!important}}`;
 if(!document.getElementById('shared-quick-actions-style')){const style=document.createElement('style');style.id='shared-quick-actions-style';style.textContent=css;document.head.append(style);}
 function contactTarget(){
  const inline=document.getElementById('gd-inline-interest');if(inline)return inline;
  const form=[...document.querySelectorAll('.gd-interest-form,#registration,#leadForm')].find(el=>el.getClientRects().length&&!el.closest('dialog:not([open])'));
  return form?.closest('section[id]')||form?.closest('[id]')||form||document.getElementById('register');
 }
 function mount(){
  if(document.getElementById('shared-quick-actions'))return;
  const existing=[...document.querySelectorAll('a[href]')].find(a=>/^https:\/\/pf\.kakao\.com\//.test(a.href));
  const nav=document.createElement('aside');nav.id='shared-quick-actions';nav.setAttribute('aria-label','빠른 메뉴');
  nav.innerHTML='<button class="quick-register" type="button" aria-label="관심고객등록"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 12h8m-8 4h6" stroke="#282b2f" stroke-width="1.6"/></svg><span>관심고객<br>등록</span></button><a class="quick-phone" href="tel:16885650" aria-label="대표번호 1688-5650 전화하기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg><span>1688-5650</span></a><a class="quick-kakao" target="_blank" rel="noopener" aria-label="카카오톡 문의하기"><svg viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="9" fill="#fee500"/><path d="M14 6.3c-4.8 0-8.7 3-8.7 6.6 0 2.4 1.7 4.5 4.2 5.6l-.9 3.1 3.7-2.5 1.7.2c4.8 0 8.7-2.9 8.7-6.5S18.8 6.3 14 6.3Z" fill="#282b2f"/></svg><span>카카오톡</span></a><button class="quick-top" type="button" aria-label="맨 위로"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m10 3 7 7h-4v7H7v-7H3z"/></svg><span>TOP</span></button>';
  nav.querySelector('.quick-kakao').href=existing?.href||'https://pf.kakao.com/_ERxkFX/chat';
  nav.querySelector('.quick-register').addEventListener('click',()=>{
   const homeDialog=document.getElementById('home-register-dialog');
   if(homeDialog){const trigger=document.querySelector('button[data-register=""]');if(trigger)trigger.click();else if(!homeDialog.open)homeDialog.showModal();return;}
   const target=contactTarget();
   if(!target){location.assign('https://bunyang-alimi.com/#register');return;}
   const motion=matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
   if(typeof window.gdScrollToSection==='function')window.gdScrollToSection(target);
   else{const header=document.querySelector('.gd-header,.standalone-header,header');const offset=header?.getBoundingClientRect().height||0;window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset-16),behavior:motion});}
  });
  nav.querySelector('.quick-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
  document.body.append(nav);
 }
 const desktop=matchMedia('(min-width:768px)');
 function sync(){if(desktop.matches)mount();else document.getElementById('shared-quick-actions')?.remove();}
 desktop.addEventListener('change',sync);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
})();
// END GENERATED SHARED QUICK ACTIONS

// BEGIN GENERATED BORAWARE PROTECTION
/* boraware-restore-k390: shared protection for bunyang-alimi sites. */
(function () {
  if (!/(^|\.)bunyang-alimi\.com$/i.test(location.hostname)) return;
  if (document.querySelector('script[src*="script.boraware.kr/protect_script"]')) return;
  window.protect_id = 'k390';
  var style = document.createElement('style');
  style.textContent = '#bora-message-check{position:fixed!important;left:12px!important;right:auto!important;top:96px!important;bottom:auto!important;z-index:1090!important;}';
  document.head.appendChild(style);
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://script.boraware.kr/protect_script_v2.js';
  document.head.appendChild(script);
})();
// END GENERATED BORAWARE PROTECTION

/* BA analytics: only after visitor choice. No form values, full referrers or free text. */
;(function(){
'use strict';
var host=location.hostname.toLowerCase(), base='bunyang-alimi.com', ph='xn--ph1603-v05zv11e.org';
var org=host===ph||host==='www.'+ph;
if(window.__baChoice || (!org && host!==base && !host.endsWith('.'+base)))return;
var root=org?ph:base, id='G-3XWYZVXQZH', consent='ba_stats_v1', enabled=false, loaded=false;
var domain='; Domain='+root+'; Path=/; SameSite=Lax; Secure', formStarts=new WeakSet();
function choice(){try{return (document.cookie.match(/(?:^|; *)ba_stats_v1=(yes|no)(?:;|$)/)||[])[1]}catch(e){return undefined}}
function validSlug(x){return /^[a-z][a-z0-9-]{0,38}$/.test(x||'')?x:''}
var query=new URLSearchParams(location.search), site=org?'seocho-ph1603':host===base||host==='www.'+base?(validSlug(query.get('site'))||validSlug(location.pathname.split('/')[1])||'home'):host.split('.')[0];
var safePath=/^\/(?:[a-z0-9_-]+\/)*(?:[a-z0-9_-]+\.html)?$/i.test(location.pathname)?location.pathname:'/';
var page=location.origin+safePath, ref='';
try{var r=new URL(document.referrer); if(/^https?:$/.test(r.protocol))ref=r.origin+'/'}catch(e){}
var opts={send_page_view:false,page_location:page,page_referrer:ref,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,ignore_referrer:false};
var naver=['n_ad_group','n_ad','n_media','n_keyword_id','n_campaign_type'].some(function(k){return query.has(k)});
if(naver){
 opts.campaign_source='naver';opts.campaign_medium='cpc';
 opts.campaign_name=site;
 var media=query.get('n_media')||'', kw=query.get('n_keyword_id')||'';
 if(/^\d{1,12}$/.test(media))opts.campaign_content='media_'+media;
 // Only fixed public property labels can become terms. Never forward raw search text.
 var term=(query.get('n_query')||'').replace(/\s/g,'').toUpperCase();
 var labels='PH1603 서초PH1603 PH1603서초 GD메트로타워 지디메트로타워 지디메트로 서초아트팰리스 롯데캐슬아트팰리스 서초롯데캐슬아트팰리스 VL르웨스트 마곡르웨스트 마곡르웨스트실버타운 마곡실버타운 실버타운 마곡롯데캐슬르웨스트 시니어레지던스 선유리버그로브 선유도리버그로브 별내자이더스타 별내자이더스타이그제큐티브 별내자이 DK밸리뷰용산 디케이밸리뷰용산 계양신도시카이브유보라 계양카이브유보라 고촌센트럴자이 더샵분당하이스트 분당더샵하이스트 더샵퍼스트월드서울 상봉더샵퍼스트월드 브라운스톤목동 목동브라운스톤 브라이튼여의도 사우역지엔하임 산곡역자이힐스테이트 산곡역자이힐스테이트하늘채 상동역롯데캐슬시그니처 시티오씨엘9단지 덕계역신영지웰엘리움 엘리프시흥더프라임 엘리프시흥 오남서희스타힐스 오남역서희스타힐스 운정아이파크포레스트 원종역중앙하이츠 원종중앙하이츠 의정부역펠리스타워 제일풍경채광주포에듀 중화역라온프라이빗 중화역라온프라이빗센트로 천안삼거리공원벽산블루밍 청라아크원푸르지오 하남성원상떼빌 하남시청역성원상떼빌 한강푸르지오리버프론트 한강푸르지오리버프런트 향남역그로브스위첸 화서역호수공원아너스빌 화서역아너스빌 화성향남롯데캐슬시그니처 향남롯데캐슬시그니처 회천중앙역파라곤 힐스테이트수원파크포레 루카831 LUCA831 씨엘스톤 힐스테이트더그리드 인시그니아반포'.split(' '), suffixes=' 분양 분양가 분양조건 모델하우스 평면도 위치 가격 청약 아파트 오피스텔 입주'.split(' ');
 var approved=term && labels.some(function(label){
  return suffixes.some(function(suffix){return term===label+suffix});
 });
 if(approved)opts.campaign_term=term;
 else if(/^nkw-[a-z0-9-]{3,55}$/i.test(kw))opts.campaign_term=kw;
 // A sanitized landing URL also exposes the campaign in standard GA reports.
 var tags=new URLSearchParams({utm_source:'naver',utm_medium:'cpc',utm_campaign:site});
 if(opts.campaign_content)tags.set('utm_content',opts.campaign_content);
 if(opts.campaign_term)tags.set('utm_term',opts.campaign_term);
 page=opts.page_location=page+'?'+tags.toString();
}else{
 var src=(query.get('utm_source')||'').toLowerCase(), medium=(query.get('utm_medium')||'').toLowerCase();
 if(/^(naver|google|daum|kakao|blog|bing|facebook|instagram|meta|ig|fb|chatgpt\.com|chatgpt|youtube|perplexity\.ai)$/.test(src)){
  opts.campaign_source=src;
  opts.campaign_medium=/^(cpc|ppc|paid_social|social|paid|organic|referral|display|email|banner|video|cpm)$/.test(medium)?medium:'referral';
  opts.campaign_name=site;
 }else if(query.has('gclid')||query.has('gbraid')||query.has('wbraid')){
  opts.campaign_source='google';opts.campaign_medium='cpc';opts.campaign_name=site;
 }
}
function send(name,target,placement){
 if(!enabled||choice()!=='yes'||typeof window.gtag!=='function')return;
 var obj={send_to:id,page_location:page,page_referrer:ref,site_id:validSlug(target)||site};
 if(placement)obj.link_id=placement;
 window.gtag('event',name,obj);
}
function activate(){
 if(enabled||choice()!=='yes')return;
 enabled=true;window['ga-disable-'+id]=false;
 if(!loaded){
  loaded=true;window.dataLayer=window.dataLayer||[];
  if(typeof window.gtag!=='function'){
   window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());
  }
  if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){
   var t=document.createElement('script');t.async=true;t.referrerPolicy='origin';t.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(t);
  }
  window.gtag('config',id,opts);
 }
 send('page_view');
}
function setChoice(yes){
 document.cookie=consent+'='+(yes?'yes':'no')+'; Max-Age=15552000'+domain;
 if(yes)activate();
 else{
  enabled=false;window['ga-disable-'+id]=true;
  ['_ga','_ga_'+id.slice(2)].forEach(function(k){document.cookie=k+'=; Max-Age=0'+domain;document.cookie=k+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'});
 }
 box.remove();
}
function ask(){
 if(document.getElementById('ba-stats'))return;
 document.body.appendChild(box);
}
var box=document.createElement('aside');
box.id='ba-stats';box.setAttribute('aria-label','방문 분석 선택');
box.style.cssText='position:fixed;bottom:max(80px,calc(72px + env(safe-area-inset-bottom)));left:50%;transform:translateX(-50%);width:min(440px,calc(100vw - 32px));max-height:60vh;overflow:auto;box-sizing:border-box;padding:14px 16px;background:white;color:#162943;font:14px/1.5 system-ui,sans-serif;letter-spacing:-.25px;word-break:keep-all;border:1px solid #ccd8ea;border-radius:14px;box-shadow:0 5px 24px #112a4a24;z-index:1100;text-align:left';
box.innerHTML='<strong>방문 분석 쿠키를 허용하시겠어요?</strong><div style="font-size:13px;margin:4px 0 10px">Google 애널리틱스로 유입 경로와 상담 버튼 이용을 분석합니다. 거부해도 상담할 수 있습니다. <a href="https://bunyang-alimi.com/privacy/#analytics" target="_blank" rel="noopener noreferrer" style="color:#184593;text-decoration:underline">자세히</a></div><div style="display:flex;gap:8px"></div>';
['거부','허용'].forEach(function(label,i){
 var button=document.createElement('button');button.type='button';button.textContent=label;
 button.style.cssText='flex:1;min-height:38px;font:600 14px system-ui;border:1px solid #b3c7df;background:#f3f7ff;color:#173e80;border-radius:8px;cursor:pointer;padding:6px';
 button.onclick=function(){setChoice(i===1)};box.lastElementChild.appendChild(button);
});
window.__baChoice=ask;
function start(){
 var footer=document.querySelector('footer')||document.body;
 var b=document.createElement('button');b.type='button';b.textContent='방문 분석 설정';b.style.cssText='background:transparent;color:inherit;text-decoration:underline;cursor:pointer;border:0;font:inherit;font-size:13px;padding:8px 4px';b.onclick=ask;footer.appendChild(b);
 // Open settings only from the footer, never on arrival.
 if(choice()==='yes')activate();
}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a,button');if(!a)return;
 var href=a.getAttribute('href')||'';
 if(/^tel:/i.test(href)){
  var placement=a.closest('header')?'header':a.closest('.dock,.mobile-cta,#shared-quick-actions,.gd-floating-actions')?'quick':a.closest('footer')?'footer':'content';
  send('phone_click',null,placement);
 }
 else if(/^https?:\/\/(?:pf|open|talk|channel)\.kakao\.com\//i.test(href)||a.matches('.quick-kakao,.kakao-channel-shortcut'))send('kakao_click');
 else if(a.matches('[data-register],.quick-register,[href="#leadForm"],[href="#register"],[href="#contact-form"]'))send('consult_open');
},true);
document.addEventListener('focusin',function(e){
 var f=e.target.form;
 if(enabled&&f&&f.matches('.gd-interest-form,#registration,#leadForm')&&!formStarts.has(f)){
  formStarts.add(f);send('consult_start',f.dataset.leadProperty);
 }
},true);
document.addEventListener('ba:accepted',function(e){send('generate_lead',e.detail)});
document.addEventListener('ba:unconfirmed',function(){send('consult_unconfirmed')});
window.addEventListener('pageshow',function(){if(choice()==='no'){enabled=false;window['ga-disable-'+id]=true;box.remove()}else if(choice()==='yes'){box.remove();activate()}});
if(org){var more=box.querySelector('a');more.href='#privacy';more.removeAttribute('target');more.onclick=function(e){e.preventDefault();var button=document.querySelector('[data-open="privacy"]');if(button){box.remove();button.click();var modal=document.getElementById('privacy');if(modal)modal.addEventListener('click',function(ev){if(!choice()&&(ev.target===modal||ev.target.closest('[data-close]')))ask()})}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
