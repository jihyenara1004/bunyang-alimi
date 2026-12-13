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

;(()=>{
 const root=document.querySelector('.property-detail');
 if(!root)return;
 const style=document.createElement('style');
 style.textContent=`
 body .property-detail .edition{scroll-margin-top:100px!important;box-sizing:border-box!important;padding-block:50px!important;width:100%!important;max-width:1040px!important;margin-inline:auto!important}
 body .property-detail section.edition>.edition-tag{display:block!important;color:#2052ac!important;font:800 14px/1.45 system-ui,sans-serif!important;letter-spacing:1.2px!important;text-align:left!important;margin:0 0 10px!important}
 body .property-detail section.edition>h2{display:block!important;font-size:40px!important;line-height:1.25!important;letter-spacing:-.045em!important;font-weight:800!important;color:#25384f!important;text-align:left!important;margin:0 0 32px!important}
 body .property-detail section.edition>h2:before,body .property-detail section.edition>h2:after,body .property-detail section.edition>.edition-tag:before{content:none!important}
 body .property-detail section.edition{background:#fff!important;color:#24374d!important}
 body .property-detail .gd-header nav button{font-size:16px!important;color:#17283e!important}
 body .property-detail .edition img{max-width:100%;cursor:zoom-in}
 body .property-detail .edition img:not([class]){border-radius:9px}
 .photo-view{position:fixed;inset:0;background:#101927ed;width:100vw;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:0;color:white}
 .photo-view[open]{display:flex;flex-direction:column}
 .photo-view::backdrop{background:#10192799}
 .photo-view div{display:flex;align-items:center;justify-content:center;gap:22px;padding:12px}
 .photo-view button{font-size:16px;background:transparent;border:1px solid #ffffff90;color:white;border-radius:8px;padding:9px 16px;cursor:pointer}
 .photo-view img{object-fit:contain;width:100%;min-height:0;flex:1;touch-action:pinch-zoom;cursor:zoom-out}
 html:has(.photo-view[open]){overflow:hidden}
 @media(max-width:760px){
 body .property-detail section.edition{padding-block:32px!important;padding-inline:18px!important}
 body .property-detail section.edition>h2{font-size:30px!important;margin-bottom:22px!important}
 body .property-detail section.edition>.edition-tag{font-size:12px!important}
 body .property-detail .gd-header nav button{font-size:14px!important}
 }`;
 document.head.append(style);
 const labels={overview:['PROJECT OVERVIEW','사업개요'],sales:['SALES CONDITIONS','분양조건'],location:['LOCATION','입지환경'],premium:['PREMIUM','프리미엄'],community:['SITE PLAN','커뮤니티'],gallery:['GALLERY','조감도·투시도'],interior:['INTERIOR','내부사진'],types:['RESIDENCE','평면안내'],sources:['REFERENCE','현장 안내자료'],interest:['CONTACT','관심고객 등록']};
 const sections={};
 for(const el of root.querySelectorAll('section[id]')){
  const key=el.id.split('-')[0];if(Object.hasOwn(labels,key)&&el.querySelector(':scope>h2'))sections[key]=el;
 }
 if(!sections.location){
  const orphan=[...root.querySelectorAll('p.eyebrow')].find(x=>x.textContent.trim()==='LOCATION');
  if(orphan&&orphan.nextElementSibling?.matches('h2')){
   const box=document.createElement('section');box.className='property-section';box.id='location-ph1603';
   orphan.before(box);
   while(box.nextElementSibling&&!box.nextElementSibling.matches('section,footer,script'))box.append(box.nextElementSibling);
   sections.location=box;
  }
 }
 
 if(sections.overview&&!sections.sales){
  const sales=document.createElement('section');sales.className='property-section';sales.id=sections.overview.id.replace('overview-','sales-');
  sales.innerHTML='<h2></h2><p></p>';const terms=[...sections.overview.querySelectorAll('dt')].filter(dt=>/분양가|입소보증금|계약·입주/.test(dt.textContent)).map(dt=>dt.nextElementSibling?.textContent.trim()); sales.lastChild.textContent=[...terms,'현재 공급 여부와 호실별 계약 조건은 1688-5650으로 문의해 주세요.'].filter(Boolean).join(' · ');
  sections.overview.after(sales);sections.sales=sales;
 }
 const nav=root.querySelector('.gd-header nav');
 if(nav&&sections.sales&&!nav.querySelector('[data-detail-section^="sales-"]')){
  const btn=document.createElement('button');btn.type='button';btn.dataset.detailSection=sections.sales.id;btn.textContent='분양조건';
  btn.onclick=()=>sections.sales.scrollIntoView();nav.append(btn);
 }
 const order=Object.keys(labels).filter(k=>sections[k]);
 let prev=null;
 for(const key of order){
  const el=sections[key],title=el.querySelector(':scope>h2');
  if(prev&&prev.parentElement===el.parentElement&&key!=='interest')prev.after(el);
  prev=el;
  const tag=el.querySelector(':scope>.eyebrow')||document.createElement('p');
  tag.className='edition-tag';tag.textContent=String(order.indexOf(key)+1).padStart(2,'0')+' / '+labels[key][0];
  title.before(tag);title.textContent=labels[key][1];el.classList.add('edition');
  const menu=nav?.querySelector('[data-detail-section="'+el.id+'"]');
  if(menu){menu.textContent=key==='interest'?'관심고객':labels[key][1];nav.append(menu)}
 }
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walk.nextNode()){
  const t=walk.currentNode;if(t.parentElement.closest('script,style,svg,textarea'))continue;
  if(/[\p{Extended_Pictographic}\uFE0F]/u.test(t.data))t.data=t.data.replace(/(?![©®™])\p{Extended_Pictographic}|[\uFE0F\u200D]/gu,'');
 }
 const dialog=document.createElement('dialog');dialog.className='photo-view';dialog.setAttribute('aria-label','사진 확대');
 dialog.innerHTML='<div><button type="button" title="확대 전 위치로 돌아가기">원본 열기</button><button type="button">닫기</button></div><img alt="">';
 document.body.append(dialog);
 let anchor,top,left;
 const close=()=>{if(dialog.open)dialog.close()};
 dialog.onclick=close;
 dialog.onclose=()=>{anchor?.focus({preventScroll:true});window.scrollTo({top,left,behavior:'instant'});dialog.querySelector('img').removeAttribute('src')};
 function open(e){
  const img=e.target.closest('section img');if(!img||img.closest('button,form,nav,.gd-more-cards')||!img.src)return;
  const link=img.closest('a');
  if(link&&!/\.(jpe?g|png|webp|avif|gif)([?#]|$)/i.test(link.href))return;
  e.preventDefault();e.stopImmediatePropagation();anchor=link||img;top=window.scrollY;left=window.scrollX;
  const full=dialog.querySelector('img');full.alt=img.alt;full.src=link?.href||img.currentSrc||img.src;dialog.showModal()
 }
 root.addEventListener('click',open,true);
 root.querySelectorAll('section img').forEach(img=>{if(!img.closest('a,button,form,nav,.gd-more-cards')){
  img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'사진')+' 확대');
  img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')open(e)})
 }});
})();



;document.querySelectorAll('.detail-popup-layer[data-popup-layer]').forEach(layer=>layer.remove());
