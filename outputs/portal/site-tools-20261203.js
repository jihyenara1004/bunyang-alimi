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
 style.textContent+="body .property-detail section.edition.project-overview,body #project section.edition.project-overview{\n display:block!important;box-sizing:border-box!important;background:white!important;text-align:left!important;\n width:min(1120px,calc(100% - 64px))!important;max-width:1120px!important;padding:56px 0!important;margin:0 auto!important;\n}\nbody #project section.edition.project-overview{width:100%!important}\nbody .property-detail section.edition.project-overview>.edition-tag{margin:0 0 22px!important;color:#1850af!important}\nbody .property-detail section.edition.project-overview>h2{position:absolute!important;clip-path:inset(50%)!important;width:1px!important;height:1px!important;overflow:hidden!important;margin:0!important;white-space:nowrap!important}\nbody .project-overview .ov-columns{display:grid!important;grid-template-columns:minmax(0,46.5fr) minmax(0,53.5fr)!important;gap:5.7%!important;align-items:start!important;max-width:none!important;margin:0 0 28px!important;padding:0!important}\nbody .project-overview .ov-intro{width:100%;min-width:0;box-sizing:border-box}\nbody .project-overview .ov-intro img,body #project .ov-intro img{display:block!important;position:static!important;width:100%!important;max-width:none!important;aspect-ratio:4/3!important;height:auto!important;max-height:none!important;object-fit:cover!important;object-position:center!important;border-radius:14px!important;margin:0!important;cursor:zoom-in;background:#eff4fa}\nbody .project-overview .ov-intro img[hidden]{display:none!important}\nbody .project-overview .ov-intro strong{display:block!important;padding:20px 0 0!important;margin:22px 0 12px!important;border-top:3px solid #1f50b4!important;color:#24364e!important;font-size:clamp(23px,2.1vw,28px)!important;font-weight:800!important;line-height:1.36!important;letter-spacing:-.04em!important;word-break:keep-all}\nbody .project-overview .ov-intro span{display:block!important;color:#1b50b2!important;font-size:19px!important;font-weight:650!important;line-height:1.55!important;word-break:keep-all;letter-spacing:-.035em!important}\nbody .project-overview .ov-facts{display:block!important;margin:0!important;padding:0!important;border:0!important;border-top:2px solid #142946!important;border-radius:0!important;text-align:left!important;width:100%!important;background:white!important;box-shadow:none!important;min-width:0}\nbody .project-overview .ov-facts>div{display:grid!important;grid-template-columns:22% minmax(0,1fr)!important;align-items:start!important;border-bottom:1px solid #d9e4f4!important;padding:18px 8px!important;line-height:1.65!important;word-break:keep-all;overflow-wrap:anywhere}\nbody .project-overview .ov-facts>div>span{font-size:14px!important;font-weight:500!important;color:#617694!important;padding-right:8px!important}\nbody .project-overview .ov-facts>div>b{font-size:15px!important;color:#102748!important;font-weight:700!important}\n@media(max-width:760px){\n body .property-detail section.edition.project-overview,body #project section.edition.project-overview{width:calc(100% - 36px)!important;padding:34px 0!important}\n body #project section.edition.project-overview{width:100%!important}\n body .project-overview .ov-columns{grid-template-columns:minmax(0,1fr)!important;gap:24px!important}\n body .project-overview .ov-intro span{font-size:16px!important}\n body .project-overview .ov-facts>div{grid-template-columns:26% minmax(0,1fr)!important;padding:13px 3px!important}\n body .project-overview .ov-facts>div>b{font-size:14px!important}\n body .project-overview .ov-facts>div>span{font-size:13px!important}\n}\r\nbody .property-detail.detail-ready section.edition:not(.project-overview):not(.contact-block){width:min(1120px,calc(100% - 64px))!important;max-width:1120px!important;padding:58px 0!important;margin:auto!important;display:block!important;text-align:left!important;border-top:1px solid #dce6f4}\nbody #project.detail-ready{max-width:1160px!important}\nbody #project.detail-ready section.edition:not(.project-overview):not(.contact-block){width:100%!important}\nbody .detail-ready .detail-grid,body .detail-ready .detail-photos{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:24px;margin:20px 0 32px}\nbody .detail-ready .detail-grid>div{padding:20px 0;border-top:2px solid #204eac}\nbody .detail-ready .detail-grid strong,body .detail-ready .qa-group h3{color:#1d50ac!important;font-size:21px!important;line-height:1.4!important;margin:0!important;font-weight:750!important;letter-spacing:-.04em!important}\nbody .detail-ready .detail-grid p,body .detail-ready .qa-group p,body .detail-ready section.edition:not(.contact-block)>p:not(.edition-tag){font-size:16px!important;line-height:1.75!important;color:#364d69!important;margin:10px 0 16px!important;text-align:left!important;word-break:keep-all}\nbody .detail-ready .detail-photos img{width:100%!important;aspect-ratio:4/3;height:auto!important;object-fit:cover;border-radius:12px}\nbody .detail-ready .detail-photos img:only-child{max-width:720px!important;object-fit:contain;margin:auto;aspect-ratio:auto}\nbody .detail-ready .qa-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\nbody .detail-ready .qa-controls button{cursor:pointer;border-radius:24px;border:1px solid #cad8ed;background:white;color:#18304a;font-size:15px;font-weight:650;padding:10px 16px}\nbody .detail-ready .qa-controls button:last-child,body .detail-ready .qa-controls button:hover{background:#1c4eae;color:white;border-color:#1c4eae}\nbody .detail-ready .qa-group{scroll-margin-top:120px;margin:38px 0 0;text-align:left}\nbody .detail-ready .qa-group h3{padding:0 0 15px;border-bottom:2px solid #183454}\nbody .detail-ready .qa-group details{border-bottom:1px solid #dae4f3;padding:0 6px}\nbody .detail-ready .qa-group summary{display:flex;align-items:baseline;gap:13px;font-size:17px;line-height:1.5;cursor:pointer;padding:19px 0;color:#132b4e;font-weight:700;list-style:none;word-break:keep-all}\nbody .detail-ready .qa-group summary:before{content:\"Q\";color:#2054b7}\nbody .detail-ready .qa-group summary:after{content:\"+\";margin-left:auto;color:#2054b7}\nbody .detail-ready .qa-group details[open] summary:after{content:\"−\"}\nbody .detail-ready .qa-group details p{margin:0 20px 20px 28px!important}\nbody .property-detail.detail-ready .contact-block{scroll-margin-top:120px;background:#f5f9fe!important;max-width:100%!important;padding-block:60px!important}\nbody .property-detail.detail-ready .contact-block h2.consult-title,body #project .contact-block h2.consult-title{display:block!important;text-align:center!important;color:#122747!important;letter-spacing:-.05em!important;font-size:clamp(26px,3.1vw,40px)!important;font-weight:800!important;line-height:1.35!important;margin:0 auto 14px!important;word-break:keep-all;max-width:1120px!important}\nbody .property-detail.detail-ready .contact-block p.consult-note,body #project .contact-block p.consult-note{display:block!important;text-align:center!important;color:#395777!important;font-size:16px!important;font-weight:400!important;line-height:1.6!important;margin:0 auto 32px!important;word-break:keep-all}\nbody .property-detail.detail-ready nav.project-menu{display:flex!important;align-items:center;gap:clamp(10px,1.25vw,24px)!important;overflow-x:auto!important;min-width:0!important;flex-wrap:nowrap!important;justify-content:safe center!important;scrollbar-width:thin}\nbody .property-detail.detail-ready nav.project-menu a{display:block!important;flex:none;white-space:nowrap;text-decoration:none;color:#152640!important;font-size:15px!important;font-weight:700!important;line-height:1.5;padding:9px 0}\nbody .property-detail.detail-ready nav.project-menu a:hover{color:#2155b2!important}\nbody .property-detail.detail-ready nav.project-menu a:last-child{color:white!important;background:#2050ad!important;border-radius:8px;padding:9px 14px}\n@media(max-width:760px){\nbody .property-detail.detail-ready section.edition:not(.project-overview):not(.contact-block){width:calc(100% - 36px)!important;padding:34px 0!important}\nbody .detail-ready .detail-grid{gap:0;margin:10px 0 16px}\nbody .detail-ready .detail-grid>div{padding:14px 0 0}\nbody .detail-ready .qa-controls button{font-size:13px;padding:8px 10px}\nbody .property-detail.detail-ready nav.project-menu a{font-size:14px!important}\nbody .property-detail.detail-ready nav.project-menu{gap:18px!important;max-width:100%!important}\nbody .property-detail.detail-ready .contact-block{padding:36px 16px!important}\n}\r\nbody .detail-ready .gd-registration-heading{background:transparent!important;padding:0!important}\nbody .detail-ready .photo-controls button[aria-pressed=false]{color:#153255!important;background:white!important;border:1px solid #c3d3e9!important}\nbody .detail-ready .photo-controls button[aria-pressed=true]{color:white!important;background:#2051af!important}\nbody .detail-ready .media-album>figure[hidden],body .detail-ready .detail-photos>img[hidden]{display:none!important}\nbody .detail-ready .project-summary{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid #dce6f4;padding:26px 0;gap:12px}\nbody .detail-ready .project-summary>div{text-align:center;padding:0 10px;word-break:keep-all}\nbody .detail-ready .project-summary small,body .detail-ready .existing-summary small{color:#536885!important;display:block;font-size:14px!important}\nbody .detail-ready .project-summary strong,body .detail-ready .existing-summary b{display:block;color:#164ca6!important;font-size:clamp(16px,1.4vw,21px)!important;margin-top:6px}\nbody .detail-ready .existing-summary{background:white!important;border-bottom:1px solid #dce6f4}\n@media(max-width:900px){\nbody .detail-ready .project-summary{grid-template-columns:1fr 1fr}\nbody .detail-ready .vl-top{display:flex!important;flex-wrap:wrap!important;height:auto!important}\nbody .detail-ready .vl-top nav.project-menu{order:3;width:100%!important}\n}\r\n";
 style.textContent+="body .property-detail.detail-ready .offer-columns{display:grid!important;grid-template-columns:minmax(0,1.22fr) minmax(0,1fr);gap:5%;align-items:start;text-align:left}\nbody .property-detail.detail-ready .offer-side{min-width:0;border-top:2px solid #1e4fab;padding:20px 0}\nbody .property-detail.detail-ready .offer-side h3,body .property-detail.detail-ready .amenity-label{font-size:23px!important;letter-spacing:-.04em!important;color:#1c4fae!important;margin:0 0 16px!important;text-align:left!important}\nbody .property-detail.detail-ready .offer-side .offer-list{display:block!important;width:100%!important;border:0!important;margin:0!important;padding:0!important}\nbody .property-detail.detail-ready .offer-list>div{display:grid;grid-template-columns:24% 1fr;border-bottom:1px solid #dce5f3;gap:8px;padding:16px 4px}\nbody .property-detail.detail-ready .offer-list>div>*{margin:0!important;padding:0!important;background:none!important;border:0!important;font-size:16px!important;line-height:1.6!important;color:#162d4c!important;word-break:keep-all;overflow-wrap:anywhere;text-align:left!important;font-weight:700!important}\nbody .property-detail.detail-ready .offer-list>div>dt{font-weight:550!important;color:#546987!important}\nbody .property-detail.detail-ready .offer-side p.offer-note{font-size:16px!important;color:#23477b!important;background:#f2f7ff;border-radius:8px;margin:20px 0 0!important;padding:18px;line-height:1.7!important;text-align:left!important;word-break:keep-all}\nbody .property-detail.detail-ready .offer-call{display:inline-block;margin-top:20px;color:#194fac;font-weight:700;font-size:17px;text-decoration:none}\nbody .property-detail.detail-ready .offer-foot{display:block!important;margin:14px 0 22px!important;color:#526781!important;font-size:14px!important;line-height:1.65!important;text-align:left!important}\nbody .property-detail.detail-ready .amenity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\nbody .property-detail.detail-ready .offer-figure{display:block!important;width:100%!important;margin:0 0 20px!important;padding:0!important;border:0!important}\nbody .property-detail.detail-ready .offer-figure img{width:100%!important;display:block!important;height:auto!important;border-radius:12px!important;max-height:none!important}\nbody .property-detail.detail-ready .offer-figure figcaption{display:block!important;text-align:left!important;font-size:16px!important;font-weight:700!important;margin:10px 0!important;color:#1e395a!important}\n@media(max-width:760px){\nbody .property-detail.detail-ready .offer-columns{grid-template-columns:100%;gap:10px}\nbody .property-detail.detail-ready .offer-list>div>*{font-size:14px!important}\nbody .property-detail.detail-ready .offer-list>div{padding:12px 2px}\nbody .property-detail.detail-ready .amenity-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n}";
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
 function finishDetail(project,section,el){
 root.querySelectorAll('.seo-summary').forEach(block=>block.remove());
 for(const lead of root.querySelectorAll('.gd-rich-lead')){
  for(const node of [...lead.childNodes]){
   if(node.nodeType===3&&/한\s*눈에/.test(node.data)){
    node.data=node.data.replace(/한\s*눈에 보는\s*/g,'').replace(/\s*한\s*눈에/g,'');
   }
  }
 }
 const facts=Object.fromEntries([...section.querySelectorAll('.ov-facts>div')].map(r=>[r.firstChild.textContent,r.lastChild.textContent]));
 const heading=(node,n,en,ko)=>{
  let tag=node.querySelector(':scope>.edition-tag'),title=node.querySelector(':scope>h2');
  if(!tag){tag=el('p','edition-tag');node.prepend(tag)}
  if(!title){title=el('h2');tag.after(title)}
  tag.textContent='0'+n+' / '+en;title.textContent=ko;
 };
 const ensure=(key,n,en,ko,after)=>{
  const node=sections[key]||el('section','property-section edition');
  if(!node.id)node.id=section.id.replace('overview-',key+'-');
  if(node.previousElementSibling!==after)after.after(node);
  sections[key]=node;heading(node,n,en,ko);return node
 };
 const {sales,location:place,premium,types}=sections;
 const info=(node,pairs)=>{
  const grid=el('div','detail-grid');
  for(const [key,text] of pairs)if(text){
   const box=el('div');box.append(el('strong','',key),el('p','',text));grid.append(box)
  }
  if(grid.childElementCount)node.querySelector('h2').after(grid);
 };
 const termsDirectory={
 "byeolnae": {
  "slug": "byeollae-xi",
  "label": "분양가",
  "rows": [
   [
    "59㎡",
    "6억 930만 ~ 6억 9,810만원"
   ],
   [
    "84㎡",
    "7억 5,610만 ~ 8억 4,500만원"
   ],
   [
    "92㎡",
    "8억 4,240만 ~ 9억 7,340만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "부가세 포함",
  "min": "6억 930만~",
  "files": [
   "location.jpg",
   "community-map.jpg",
   "unit-map.jpg"
  ]
 },
 "theraum": {
  "slug": "the-raum",
  "label": "분양가",
  "rows": [
   [
    "58㎡",
    "10억 6,830만 ~ 17억 2,890만원"
   ],
   [
    "61㎡",
    "10억 3,230만원"
   ],
   [
    "67㎡",
    "13억 3,660만 ~ 20억 2,400만원"
   ],
   [
    "69㎡",
    "14억 4,200만 ~ 19억 7,160만원"
   ],
   [
    "72㎡",
    "13억 5,240만 ~ 21억 6,910만원"
   ],
   [
    "74㎡",
    "18억 600만 ~ 21억 10만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ],
   [
    "잔금 유예",
    "50% 1년 무이자 (일부 호실)"
   ]
  ],
  "note": "부가세 별도 · 입주지원금 최대 1억 3,000만원. 일부 호실은 잔금 유예 조건이 다릅니다.",
  "min": "10.3억~",
  "files": [
   "location.jpg",
   "community-sauna.jpg",
   "community-fitness.jpg",
   "gallery-58.jpg",
   "gallery-67.jpg",
   "gallery-74.jpg"
  ]
 },
 "roche": {
  "slug": "parkroche",
  "label": "보증금",
  "rows": [
   [
    "70㎡",
    "10억 1,000만 ~ 12억 7,000만원 · 월 86만 ~ 131만원"
   ],
   [
    "73㎡",
    "10억 6,000만 ~ 13억 5,000만원 · 월 91만 ~ 136만원"
   ],
   [
    "80㎡",
    "11억 9,000만 ~ 14억 7,000만원 · 월 98만 ~ 143만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "50% 무이자 대출"
   ],
   [
    "잔금",
    "45%"
   ]
  ],
  "note": "2026년 계약자 대상 보증금 10년 동결 안내. 멤버십 비용은 월 임대료에 포함되지 않습니다.",
  "min": "10.1억~",
  "files": [
   "location.jpg",
   "community-map.jpg",
   "community-library.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-sauna.jpg",
   "unit-map.jpg"
  ]
 },
 "celstone": {
  "slug": "cielstone-guro",
  "label": "분양가",
  "rows": [
   [
    "29㎡",
    "3억 9,250만 ~ 4억 9,100만원"
   ],
   [
    "59㎡",
    "8억 5,250만 ~ 9억 8,450만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "50% 무이자"
   ],
   [
    "잔금",
    "45%"
   ]
  ],
  "note": "부가세 별도",
  "min": "3억 9,250만~",
  "files": [
   "location.jpg"
  ]
 },
 "tiamo": {
  "slug": "cheongna-tiamo",
  "label": "분양가",
  "rows": [
   [
    "76",
    "8억 2,814만원"
   ],
   [
    "84A",
    "9억 2,963만원"
   ],
   [
    "84B",
    "9억 2,432만원"
   ],
   [
    "211",
    "33억 4,100만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "4,000만원 정액"
   ],
   [
    "잔금",
    "잔여 금액"
   ]
  ],
  "note": "부가세 포함 · 20% 할인 및 잔금 30%의 2년 무이자 유예 조건은 호실별 확인이 필요합니다.",
  "min": "8억 2,814만원~",
  "files": [
   "location.jpg",
   "unit-map.jpg"
  ]
 },
 "lewest": {
  "slug": "magok-lewest",
  "label": "분양가",
  "rows": [
   [
    "69",
    "11억 9,335.2만 ~ 14억 4,640만원"
   ]
  ],
  "terms": [
   [
    "잔금 유예",
    "30%"
   ]
  ],
  "note": "부가세 별도 · 69타입 기준이며 약 10%의 입주지원금 적용 여부를 확인하세요.",
  "min": "11.9억~",
  "files": [
   "location.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-library.jpg"
  ]
 },
 "ph1603": {
  "slug": "ph1603",
  "label": "분양가",
  "rows": [
   [
    "59A",
    "16억 230만 ~ 23억 221만 5,000원"
   ],
   [
    "59B",
    "17억 2,700만 ~ 23억 6,331만 5,000원"
   ],
   [
    "59GA",
    "16억 4,460만 ~ 17억 2,350만원"
   ],
   [
    "59PA",
    "31억 5,370만 ~ 32억 6,550만원"
   ],
   [
    "59PB",
    "31억 5,370만 ~ 32억 6,550만원"
   ],
   [
    "59C",
    "33억 540만원"
   ],
   [
    "127P",
    "69억 560만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "10%"
   ],
   [
    "잔금",
    "80%"
   ]
  ],
  "note": "일부 세대 최대 4억원 할인 및 잔금 40% 유예. 표의 금액에서 일괄 차감되지 않습니다.",
  "min": "16억~",
  "files": [
   "community-fitness.jpg"
  ]
 },
 "deokgye": {
  "slug": "deokgye-gwell",
  "label": "분양가",
  "rows": [
   [
    "49㎡",
    "3억 2,600만 ~ 3억 3,000만원"
   ],
   [
    "84A",
    "4억 9,900만 ~ 5억 5,400만원"
   ],
   [
    "84B",
    "4억 9,800만 ~ 5억 5,300만원"
   ],
   [
    "84C",
    "4억 9,200만 ~ 5억 4,700만원"
   ],
   [
    "122A",
    "7억 1,200만 ~ 7억 9,100만원"
   ],
   [
    "122B",
    "7억 900만 ~ 7억 8,800만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "",
  "min": "3억 2,600만~",
  "files": [
   "location.jpg",
   "community-golf.jpg",
   "community-fitness.jpg"
  ]
 },
 "paragon": {
  "slug": "hoecheon-paragon",
  "label": "분양가",
  "rows": [
   [
    "72㎡",
    "4억 1,700만 ~ 4억 4,500만원"
   ],
   [
    "84A",
    "4억 8,700만 ~ 5억 1,800만원"
   ],
   [
    "84B",
    "4억 8,500만 ~ 5억 1,700만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ]
  ],
  "note": "중도금 이자는 후불 방식입니다.",
  "min": "4억 1,700만~",
  "files": []
 },
 "gdmetro": {
  "slug": "gd-metro",
  "label": "분양가",
  "rows": [
   [
    "24타입",
    "3억 2,475만 ~ 3억 8,847만원"
   ],
   [
    "28타입",
    "3억 4,898만 ~ 4억 4,307만원"
   ],
   [
    "29타입",
    "3억 9,896만 ~ 4억 4,926만원"
   ],
   [
    "45타입",
    "6억 958만 ~ 7억 3,816만원"
   ],
   [
    "46타입",
    "6억 6,177만 ~ 7억 4,468만원"
   ],
   [
    "53타입",
    "6억 8,897만 ~ 8억 4,027만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "60% 무이자"
   ],
   [
    "잔금",
    "30%"
   ]
  ],
  "note": "부가세 별도 · B동 공급 기준입니다.",
  "min": "3억 2,475만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "unit-map.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg"
  ]
 },
 "detre": {
  "slug": "okjeong-detre2",
  "label": "분양가",
  "rows": [
   [
    "119OA",
    "4억 5,658만 ~ 7억 2,504만원"
   ],
   [
    "119OB",
    "4억 9,056만 ~ 7억 1,899만원"
   ],
   [
    "119OC",
    "5억 3,422만 ~ 7억 6,321만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "30%"
   ]
  ],
  "note": "부가세 별도",
  "min": "4억 5,658만~",
  "files": [
   "location.jpg"
  ]
 },
 "insignia": {
  "slug": "insignia-banpo",
  "label": "분양가",
  "rows": [
   [
    "59A",
    "15억 8,690만 ~ 16억 5,302만원"
   ],
   [
    "84A",
    "22억 7,540만 ~ 24억 1,620만원"
   ],
   [
    "84B",
    "22억 7,531만 ~ 24억 563만원"
   ],
   [
    "84C",
    "22억 8,876만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "부가세 별도 · 취득세 및 이자 지원 대상은 호실별로 확인하세요.",
  "min": "15.9억~",
  "files": [
   "location.jpg",
   "community-fitness.webp"
  ]
 },
 "dk": {
  "slug": "dk-valley-yongsan",
  "label": "분양가",
  "rows": [
   [
    "A타입",
    "5억 9,900만 ~ 6억 6,000만원"
   ],
   [
    "B타입",
    "6억 9,900만원"
   ],
   [
    "C타입",
    "6억 8,000만원"
   ],
   [
    "D타입",
    "6억 9,000만원"
   ],
   [
    "E타입",
    "6억 8,000만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "부가세 포함 · 할인 대상 호실과 최종 계약가는 개별 확인이 필요합니다.",
  "min": "5억 9,900만~",
  "files": [
   "location.jpg"
  ]
 },
 "firstworld": {
  "slug": "thesharp-firstworld-seoul",
  "label": "분양가",
  "rows": [
   [
    "84OA",
    "8억 1,316만 ~ 9억 2,992만원"
   ],
   [
    "84OB",
    "7억 8,859만 ~ 10억 210만원"
   ],
   [
    "84OC",
    "8억 2,957만 ~ 10억 5,408만원"
   ],
   [
    "84OD",
    "8억 9,407만 ~ 10억 1,899만원"
   ],
   [
    "84OE",
    "8억 6,723만 ~ 9억 8,845만원"
   ]
  ],
  "terms": [],
  "note": "부가세 별도 · 중도금 60% 무이자 안내",
  "min": "7억 8,859만~",
  "files": [
   "location.jpg",
   "community-map.jpg"
  ]
 },
 "thegrid": {
  "slug": "the-grid",
  "label": "분양가",
  "rows": [
   [
    "1군 34~36㎡",
    "4억 3,364만 ~ 5억 4,653만원"
   ],
   [
    "2군 42~52㎡",
    "5억 7,717만 ~ 8억 7,836만원"
   ],
   [
    "3군 54~62㎡",
    "8억 198만 ~ 10억 5,715만원"
   ],
   [
    "4군 75~79㎡",
    "11억 4,592만 ~ 13억 970만원"
   ],
   [
    "5군 82~96㎡",
    "12억 8,471만 ~ 16억 196만원"
   ],
   [
    "6군 98~106㎡",
    "14억 4,495만 ~ 18억 3,701만원"
   ],
   [
    "7군 108~119㎡",
    "16억 8,394만 ~ 20억 7,839만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "50%"
   ],
   [
    "잔금",
    "40%"
   ]
  ],
  "note": "",
  "min": "4억 3,364만~",
  "files": [
   "location.jpg",
   "community-map.jpg"
  ]
 },
 "luca831": {
  "slug": "luca831",
  "label": "분양가",
  "rows": [
   [
    "54A",
    "18억 4,290만 ~ 20억 7,690만원"
   ],
   [
    "56D",
    "16억 8,140만 ~ 19억 8,270만원"
   ],
   [
    "56E",
    "17억 420만원"
   ],
   [
    "53F",
    "15억 4,340만 ~ 17억 7,080만원"
   ],
   [
    "55G",
    "18억 9,330만 ~ 20억 6,360만원"
   ],
   [
    "50H",
    "17억 5,270만 ~ 17억 8,140만원"
   ],
   [
    "71C",
    "22억 9,690만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "5%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "부가세 별도 · 입주지원금 최대 4억 3,000만원. 이자 지원과 선임대 여부는 호실에 따라 다릅니다.",
  "min": "15.4억~",
  "files": [
   "location.jpg",
   "community-fitness.jpg",
   "gallery-3.jpg"
  ]
 },
 "clav60": {
  "slug": "clav60",
  "label": "분양가",
  "rows": [
   [
    "E타입",
    "10억 5,509만원"
   ],
   [
    "B타입",
    "17억 2,933만원"
   ],
   [
    "C타입",
    "20억 1,284만원"
   ],
   [
    "A타입",
    "28억 906만원"
   ],
   [
    "D타입",
    "28억 3,215만원"
   ]
  ],
  "terms": [],
  "note": "부가세 별도 · 중도금 무이자 안내",
  "min": "10.6억~",
  "files": [
   "location.jpg",
   "community-cafe.jpg",
   "unit-map.jpg"
  ]
 },
 "gwacheon": {
  "slug": "gwacheon-sujain",
  "label": "분양가",
  "rows": [],
  "terms": [],
  "note": "",
  "min": "",
  "files": [
   "location.jpg",
   "unit-map.jpg"
  ]
 },
 "metroble": {
  "slug": "seongnam-metroble",
  "label": "분양가",
  "rows": [
   [
    "74타입",
    "13억 1,908만원"
   ],
   [
    "84A타입",
    "15억 3,578만 ~ 16억 2,058만원"
   ],
   [
    "84B타입",
    "15억 4,520만 ~ 16억 3,000만원"
   ],
   [
    "95타입",
    "17억 4,307만 ~ 18억 3,727만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "부가세 별도",
  "min": "13.2억~",
  "files": [
   "location.jpg",
   "community-fitness.jpg",
   "community-golf.jpg"
  ],
  "points": [
   [
    "교통",
    "8호선 단대오거리역 생활권"
   ],
   [
    "자연",
    "희망대공원 인근"
   ],
   [
    "개발 계획",
    "법조타운 조성 예정"
   ]
  ]
 },
 "feliz": {
  "slug": "uijeongbu-yangwoo",
  "label": "분양가",
  "rows": [
   [
    "59㎡",
    "6억 334만 ~ 6억 3,720만원"
   ],
   [
    "84A",
    "7억 4,228만 ~ 8억 5,692만원"
   ],
   [
    "84B",
    "7억 2,483만 ~ 8억 3,678만원"
   ],
   [
    "84C",
    "7억 4,533만 ~ 8억 6,314만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 이자후불제"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "",
  "min": "6억 334만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "unit-map.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg",
   "gallery-06.jpg"
  ],
  "points": [
   [
    "규모",
    "최고 49층 주거단지"
   ],
   [
    "생활",
    "의정부역 주변 상업지구와 생활 편의시설"
   ]
  ]
 },
 "oceanpark": {
  "slug": "cityociel9",
  "label": "분양가",
  "rows": [
   [
    "59㎡",
    "4억 5,720만 ~ 4억 8,560만원"
   ],
   [
    "75㎡",
    "5억 6,920만 ~ 6억 90만원"
   ],
   [
    "84A",
    "6억 6,770만 ~ 7억 1,290만원"
   ],
   [
    "84B",
    "6억 3,300만 ~ 6억 7,590만원"
   ],
   [
    "95㎡",
    "6억 9,080만 ~ 7억 7,340만원"
   ],
   [
    "101A",
    "7억 3,060만 ~ 8억 1,790만원"
   ],
   [
    "101B",
    "6억 9,930만 ~ 8억 1,850만원"
   ],
   [
    "110㎡",
    "7억 6,400만 ~ 8억 8,980만원"
   ],
   [
    "133P",
    "16억 6,900만원"
   ],
   [
    "136P",
    "17억원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 이자후불제"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "",
  "min": "4억 5,720만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-6.jpg",
   "premium-7.jpg",
   "premium-8.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-library.jpg",
   "unit-map.jpg",
   "gallery-01.jpg",
   "gallery-09.jpg",
   "gallery-12.jpg"
  ]
 },
 "hwaseo": {
  "slug": "hwaseo-honorsville",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "8억 3,200만 ~ 8억 9,800만원"
   ],
   [
    "84B",
    "8억 5,900만 ~ 8억 9,300만원"
   ],
   [
    "84C",
    "8억 5,600만 ~ 8억 9,300만원"
   ],
   [
    "84D",
    "8억 4,100만 ~ 8억 9,300만원"
   ],
   [
    "84E",
    "8억 5,900만 ~ 8억 9,300만원"
   ],
   [
    "94A",
    "8억 1,400만 ~ 9억 400만원"
   ],
   [
    "94B",
    "8억 6,800만 ~ 9억 400만원"
   ],
   [
    "99A",
    "8억 7,500만 ~ 9억 1,100만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "2천만원"
   ],
   [
    "중도금",
    "60% 무이자"
   ]
  ],
  "note": "발코니 확장 무상 제공 안내",
  "min": "8억 1,400만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-6.jpg",
   "community-cafe.jpg",
   "community-fitness.jpg",
   "unit-map.jpg",
   "gallery-01.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg",
   "gallery-04.jpg",
   "gallery-05.jpg",
   "gallery-06.jpg",
   "gallery-07.jpg",
   "gallery-08.jpg",
   "gallery-09.jpg",
   "gallery-10.jpg",
   "gallery-11.jpg",
   "gallery-12.jpg"
  ]
 },
 "elif": {
  "slug": "elif",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "5억 6,940만 ~ 5억 9,930만원"
   ],
   [
    "84B",
    "5억 6,910만 ~ 5억 9,910만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "발코니 확장과 유상 선택품목은 별도입니다.",
  "min": "5억 6,910만~",
  "files": [
   "location.jpg",
   "premium-84.jpg",
   "community-map.jpg",
   "unit-map.jpg"
  ],
  "points": [
   [
    "면적",
    "전용 84㎡ 두 가지 타입"
   ],
   [
    "배치",
    "남향 위주로 배치하고 동 사이에 통경축을 확보하는 설계입니다."
   ]
  ]
 },
 "hyangnam": {
  "slug": "hyangnam-lottecastle",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "4억 6,700만 ~ 5억 3,600만원"
   ],
   [
    "84B",
    "4억 9,500만 ~ 5억 4,300만원"
   ],
   [
    "84C",
    "4억 6,700만 ~ 5억 3,500만원"
   ],
   [
    "84D",
    "4억 7,500만 ~ 5억 3,900만원"
   ],
   [
    "84E",
    "4억 7,300만 ~ 5억 4,200만원"
   ],
   [
    "84F",
    "5억 200만 ~ 5억 4,600만원"
   ],
   [
    "84G",
    "4억 9,500만 ~ 5억 3,200만원"
   ],
   [
    "102",
    "5억 9,500만 ~ 6억 4,000만원"
   ],
   [
    "112",
    "5억 9,700만 ~ 6억 7,800만원"
   ],
   [
    "120",
    "6억 4,700만 ~ 7억 2,700만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "중도금 무이자 대출 알선 예정",
  "min": "4억 6,700만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-6.jpg",
   "premium-7.jpg",
   "community-map.jpg",
   "community-golf.jpg",
   "community-fitness.jpg",
   "community-library.jpg",
   "community-cafe.jpg",
   "community-guesthouse.jpg",
   "unit-map.jpg",
   "gallery-06.jpg",
   "gallery-07.jpg",
   "gallery-09.jpg",
   "gallery-01.jpg",
   "gallery-05.jpg",
   "gallery-10.jpg",
   "gallery-11.jpg",
   "gallery-12.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg"
  ]
 },
 "grove": {
  "slug": "hyangnam-grove-switzen",
  "label": "분양가",
  "rows": [],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 무이자"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "중도금 이자 지원은 입주지정기간 시작 전날까지입니다.",
  "min": "",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "community-map.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-library.jpg",
   "unit-map.jpg",
   "gallery-01.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg",
   "gallery-04.jpg",
   "gallery-05.jpg",
   "gallery-06.jpg",
   "gallery-07.jpg",
   "gallery-08.jpg",
   "gallery-09.jpg",
   "gallery-10.jpg",
   "gallery-11.jpg",
   "gallery-12.jpg"
  ],
  "points": [
   [
    "통학",
    "화원초·하길중·하길고가 가까이 있습니다."
   ],
   [
    "교통",
    "서해선 향남역을 이용할 수 있으며 신안산선 연장은 계획 단계입니다."
   ],
   [
    "생활",
    "향남제약산업단지와 발안산업단지 인근에 자리하며 풍경공원과 이어집니다."
   ]
  ]
 },
 "artpalace": {
  "slug": "seocho-artpalace",
  "label": "분양가",
  "rows": [
   [
    "35",
    "8억 3,740만 ~ 8억 8,350만원"
   ],
   [
    "37A",
    "9억 6,830만 ~ 10억 1,820만원"
   ],
   [
    "37B",
    "9억 7,020만 ~ 10억 1,970만원"
   ],
   [
    "37C",
    "9억 8,520만 ~ 10억 480만원"
   ],
   [
    "39B",
    "10억 4,100만 ~ 10억 9,260만원"
   ],
   [
    "46",
    "11억 7,340만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "없음"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "발코니 확장 및 추가 설치비 1,072만~1,279만원 별도",
  "min": "8억 3,740만~",
  "files": [
   "location.jpg",
   "community-map.jpg",
   "unit-map.jpg",
   "gallery-01.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg",
   "gallery-04.jpg",
   "gallery-05.jpg",
   "gallery-06.jpg",
   "gallery-07.jpg",
   "gallery-08.jpg",
   "gallery-09.jpg",
   "gallery-10.jpg",
   "gallery-11.jpg",
   "gallery-12.jpg"
  ],
  "points": [
   [
    "교통",
    "남부터미널역 인근"
   ],
   [
    "자연",
    "우면산 일대 산책로"
   ],
   [
    "공급",
    "분양가상한제 적용 단지"
   ]
  ]
 },
 "sangok": {
  "slug": "sangok-xi",
  "label": "분양가",
  "rows": [
   [
    "50A",
    "5억 1,100만 ~ 5억 5,600만원"
   ],
   [
    "50B",
    "5억 1,500만 ~ 5억 6,000만원"
   ],
   [
    "59B",
    "7억 1,000만 ~ 7억 8,000만원"
   ],
   [
    "75A",
    "8억 2,000만 ~ 9억 1,000만원"
   ],
   [
    "75B",
    "8억 6,700만 ~ 8억 9,400만원"
   ],
   [
    "84A",
    "9억 1,100만 ~ 9억 4,100만원"
   ],
   [
    "84B",
    "9억 7,200만 ~ 10억 2,200만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "무순위 모집공고 기준입니다. 59A·59C는 해당 가격표에 없습니다. 계약 시 1,000만원을 먼저 납부하며 중도금은 이자후불제 대출 알선 예정입니다.",
  "min": "5억 1,100만~",
  "files": [
   "location.jpg",
   "community-map.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-sauna.jpg",
   "community-library.jpg",
   "community-guesthouse.jpg",
   "community-cafe.jpg",
   "unit-map.jpg",
   "gallery-02.jpg"
  ],
  "points": [
   [
    "출퇴근",
    "7호선 산곡역 5·6번 출구 앞에서 부평구청역과 서울 방면으로 이동합니다."
   ],
   [
    "교육",
    "산곡북초와 마곡초가 단지 인근에 있습니다. 실제 배정 학교는 교육청 안내를 확인하세요."
   ],
   [
    "산책",
    "원적산 둘레길과 인천나비공원이 가까워 주말 산책 코스를 고를 수 있습니다."
   ]
  ]
 },
 "gmshops": {
  "slug": "gwangmyeong-skview-shop",
  "label": "분양가",
  "rows": [],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "40%"
   ],
   [
    "잔금",
    "50%"
   ]
  ],
  "note": "",
  "min": "",
  "files": [
   "location.jpg"
  ],
  "points": [
   [
    "상권",
    "광명5R구역 아파트 단지 내 상가"
   ],
   [
    "동선",
    "대로변을 따라 점포가 이어지는 구조입니다."
   ]
  ]
 },
 "foredu": {
  "slug": "foredu",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "6억 300만 ~ 6억 9,100만원"
   ],
   [
    "84B",
    "6억 300만 ~ 6억 9,100만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 무이자"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "",
  "min": "6억 300만~",
  "files": [
   "location.jpg",
   "premium-01.jpg",
   "premium-02.jpg",
   "premium-03.jpg",
   "premium-04.jpg",
   "premium-05.jpg",
   "premium-06.jpg",
   "community-map.jpg",
   "unit-map.jpg",
   "gallery-01.jpg"
  ]
 },
 "riverfront": {
  "slug": "hangang-prugio",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "6억 4,400만 ~ 7억 7,300만원"
   ],
   [
    "84B",
    "6억 8,000만 ~ 7억 6,800만원"
   ],
   [
    "84C",
    "6억 5,500만 ~ 7억 4,200만원"
   ],
   [
    "84D",
    "6억 7,000만 ~ 7억 3,700만원"
   ],
   [
    "84E",
    "6억 4,300만 ~ 7억 5,200만원"
   ],
   [
    "84F",
    "6억 7,600만 ~ 7억 4,200만원"
   ],
   [
    "106A",
    "7억 8,000만 ~ 9억 5,100만원"
   ],
   [
    "106B",
    "7억 8,000만 ~ 9억 5,000만원"
   ],
   [
    "122",
    "9억 800만 ~ 11억 8,600만원"
   ],
   [
    "180A",
    "29억 9,600만원"
   ],
   [
    "180B",
    "29억 2,200만원"
   ],
   [
    "180C",
    "29억 9,900만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "중도금",
    "60% 이자후불제"
   ],
   [
    "잔금",
    "30%"
   ]
  ],
  "note": "계약 시 1,000만원을 납부하고 한 달 안에 계약금 차액을 납부합니다.",
  "min": "6억 4,300만~",
  "files": [
   "location.jpg",
   "premium-01.jpg",
   "premium-02.jpg",
   "premium-04.jpg",
   "premium-05.jpg",
   "premium-06.jpg",
   "community-map.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-cafe.jpg",
   "gallery-01.jpg",
   "gallery-04.jpg",
   "gallery-07.jpg"
  ]
 },
 "parkfore": {
  "slug": "suwon-parkfore",
  "label": "최초 분양가",
  "rows": [
   [
    "84A",
    "8억 3,600만 ~ 8억 9,900만원"
   ],
   [
    "84B",
    "8억 2,800만 ~ 8억 9,400만원"
   ],
   [
    "113",
    "11억 900만 ~ 11억 9,200만원"
   ]
  ],
  "terms": [
   [
    "잔금",
    "일부 유예"
   ]
  ],
  "note": "2023년 최초 공급가입니다. 발코니 확장과 시스템에어컨 제공 여부는 현재 조건을 확인하세요.",
  "min": "8억 3,600만~",
  "files": [
   "location.jpg",
   "premium-1.png",
   "premium-2.png",
   "premium-3.png",
   "premium-4.png",
   "premium-5.png",
   "premium-6.png",
   "community-map.jpg",
   "community-guesthouse.jpg",
   "community-golf.jpg",
   "community-fitness.jpg",
   "community-cafe.jpg",
   "unit-map.jpg"
  ]
 },
 "seonyu": {
  "slug": "rivergrove",
  "label": "분양가",
  "rows": [
   [
    "B",
    "3억대"
   ],
   [
    "나",
    "3억대"
   ],
   [
    "A",
    "4억대"
   ],
   [
    "가",
    "4억대"
   ]
  ],
  "terms": [],
  "note": "",
  "min": "3억대~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg"
  ],
  "points": [
   [
    "교통",
    "선유도역과 여의도 업무지구 접근성"
   ],
   [
    "산책",
    "안양천을 따라 이어지는 산책로"
   ]
  ]
 },
 "gochon": {
  "slug": "gochon-xi",
  "label": "분양가",
  "rows": [
   [
    "63",
    "5억 6,110만 ~ 5억 7,850만원"
   ],
   [
    "76A",
    "6억 7,080만 ~ 6억 9,150만원"
   ],
   [
    "76B",
    "6억 6,730만 ~ 6억 8,790만원"
   ],
   [
    "84A",
    "7억 3,560만 ~ 7억 5,840만원"
   ],
   [
    "84B",
    "7억 2,290만 ~ 7억 4,520만원"
   ],
   [
    "105",
    "9억 960만 ~ 9억 3,780만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "없음"
   ],
   [
    "잔금",
    "95%"
   ],
   [
    "잔금 유예",
    "최대 30% 2년 유예"
   ]
  ],
  "note": "",
  "min": "5억 6,110만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-6.jpg",
   "community-map.jpg",
   "community-fitness.jpg",
   "community-golf.jpg",
   "community-library.jpg",
   "unit-map.jpg",
   "gallery-01.jpg",
   "gallery-02.jpg",
   "gallery-03.jpg",
   "gallery-04.jpg",
   "gallery-05.jpg",
   "gallery-06.jpg",
   "gallery-07.jpg",
   "gallery-08.jpg",
   "gallery-09.jpg",
   "gallery-10.jpg",
   "gallery-11.jpg",
   "gallery-12.jpg"
  ]
 },
 "arkoffice": {
  "slug": "arkone-officetel",
  "label": "분양가",
  "rows": [
   [
    "105OA",
    "7억 2,712만 ~ 9억 3,213만원"
   ],
   [
    "105OB",
    "7억 4,597만 ~ 9억 8,086만원"
   ],
   [
    "105OC",
    "7억 2,957만 ~ 9억 3,534만원"
   ],
   [
    "105OD",
    "7억 6,727만 ~ 9억 8,360만원"
   ],
   [
    "121OA",
    "9억 942만 ~ 11억 6,590만원"
   ],
   [
    "121OB",
    "8억 6,983만 ~ 11억 3,762만원"
   ],
   [
    "136OA",
    "10억 3,299만 ~ 13억 2,435만원"
   ],
   [
    "136OB",
    "10억 2,366만 ~ 13억 1,228만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 무이자"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "부가세 별도 · 첫 계약금은 1,000만원입니다.",
  "min": "7억 2,712만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-7.jpg",
   "unit-map.jpg"
  ]
 },
 "arkapt": {
  "slug": "arkone",
  "label": "분양가",
  "rows": [
   [
    "84A",
    "8억 3,780만 ~ 9억 2,070만원"
   ],
   [
    "84B",
    "8억 5,880만 ~ 9억 50만원"
   ],
   [
    "84C",
    "8억 4,200만 ~ 9억 880만원"
   ],
   [
    "84D",
    "8억 4,720만 ~ 9억 520만원"
   ],
   [
    "103A",
    "11억 1,680만 ~ 11억 7,100만원"
   ],
   [
    "103B",
    "10억 8,880만 ~ 11억 6,340만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60% 이자후불제"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": "첫 계약금은 1,000만원입니다.",
  "min": "8억 3,780만~",
  "files": [
   "location.jpg",
   "premium-1.jpg",
   "premium-2.jpg",
   "premium-3.jpg",
   "premium-4.jpg",
   "premium-5.jpg",
   "premium-6.jpg",
   "community-map.jpg",
   "unit-map.jpg"
  ]
 },
 "js-tower": {
  "slug": "js-tower",
  "label": "분양가",
  "rows": [
   [
    "18타입",
    "2억 4,000만 ~ 2억 6,500만원"
   ],
   [
    "29타입",
    "3억 3,500만 ~ 3억 6,500만원"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "부가세 별도",
  "min": "2억 4,000만~",
  "files": [],
  "points": [
   [
    "설계",
    "전 호실 복층 구조"
   ],
   [
    "입지",
    "신길뉴타운 내 주거지역"
   ]
  ]
 },
 "vl-lewest": {
  "slug": "vl-lewest",
  "label": "입소보증금",
  "rows": [
   [
    "51㎡",
    "7억 5,800만 ~ 7억 8,300만원 · 월 170만원(1인) / 200만원(2인)"
   ],
   [
    "79A",
    "11억 7,200만 ~ 11억 8,900만원 · 월 270만원(1인) / 300만원(2인)"
   ],
   [
    "79B",
    "11억 8,100만 ~ 11억 9,300만원 · 월 270만원(1인) / 300만원(2인)"
   ],
   [
    "79C",
    "11억 8,700만 ~ 11억 9,900만원 · 월 270만원(1인) / 300만원(2인)"
   ],
   [
    "81㎡",
    "12억 1,000만 ~ 12억 2,200만원 · 월 275만원(1인) / 305만원(2인)"
   ],
   [
    "97A",
    "14억 5,500만 ~ 14억 9,500만원 · 월 305만원(1인) / 335만원(2인)"
   ],
   [
    "97B",
    "14억 5,100만 ~ 14억 6,700만원 · 월 305만원(1인) / 335만원(2인)"
   ],
   [
    "97C",
    "14억 5,200만 ~ 14억 9,100만원 · 월 305만원(1인) / 335만원(2인)"
   ],
   [
    "103㎡",
    "15억 5,500만 ~ 15억 7,200만원 · 월 315만원(1인) / 345만원(2인)"
   ],
   [
    "149㎡",
    "22억 5,300만 ~ 22억 8,700만원 · 월 380만원(1인) / 410만원(2인)"
   ]
  ],
  "terms": [
   [
    "계약금",
    "10%"
   ],
   [
    "잔금",
    "90%"
   ]
  ],
  "note": "",
  "min": "7억 5,800만~",
  "files": [
   "community-map.jpg",
   "community-golf.jpg",
   "unit-map.jpg"
  ]
 },
 "sangdong": {
  "rows": [],
  "terms": [
   [
    "계약금",
    "5% · 1차 1,000만원"
   ]
  ],
  "note": ""
 },
 "unjeong": {
  "rows": [
   [
    "84㎡",
    "5억대"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5% · 1차 1,000만원"
   ]
  ],
  "note": ""
 },
 "starsella": {
  "rows": [],
  "terms": [
   [
    "중도금",
    "60% · 무이자"
   ]
  ],
  "note": "금융 혜택 적용 조건은 별도 확인이 필요합니다."
 },
 "kaive": {
  "rows": [
   [
    "84㎡",
    "7억대 초반부터"
   ]
  ],
  "terms": [
   [
    "계약금",
    "5%"
   ],
   [
    "중도금",
    "60%"
   ],
   [
    "잔금",
    "35%"
   ]
  ],
  "note": ""
 },
 "brownstone": {
  "rows": [
   [
    "38㎡",
    "6.28억~6.34억"
   ],
   [
    "39㎡",
    "5.60억~6.11억"
   ],
   [
    "44㎡",
    "6.26억~6.58억"
   ],
   [
    "49㎡",
    "7.96억"
   ],
   [
    "59㎡",
    "9.96억"
   ],
   [
    "70㎡",
    "10.72억~10.83억"
   ],
   [
    "81㎡",
    "12.31억~13.21억"
   ],
   [
    "84B",
    "12.77억~13.04억"
   ]
  ],
  "terms": [],
  "note": ""
 },
 "parkside": {
  "rows": [
   [
    "53타입",
    "32.7억원"
   ],
   [
    "185타입",
    "185억원"
   ]
  ],
  "terms": [],
  "note": "",
  "min": "32.7억원~",
  "label": "원분양가"
 },
 "insignia-retail": {
  "rows": [
   [
    "101호",
    "33억원"
   ],
   [
    "102호",
    "28억 8,000만원"
   ],
   [
    "103호",
    "25억원"
   ],
   [
    "104호",
    "23억 2,000만원"
   ],
   [
    "B101호",
    "13억원"
   ],
   [
    "B102호",
    "38억 8,000만원"
   ],
   [
    "B103호",
    "15억 7,000만원"
   ],
   [
    "B104호",
    "18억 7,000만원"
   ],
   [
    "B105호",
    "17억 1,000만원"
   ]
  ],
  "terms": [],
  "note": "부가세 별도"
 }
};
 const offer=termsDirectory[project.id]||{};
 const label=offer.label||(/민간임대/.test(project.type)?'임대 조건':'분양가');
 const price=offer.min||facts['분양가']||facts['입소보증금']||project.price||'상담 문의';
 const showPrices=()=>{
  const grid=el('div','offer-columns');
  function table(title,entries){
   const group=el('div','offer-side');group.append(el('h3','',title));
   const body=el('dl','offer-list');
   for(const [k,v] of entries){
    const pair=el('div');pair.append(el('dt','',k),el('dd','',v));body.append(pair)
   }
   group.append(body);grid.append(group);return group
  }
  const known=offer.rows?.length;
  table(known?(project.id==='insignia-retail'?'호실별 ':'타입별 ')+label:label,known?offer.rows:[['금액',/문의|상담/.test(price)?'호실별 상담 안내':price.replace(/^분양가[: ]*/,'')]]);
  const terms=offer.terms?.length?offer.terms:[['일정',facts['계약·입주']||facts['납부']||'계약 전 개별 확인']];
  const side=table('납부 조건',terms);
  if(offer.note)side.append(el('p','offer-note',offer.note));
  const phone=el('a','offer-call','분양 문의 1688-5650');phone.href='tel:16885650';side.append(phone);
  const foot=el('div','offer-foot',(offer.slug?'자료 기준  아파트갤러리 · 2026.12.13 확인':'자료 기준  분양알리미 현장 안내')+'  |  '+(known?'공개 금액은 동·층·호실에 따라 달라집니다. ':'')+'잔여 물량과 혜택 적용 여부는 최신 공급 안내와 계약서에서 확인해 주세요.');
  sales.querySelectorAll(':scope>p:not(.edition-tag),:scope>a[href^="tel:"]').forEach(n=>n.remove());
  sales.querySelector('h2').after(grid,foot);
 };
 showPrices();
 const addVisuals=()=>{
  if(!offer.files)return;
  const source='https://aptgallery.kr/assets/sites/'+offer.slug+'/';
  const names={'community-map':'커뮤니티 배치도','unit-map':'동·호수 배치도',location:'입지 안내도',fitness:'피트니스',golf:'골프연습장',library:'도서관',sauna:'사우나',guesthouse:'게스트하우스',cafe:'카페'};
  const cards=el('div','amenity-grid'),galleryGroup=el('div','detail-photos'),features=el('div','amenity-grid');
  const seen=new Set([...root.querySelectorAll('img')].map(n=>n.src.split('?')[0]));
  for(const f of offer.files){
   const url=source+f;if(seen.has(url)||!/^[-a-zA-Z0-9_.]+$/.test(f))continue;
   const base=f.split('.')[0],key=base.replace('community-','');
   const title=names[base]||names[key]||(base.startsWith('premium')?'프리미엄 ':'현장 사진 ')+base.split('-').at(-1);
   const fig=el('figure','offer-figure'),img=el('img');
   img.alt=project.name+' '+title;img.loading='lazy';img.decoding='async';img.onerror=()=>fig.remove();img.src=url;
   fig.append(img,el('figcaption','',title));
   if(base==='location'){if(!place.querySelector('img'))place.append(fig)}
   else if(base==='unit-map')site.append(fig);
   else if(base==='community-map')site.append(fig);
   else if(base.startsWith('community-'))cards.append(fig);
   else if(base.startsWith('premium-')){if(!premium.querySelector('img'))features.append(fig)}
   else if(project.id!=='gdmetro'&&project.id!=='ph1603')galleryGroup.append(fig)
  }
  if(cards.childElementCount)site.append(el('h3','amenity-label','커뮤니티'),cards,el('small','offer-foot','시설 이미지는 이해를 돕기 위한 예시로 실제와 다를 수 있습니다.'));
  if(features.childElementCount)premium.append(features);
  if(galleryGroup.childElementCount)gallery.append(galleryGroup);
  if(offer.points)info(premium,offer.points);
  if(offer.files.length)gallery.append(el('small','offer-foot','추가 이미지 출처  아파트갤러리 · 실제 조경과 마감은 현장 여건에 따라 달라질 수 있습니다.'));
 };


 info(place,[['현장 위치',facts['위치']],['교통',facts['교통']]]);
 if(project.highlights)info(premium,project.highlights);
 const site=ensure('community',5,'SITE PLAN','단지안내',premium);
 info(site,[['단지 규모',facts['규모']],['주차',facts['주차']],['입주',facts['입주']]]);
 for(const fig of section.querySelectorAll(':scope>figure')){
  const before=fig.previousElementSibling;
  if(fig.matches('.layout')||/배치|시설계획|동호수|동·호수/.test((fig.querySelector('img')?.alt||'')+(before?.matches('h3,h4,.ins-subtitle')?before.textContent:''))){
   if(before?.matches('h3,h4,.ins-subtitle'))site.append(before);
   site.append(fig)
  }
 }
 ensure('types',6,'RESIDENCE','세대안내',site);
 if(!types.querySelector('[data-field="sizes"]'))info(types,[['타입별 평면',facts['타입']]]);
 if(sections.interior)sections.gallery=sections.interior;
 const gallery=ensure('gallery',7,'PHOTO GALLERY','사진으로 보는 현장',types);
 const album=premium.querySelector('.media-album');
 if(album){let note=album.nextElementSibling;gallery.append(album);if(note?.matches('.media-note'))gallery.append(note)}
 if(!gallery.querySelector('img')){
  const photos=el('div','detail-photos'),urls=new Set();
  for(const img of root.querySelectorAll('.gd-hero img,.ov-intro img,.edition:not([id^="types-"]) figure img')){
   if(!img.src||urls.has(img.src)||img.closest('button,form')||/평면|약도|위치도|배치도|개요|교육자료|분양가/.test(img.alt))continue;
   const photo=el('img');photo.loading='lazy';photo.alt=img.alt||project.name;photo.src=img.src;photo.onerror=()=>photo.remove();photos.append(photo);urls.add(img.src);
   if(urls.size===6)break
  }
  gallery.append(photos)
 }
 addVisuals();
 const faq=ensure('faq',8,'Q&A','자주 묻는 질문',gallery);
 const controls=el('div','qa-controls'),all=el('button','','전체 펼치기');all.type='button';faq.append(controls);
 const groups=[
 ['위치·교통',[['현장 주소가 어떻게 되나요?',facts['위치']],['주변 교통편은 어떤가요?',facts['교통']]]],
 ['타입·시설',[['어떤 면적과 타입이 있나요?',facts['타입']],['단지 규모는 어떻게 되나요?',facts['규모']],['주차 공간은 얼마나 되나요?',facts['주차']]]],
 ['자금·대출',[[label+' 확인 방법은 무엇인가요?',(offer.rows?.length?'위 분양조건 표에서 금액을 확인하실 수 있습니다. ':'')+'원하시는 타입과 층을 알려주시면 해당 호실의 공급 금액과 별도 옵션 비용을 구분해 안내해 드립니다.'],['대출 상담 전에 무엇을 준비해야 하나요?','희망 호실과 보유 자금, 기존 대출 내역을 정리해 두세요. 실제 대출 가능 금액과 금리는 금융기관 심사로 결정됩니다.']]],
 ['방문·입주',[['입주 일정은 어떻게 되나요?',facts['입주']||'계약 가능한 호실마다 일정이 다를 수 있습니다. 희망 입주 시기를 알려주시면 해당 호실의 일정을 확인해 드립니다.'],['방문 예약은 어떻게 하나요?', '아래 상담 신청에 성함과 연락처를 남기시거나 1688-5650으로 전화해 주세요. 상담사가 방문 가능 시간과 장소를 안내해 드립니다.']]]
 ];
 for(const [name,items] of groups){
  const group=el('div','qa-group');group.append(el('h3','',name));
  for(const [q,a] of items)if(a){const d=el('details');d.append(el('summary','',q),el('p','',a));group.append(d)}
  if(group.childElementCount===1)continue;
  const jump=el('button','',name);jump.type='button';jump.onclick=()=>group.scrollIntoView({block:'start'});controls.append(jump);faq.append(group)
 }
 controls.append(all);
 const questions=[...faq.querySelectorAll('details')];
 function update(){const expanded=questions.every(q=>q.open);all.textContent=expanded?'전체 접기':'전체 펼치기';all.setAttribute('aria-expanded',String(expanded))}
 all.onclick=()=>{const expand=questions.some(q=>!q.open);questions.forEach(q=>q.open=expand);update()};
 questions.forEach(q=>q.addEventListener('toggle',update));update();
 if(sections.sources){faq.after(sections.sources);sections.sources.querySelector('.edition-tag')?.remove()}
 const contact=root.querySelector('form.gd-interest-form')?.parentElement;
 if(contact){
  contact.classList.add('contact-block');
  const head=contact.querySelector('.gd-registration-heading')||contact;
  head.querySelector(':scope>.edition-tag')?.remove();
  const title=head.querySelector('h2')||el('h2');if(!title.parentElement)head.prepend(title);
  title.textContent=project.name+' 상담 신청';title.classList.add('consult-title');
  const note=head.querySelector(':scope>p')||el('p');title.after(note);
  note.className='consult-note';note.textContent='분양 문의부터 동·호수 상담, 방문 예약까지 도와드립니다.';
 }
 const menu=nav||root.querySelector(':scope>nav,.vl-visible-nav');
 if(menu){
  menu.classList.add('project-menu');menu.replaceChildren();
  for(const target of [section,sales,place,premium,site,types,contact]){
   if(!target)continue;
   const link=el('a','',target===contact?'관심고객 등록':target.querySelector('h2').textContent);
   link.href='#'+target.id;link.onclick=e=>{e.preventDefault();target.scrollIntoView({block:'start'})};menu.append(link)
  }
 }
 const photos=[...gallery.querySelectorAll('.detail-photos>img,.media-album>figure')];
 if(photos.length>1){
  const bar=el('div','qa-controls photo-controls');
  const inside=node=>/내부|실내|거실|주방|침실|욕실|안방|모델하우스|인테리어|견본/.test((node.alt||node.querySelector('img')?.alt||'')+node.textContent);
  for(const [key,test] of [['전체',()=>true],['외관·단지',p=>!inside(p)],['실내',inside]]){
   const count=photos.filter(test).length;if(!count)continue;
   const button=el('button','',key+' '+count);button.type='button';button.setAttribute('aria-pressed',String(key==='전체'));
   button.onclick=()=>{for(const btn of bar.children)btn.setAttribute('aria-pressed',String(btn===button));photos.forEach(p=>p.hidden=!test(p))};bar.append(button)
  }
  if(bar.childElementCount===3)gallery.querySelector('h2').after(bar)
 }
 function compactArea(sizes){
  const text=sizes.join(' · ').replace(/^전용\s*/,'');
  if(text.length<=22)return text;
  if(!text.includes('평')&&!/아파트.*오피스텔/.test(text)){
   const numbers=Array.from(text.matchAll(/(\d+(?:\.\d+)?)(?=㎡|~|[A-Z]+[·~㎡]|[A-Z]*\s*(?:·|$))/g),m=>Number(m[1]));
   if(numbers.length>=2&&text.includes('㎡'))return [...new Set([Math.min(...numbers),Math.max(...numbers)])].join('~')+'㎡';
  }
  return '타입별 안내';
 }
 const summary=el('div','project-summary');
 const money=offer.label||(/^계약금/.test(price)?'계약금':/^입소보증금/.test(price)?'입소보증금':/^원분양가/.test(price)?'원분양가':'분양가');
 for(const [key,value] of [[money,price?.replace(/^(원?분양가|입소보증금|계약금)[: ]*/,'')||'상담 문의'],['공급 규모',project.count||facts['규모']],[project.sizes.join('').includes('㎡')?'전용면적':'공급 타입',compactArea(project.sizes)],['입주',facts['입주']||(project.id==='ph1603'?'준공 완료':'일정 문의')]]){
  const item=el('div');item.append(el('small','',key),el('strong','',value));summary.append(item)
 }
 const stats=root.querySelector('.gd-stats');
 if(stats)stats.replaceWith(summary);
 else section.before(summary);
 
root.classList.add('detail-ready')
}


function termsForOverview(id){return ["byeolnae","theraum","roche","celstone","tiamo","lewest","ph1603","deokgye","paragon","gdmetro","detre","insignia","dk","firstworld","thegrid","luca831","clav60","metroble","feliz","oceanpark","hwaseo","elif","hyangnam","artpalace","sangok","foredu","riverfront","parkfore","seonyu","gochon","arkoffice","arkapt","js-tower","vl-lewest","parkside"].includes(id)}
function formatOverview(section){
 if(!section)return;
 const directory={
 "gdmetro": {
  "id": "gdmetro",
  "highlights": [
   [
    "교통",
    "2호선 구로디지털단지역 직통 연결 · 신안산선(예정) · 가산디지털단지역 생활권"
   ],
   [
    "단지 규모",
    "최고 40층 2개 동 · 총 1,095실"
   ],
   [
    "생활시설",
    "피트니스·골프연습장·게스트하우스 등 커뮤니티"
   ]
  ],
  "price": "분양가: 32,475만원대~",
  "name": "GD메트로타워",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/gd-intro-day-20261123.png",
  "tag": "구로디지털단지역 생활권 · 지상 40층 트윈타워",
  "type": "오피스텔",
  "scale": "지하 7층 ~ 지상 40층",
  "count": "오피스텔 총 1,095실",
  "address": "서울특별시 영등포구 대림2동 1104-1 외 4필지",
  "sizes": [
   "24~53㎡ · B동 공급 안내 기준"
  ],
  "traffic": "2호선 구로디지털단지역 직통 연결 예정 · 신안산선 예정",
  "moveIn": "2031년 3월 예정"
 },
 "byeolnae": {
  "id": "byeolnae",
  "highlights": [
   [
    "트리플 역세권",
    "경춘선·8호선 별내역 도보권 + GTX-B 정차 계획"
   ],
   [
    "중심상업지구",
    "이마트 별내점 도보 · 단지 내 상업시설"
   ],
   [
    "자이 브랜드",
    "GS건설 시공 · 지하 4층~지상 29층 6개 동"
   ]
  ],
  "price": "분양가: 6억대~",
  "name": "별내자이 더 스타 이그제큐티브",
  "img": "https://cdn.quv.kr/b6yrk553s/up/6aa9005b91971_1920.png",
  "tag": "별내역 트리플 역세권 · 59·84·92㎡",
  "type": "오피스텔",
  "scale": "지하 4층 ~ 지상 29층 · 6개 동",
  "count": "총 760실",
  "address": "경기도 남양주시 별내동 1001(3BL), 991(4BL), 992(5BL)",
  "sizes": [
   "전용 59~92㎡ · 59A~C, 84A~C, 92A~E (11개 타입)"
  ],
  "traffic": "경춘선·8호선 별내역 도보권 + GTX-B 정차 계획",
  "moveIn": "2026년 1월 준공"
 },
 "insignia": {
  "id": "insignia",
  "highlights": [
   [
    "강남 8학군",
    "서래초·세화여중·세화고·세화여고 · 반포 학원가"
   ],
   [
    "9호선 역세권",
    "구반포역 도보 · 여의도·고속터미널·종합운동장 직결"
   ],
   [
    "반포 생활권",
    "고속터미널·신세계백화점 강남점·서울성모병원·서래마을"
   ],
   [
    "한강",
    "반포한강공원 인접 · 올림픽대로·반포IC"
   ],
   [
    "하이엔드 오피스텔",
    "현대엔지니어링 · 59·84㎡ + 펜트하우스 148실 · 100% 자주식 주차"
   ]
  ],
  "price": "분양가: 15억대~",
  "name": "사평대로12 건물명 인시그니아 반포",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/ins-building-full.jpg",
  "tag": "강남 8학군 · 9호선 구반포역 · 반포 생활권",
  "type": "오피스텔",
  "scale": "지하 5층 ~ 지상 20층",
  "count": "오피스텔 148실",
  "address": "서울특별시 서초구 사평대로 12",
  "sizes": [
   "59A · 59.86㎡",
   "84A·B·C · 84.94~84.99㎡",
   "펜트하우스 별도 안내"
  ],
  "traffic": "구반포역 도보 · 여의도·고속터미널·종합운동장 직결",
  "moveIn": "",
  "parking": "219대"
 },
 "luca831": {
  "id": "luca831",
  "highlights": [
   [
    "강남역 더블역세권",
    "2호선·신분당선 강남역 도보 약 2~3분"
   ],
   [
    "강남 업무 중심",
    "강남대로·테헤란로 GBD · 삼성타운·서초 법조타운"
   ],
   [
    "하이엔드 설계",
    "현대엔지니어링 · 지하 7층~지상 29층 337실 · 천장고 약 2.9m"
   ],
   [
    "루프탑 라이프",
    "루프탑 인피니티풀·가든 · 컨시어지(발레파킹·하우스키핑)"
   ],
   [
    "개발 호재",
    "롯데칠성·코오롱 부지 · 옛 정보사 부지 · 경부고속도로 지하화"
   ]
  ],
  "price": "분양가: 14억대부터",
  "name": "루카831",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/luca-hero.jpg",
  "tag": "강남역 도보 2~3분 · 하이엔드 오피스텔 337실",
  "type": "오피스텔",
  "scale": "지하 7층 ~ 지상 29층 · 1개 동",
  "count": "오피스텔 337실",
  "address": "서울특별시 강남구 역삼동 831-11번지 일원",
  "sizes": [
   "50~71㎡",
   "교육자료 기준"
  ],
  "traffic": "2호선·신분당선 강남역 도보 약 2~3분",
  "moveIn": ""
 },
 "ph1603": {
  "id": "ph1603",
  "highlights": [
   [
    "교통",
    "남부터미널역·교대역·서초역 트리플 생활권"
   ],
   [
    "준공 후 분양",
    "2025년 8월 사용승인 · 실물 보고 결정"
   ],
   [
    "공간",
    "전 세대 천장고 2.8m · 지하 커뮤니티·2층 갤러리"
   ]
  ],
  "price": "분양가: 15억대~",
  "name": "서초 PH1603",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/ph1603-building.jpg",
  "tag": "남부터미널역 생활권 · 준공 후 분양",
  "type": "도시형생활주택",
  "scale": "지하 5층 ~ 지상 16층 · 1개 동",
  "count": "도시형생활주택 124세대",
  "address": "서울특별시 서초구 서초동 1603-56 외 5필지",
  "sizes": [
   "59A · 59.70㎡",
   "59B · 59.79㎡",
   "59GA · 59.57㎡",
   "59PA · 59.63㎡",
   "59PB · 59.63㎡",
   "59C · 59.97㎡",
   "127P · 127.16㎡"
  ],
  "traffic": "남부터미널역·교대역·서초역 트리플 생활권",
  "moveIn": ""
 },
 "dk": {
  "id": "dk",
  "highlights": [
   [
    "역세권",
    "4호선 신용산역 도보 약 8분 · 1호선·경의중앙선·KTX 용산역 이용"
   ],
   [
    "투룸 설계",
    "전용 약 29.6~33.8㎡ 2룸 3베이 · 5개 타입"
   ],
   [
    "풀퍼니시드",
    "이태리 주방가구 · 빌트인 가전 · 홈IoT"
   ],
   [
    "용산 생활권",
    "아이파크몰(이마트·CGV) · 용산 중심상권 · 하이브 사옥 인근"
   ],
   [
    "자연환경",
    "한강·노들섬·용산가족공원 · 용산공원 조성 예정"
   ]
  ],
  "price": "원분양가: 9억~10억원",
  "name": "DK밸리뷰 용산",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/dk.jpg",
  "tag": "신용산역·용산역 생활권 · 투룸 오피스텔",
  "type": "오피스텔",
  "scale": "지하 2층 ~ 지상 20층 · 1개 동",
  "count": "오피스텔 83실 + 도시형생활주택 24세대",
  "address": "서울특별시 용산구 한강로3가 65-155",
  "sizes": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "traffic": "4호선 신용산역 도보 약 8분 · 1호선·경의중앙선·KTX 용산역 이용",
  "moveIn": ""
 },
 "riverfront": {
  "id": "riverfront",
  "highlights": [
   [
    "한강 프리미엄",
    "한강과 맞닿은 입지 · 영구 한강 조망(일부 세대 제외)"
   ],
   [
    "대단지 브랜드",
    "푸르지오 2,432세대 대단지 · 약 3,000평 커뮤니티"
   ],
   [
    "교통 계획",
    "서울 5호선 김포 연장(예타 통과) · 인천2호선 연장(계획) · 김포한강로·48번 국도"
   ]
  ],
  "price": "분양가: 6억대부터",
  "name": "한강 푸르지오 리버프론트",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/rf-card.jpg",
  "tag": "한강변 · 2,432세대 대단지",
  "type": "아파트",
  "scale": "지하 4층 ~ 지상 38층 · 12개 동",
  "count": "아파트 2,432세대 (오피스텔 250실 별도)",
  "address": "경기도 김포시 고촌읍 향산리 588-45 일원",
  "sizes": [
   "84㎡ (A~F)",
   "106㎡ (A·B)",
   "122㎡",
   "180㎡ (A~C)"
  ],
  "traffic": "서울 5호선 김포 연장(예타 통과) · 인천2호선 연장(계획) · 김포한강로·48번 국도",
  "moveIn": "2031년 1월 입주 예정"
 },
 "gochon": {
  "id": "gochon",
  "highlights": [
   [
    "신축 대단지",
    "고촌을 새롭게 대표하는 1,297세대 자이 브랜드 대단지"
   ],
   [
    "쾌속 교통",
    "김포IC · 올림픽대로 · 강변북로 · 고촌역 골드라인(김포공항역 1정거장)"
   ],
   [
    "파격 조건",
    "1억원대 실입주 · 500만원 정계약서 · 회사대출 최대 30%"
   ]
  ],
  "price": "분양가: 7억대~",
  "name": "고촌센트럴자이",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/gochon-overview.jpg",
  "tag": "1,297세대 자이 브랜드 대단지",
  "type": "아파트",
  "scale": "지하 2층 ~ 지상 16층 · 17개 동",
  "count": "총 1,297세대",
  "address": "경기도 김포시 고촌읍 신곡리 김포신곡6지구 A3BL",
  "sizes": [
   "63㎡",
   "76A㎡",
   "76B㎡",
   "84A㎡",
   "84B㎡",
   "105㎡"
  ],
  "traffic": "김포IC · 올림픽대로 · 강변북로 · 고촌역 골드라인(김포공항역 1정거장)",
  "moveIn": ""
 },
 "lewest": {
  "id": "lewest",
  "highlights": [
   [
    "마곡 최중심",
    "주거·업무·행정·교통이 완벽한 마곡지구 중심 입지"
   ],
   [
    "아파트형 평면",
    "3룸 82.1% · APT 59~84㎡ 유사 타입 · 발코니 약 3~8평 제공"
   ],
   [
    "캐슬 프리미엄 TOP7",
    "트리플 역세권 · 직주근접 · 테라스 특화설계 · 커뮤니티"
   ]
  ],
  "price": "분양가: 7억대~",
  "name": "마곡 롯데캐슬 르웨스트",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/lewest-hero.jpg",
  "tag": "마곡지구 최중심 · 오피스텔 876실",
  "type": "오피스텔",
  "scale": "지하 6층 ~ 지상 15층",
  "count": "오피스텔 총 876실",
  "address": "서울특별시 강서구 마곡중앙로 111",
  "sizes": [
   "45B",
   "46A",
   "57",
   "69",
   "78",
   "82B",
   "83A",
   "91A",
   "91B",
   "103"
  ],
  "moveIn": ""
 },
 "gwacheon": {
  "id": "gwacheon",
  "highlights": [
   [
    "초역세권",
    "4호선 정부과천청사역 도보 1분 · GTX-C(예정) · 과천~위례선(예정)"
   ],
   [
    "풀퍼니시드",
    "가구·가전 무상 제공(일부 타입 제외)"
   ],
   [
    "수요 맞춤",
    "1~2인 가구용 23~55㎡ 4개 타입"
   ]
  ],
  "price": "분양가: 7억대부터",
  "name": "과천청사역 한양수자인",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/gwacheon-hero.jpg",
  "tag": "정부과천청사역 도보 1분 · 총 288실",
  "type": "오피스텔",
  "scale": "지하 7층 ~ 지상 22층",
  "count": "오피스텔 288실 (일반분양 254실)",
  "address": "경기도 과천시 별양동 1-15",
  "sizes": [
   "23㎡",
   "50㎡",
   "52㎡",
   "55㎡"
  ],
  "traffic": "4호선 정부과천청사역 도보 1분 · GTX-C(예정) · 과천~위례선(예정)",
  "moveIn": ""
 },
 "brighten": {
  "id": "brighten",
  "highlights": [
   [
    "파노라마 한강뷰",
    "49층 스카이라인 · 도심에서 누리는 탁 트인 한강 조망"
   ],
   [
    "여의도 중심 입지",
    "5·9호선 여의도역 · 여의나루역 · GTX-B(예정) · 더현대·IFC몰 도보"
   ],
   [
    "하이엔드 서비스",
    "조·중식 서비스 · 하우스키핑 · 리무진 · 프리미엄 세차"
   ]
  ],
  "price": "분양가: 30억대~",
  "name": "브라이튼 여의도",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/brighton-hero.jpg",
  "tag": "여의도 MBC 부지 · 49층 한강뷰 랜드마크",
  "type": "아파트",
  "scale": "지하 6층 ~ 지상 49층",
  "count": "아파트 454세대",
  "address": "서울특별시 영등포구 국제금융로 39",
  "sizes": [
   "84㎡",
   "101㎡",
   "113㎡",
   "132㎡"
  ],
  "moveIn": ""
 },
 "thegrid": {
  "id": "thegrid",
  "highlights": [
   [
    "트리플 역세권",
    "8호선·수인분당선 복정역 · 위례신사선(예정) · 위례선 트램"
   ],
   [
    "첨단 업무지구",
    "HMG 퓨처 콤플렉스 · 강남·판교 연결"
   ],
   [
    "힐스테이트",
    "현대건설 브랜드 · CLUB HILLS 커뮤니티"
   ]
  ],
  "price": "계약금 1,000만원 정액제",
  "name": "힐스테이트 송파더그리드",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/songpa-hero.jpg",
  "tag": "복정역세권 · 오피스텔 1,393실",
  "type": "오피스텔",
  "scale": "지하 4층 ~ 지상 16층 · 10개 동",
  "count": "오피스텔 1,393실",
  "address": "서울특별시 송파구 위례중앙로 34",
  "sizes": [
   "34㎡",
   "36㎡",
   "42㎡",
   "48㎡",
   "50㎡",
   "52㎡"
  ],
  "traffic": "8호선·수인분당선 복정역 · 위례신사선(예정) · 위례선 트램",
  "moveIn": "2031년 1월 입주 예정"
 },
 "sangdong": {
  "id": "sangdong",
  "highlights": [
   [
    "상동역 생활권",
    "7호선 상동역 1번 출구 인접 · 부천터미널·중동IC 이용"
   ],
   [
    "완성된 인프라",
    "상동호수공원 · 백화점·아울렛 · 병원 등 생활시설"
   ],
   [
    "교육 환경",
    "상일초·상일중과 상동 중심 학원가 생활권"
   ]
  ],
  "price": "상담문의",
  "name": "상동역 롯데캐슬 시그니처",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/sls-sl01-2.jpg",
  "tag": "7호선 상동역 생활권 · 최고 49층 · 1,859세대",
  "type": "아파트",
  "scale": "지하 8층 ~ 지상 49층 · 7개 동",
  "count": "총 1,859세대",
  "address": "경기도 부천시 원미구 상동 540-1번지",
  "sizes": [
   "84A~F㎡",
   "113A·B㎡",
   "121㎡",
   "153P·187P·192P"
  ],
  "moveIn": ""
 },
 "hanam": {
  "id": "hanam",
  "highlights": [
   [
    "역세권",
    "지하철 5호선 연장 하남시청역 도보 10분 거리"
   ],
   [
    "미래가치",
    "3기 신도시 교산신도시·미사지구 개발 수혜"
   ],
   [
    "특화설계",
    "4Bay 판상형 아파트 · 전 호실 복층 오피스텔(천장고 약 3.8m)"
   ]
  ],
  "price": "분양가: 7억 8천만원~",
  "name": "하남시청역 성원상떼빌",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/hanam-perspective.jpg",
  "tag": "5호선 하남시청역 · 아파트+복층 오피스텔",
  "type": "주상복합",
  "scale": "지하 5층 ~ 지상 19층",
  "count": "아파트 29세대 · 오피스텔 78실 · 근린생활시설 40실",
  "address": "경기도 하남시 신장동 438-10번지 외 4필지",
  "sizes": [
   "74A",
   "119A",
   "45A",
   "45B"
  ],
  "traffic": "지하철 5호선 연장 하남시청역 도보 10분 거리",
  "moveIn": ""
 },
 "unjeong": {
  "id": "unjeong",
  "highlights": [
   [
    "파주 최대 대단지",
    "운정 최대 규모 3,250세대 단일 브랜드 아이파크"
   ],
   [
    "메디컬클러스터",
    "종합병원 사업자 공모 · 국립암센터 계약 체결"
   ],
   [
    "계약 조건",
    "계약금 1천만원(1차) · 10.15 대책 비규제 · 실거주 의무 없음"
   ]
  ],
  "price": "84타입 5억대",
  "name": "운정 아이파크 포레스트",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/unjeong-hero.jpg",
  "tag": "파주 최대 3,250세대 · 메디컬클러스터",
  "type": "아파트",
  "scale": "지하 2층 ~ 지상 29층 · 25개 동",
  "count": "총 3,250세대",
  "address": "경기도 파주시 서패동 432번지 일원 (파주메디컬클러스터 도시개발구역 A2BL)",
  "sizes": [
   "63",
   "74",
   "84A",
   "84B",
   "84C",
   "99",
   "113",
   "152-P",
   "171-P",
   "192-P",
   "197-P"
  ],
  "moveIn": "2028년 12월 입주 예정"
 },
 "onam": {
  "id": "onam",
  "highlights": [
   [
    "오남역 초역세권",
    "4호선 오남역 · 서울까지 단 2정거장 · 서울 주요 업무지구 30분대"
   ],
   [
    "대단지",
    "양지7지구 3개 단지 총 3,444세대(예정) · 최고 31층"
   ],
   [
    "안심학세권",
    "초중고 도보 3분 · 양지초 · 오남중 · 오남고"
   ]
  ],
  "price": "상담문의",
  "name": "오남역 서희스타힐스 여의재",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/onam-hero.jpg",
  "tag": "4호선 오남역 초역세권 · 3,444세대",
  "type": "아파트",
  "scale": "최고 31층 · 3개 단지 34개 동",
  "count": "총 3,444세대(예정)",
  "address": "경기도 남양주시 오남읍 양지리 101번지 일원",
  "sizes": [
   "59A",
   "59B",
   "75",
   "84"
  ],
  "traffic": "4호선 오남역 · 서울까지 단 2정거장 · 서울 주요 업무지구 30분대",
  "moveIn": ""
 },
 "wonjong": {
  "id": "wonjong",
  "highlights": [
   [
    "초더블역세권",
    "원종역 도보 1분 · 대장홍대선(예정) 환승역"
   ],
   [
    "교통호재",
    "GTX-B·D(예정) · S-BRT(예정) · 김포공항역 1정거장"
   ],
   [
    "개발호재",
    "오정군부대 개발(예정) · 대장신도시 · SK하이닉스 R&D센터(예정)"
   ]
  ],
  "price": "상담문의",
  "name": "원종역 중앙하이츠",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/wonjong-hero.jpg",
  "tag": "원종역 도보 1분 · 초더블역세권",
  "type": "아파트",
  "scale": "아파트 · 오피스텔",
  "count": "아파트 172세대 (11개 타입)",
  "address": "경기도 부천시 오정구 원종동 일원 (원종역 인근)",
  "sizes": [
   "69A",
   "69Aa",
   "68B",
   "68C",
   "63D",
   "60E",
   "59Ea",
   "68F",
   "66G",
   "65Ga",
   "63H"
  ],
  "traffic": "원종역 도보 1분 · 대장홍대선(예정) 환승역",
  "moveIn": ""
 },
 "celstone": {
  "id": "celstone",
  "highlights": [
   [
    "대림역 생활권",
    "2·7호선 대림역 · 구로구청 · 고려대 구로병원"
   ],
   [
    "전 타입 복층",
    "A·B·C 3개 타입 · 알파공간 제공"
   ],
   [
    "계약 조건",
    "계약금 5% · 중도금 50% 무이자 가능 · 잔금 45%"
   ]
  ],
  "price": "상담문의",
  "name": "씨엘스톤 더 써밋 구로구청",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/clestone-hero.jpg",
  "tag": "대림역 2·7호선 생활권 · 전 타입 복층",
  "type": "오피스텔",
  "scale": "지하 1층 ~ 지상 20층",
  "count": "오피스텔 총 152실",
  "address": "서울특별시 구로구 구로동 98-2번지",
  "sizes": [
   "A 29.93㎡",
   "B 29.85㎡",
   "C 59.72㎡"
  ],
  "moveIn": "2028년 9월 예정"
 },
 "starsella": {
  "id": "starsella",
  "highlights": [
   [
    "스타필드 청라 앞",
    "돔구장 복합쇼핑몰 스타필드 청라(27년 예정) · 코스트코"
   ],
   [
    "의료·금융 개발",
    "서울아산병원 청라(29년 개원 목표) · 하나금융타운"
   ],
   [
    "계약 조건",
    "계약금 0원(금융 혜택 시) · 중도금 60% 무이자 · 전매 가능"
   ]
  ],
  "price": "상담문의",
  "name": "푸르지오 스타셀라49",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/starsella-sunset.jpg",
  "tag": "청라 C18BL · 최고 49층 · 스타필드 청라 앞",
  "type": "오피스텔",
  "scale": "지하 5층 ~ 지상 49층 · 2개 동",
  "count": "총 522실",
  "address": "인천광역시 서구 청라동 6-7, 6-8번지 (청라국제도시 C18BL)",
  "sizes": [
   "36평 A",
   "35평 B",
   "34평 C"
  ],
  "moveIn": ""
 },
 "kaive": {
  "id": "kaive",
  "highlights": [
   [
    "서울 3정거장",
    "김포공항역 3정거장 · 마곡나루역 4정거장 · 박촌역"
   ],
   [
    "단지 앞 학세권",
    "유치원·초·중학교(예정) 한 걸음"
   ],
   [
    "계양벼리 공원",
    "약 1km 선형 문화공원(예정) 바로 앞"
   ]
  ],
  "price": "7억대부터",
  "name": "계양신도시 카이브 유보라",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/kaive-hero.jpg",
  "tag": "계양신도시 첫 민간분양 · 서울 3정거장",
  "type": "아파트",
  "scale": "지하 2층 ~ 지상 15층",
  "count": "AC3BL 614세대 · AC4BL 496세대",
  "address": "인천광역시 계양구 동양동 458-3번지 일원 (계양 테크노밸리 AC3BL·AC4BL)",
  "sizes": [
   "84A",
   "84B",
   "84C",
   "84D",
   "84E",
   "92A",
   "93A",
   "93B"
  ],
  "moveIn": "2029년 8월 예정"
 },
 "hwaseo": {
  "id": "hwaseo",
  "highlights": [
   [
    "호수 옆 입지",
    "서호공원 축만제 호수 · 여기산공원 숲 산책로"
   ],
   [
    "광역 교통",
    "1호선 화서역 · 신분당선(예정) · GTX-C 수원역"
   ],
   [
    "계약 조건",
    "계약금 2천만원 정액 · 중도금 60% 무이자 · 발코니 무상"
   ]
  ],
  "price": "상담문의",
  "name": "화서역 호수공원 아너스빌",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/hwaseo-g3.jpg",
  "tag": "서호공원 호수 옆 · 화서역 · 476세대",
  "type": "아파트",
  "scale": "지상 최고 15층 · 7개 동",
  "count": "총 476세대",
  "address": "경기도 수원시 화서역·서호공원 인근",
  "sizes": [
   "84A",
   "84B",
   "84C",
   "84D",
   "84E",
   "94A",
   "94B",
   "99A"
  ],
  "traffic": "1호선 화서역 · 신분당선(예정) · GTX-C 수원역",
  "moveIn": "2029년 10월 예정"
 },
 "zienheim": {
  "id": "zienheim",
  "highlights": [
   [
    "사우역 역세권",
    "김포골드라인 사우역 도보 약 5분"
   ],
   [
    "명문학세권",
    "김포고·김포여중 도보 · 학원 약 81개 밀집"
   ],
   [
    "장릉 숲세권",
    "유네스코 세계문화유산 장릉 숲길 인접"
   ]
  ],
  "price": "상담문의",
  "name": "사우역 지엔하임",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/zienheim-persp.jpg",
  "tag": "김포골드라인 사우역 역세권 · 385세대",
  "type": "아파트",
  "scale": "지하 3층 ~ 지상 20층 · 9개 동",
  "count": "총 385세대",
  "address": "경기도 김포시 사우동 사우4구역 공동1블록",
  "sizes": [
   "84A",
   "84B",
   "84C",
   "101A",
   "101B",
   "124P",
   "133P",
   "141P",
   "151P"
  ],
  "traffic": "김포골드라인 사우역 도보 약 5분",
  "moveIn": "2029년 4월 예정"
 },
 "clav60": {
  "id": "clav60",
  "highlights": [
   [
    "여의도 중심",
    "국회 · 한국거래소 · 금융감독원 · KBS 인접"
   ],
   [
    "WORK & STAY",
    "컨실드 도어 오피스 존 · 소셜 라운지 · 회의룸"
   ],
   [
    "60인의 특권",
    "운영 서비스 1년 무상 · 바우처 최대 2천만원 · 중도금 무이자"
   ]
  ],
  "price": "상담문의",
  "name": "더 클라브 60",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/clav60-tower.jpg",
  "tag": "여의도 WORK & STAY · 60실 하이엔드",
  "type": "오피스텔",
  "scale": "지하 4층 ~ 지상 13층 · 1개 동",
  "count": "오피스텔 60호실",
  "address": "서울특별시 영등포구 여의도동 14-23",
  "sizes": [
   "31㎡",
   "51㎡",
   "59㎡",
   "84㎡"
  ],
  "moveIn": ""
 },
 "roche": {
  "id": "roche",
  "highlights": [
   [
    "서울원 중심",
    "광운대역세권 서울원 복합개발 · 호텔·쇼핑몰·오피스"
   ],
   [
    "웰니스 라이프",
    "메디컬 · 스마트 · 커뮤니티 · 컨시어지 서비스"
   ],
   [
    "라이프 멤버십",
    "IPARK 리조트 · 호텔 · 아이파크몰 프리미엄 멤버십"
   ]
  ],
  "price": "상담문의",
  "name": "서울원 파크로쉬",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/roche-hero.jpg",
  "tag": "서울원 웰니스 레지던스 · 최고 49층 768세대",
  "type": "시니어 레지던스",
  "scale": "지하 3층 ~ 지상 49층 · 2개동",
  "count": "총 768세대",
  "address": "서울특별시 노원구 화랑로45길 145 일원 (서울원)",
  "sizes": [
   "70",
   "73",
   "80"
  ],
  "moveIn": ""
 },
 "bluming": {
  "id": "bluming",
  "highlights": [
   [
    "천안삼거리공원",
    "공원 앞 숲세권 · 천안 도심 접근"
   ],
   [
    "HUG 보증",
    "주택도시보증공사 임대보증금 전액 변제 가능"
   ],
   [
    "세금 부담 없음",
    "취득세·양도세·종부세 부담 없이 10년 거주"
   ]
  ],
  "price": "상담문의",
  "name": "천안삼거리공원 벽산블루밍",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/bluming-aerial.jpg",
  "tag": "10년 장기일반 민간임대 · 758세대",
  "type": "민간임대 아파트",
  "scale": "지하 2층 ~ 지상 25층 · 9개 동",
  "count": "공동주택 758세대",
  "address": "충청남도 천안시 동남구 삼룡동 218-1번지 일원 (삼룡2지구 1BL)",
  "sizes": [
   "65A",
   "65B",
   "84A"
  ],
  "moveIn": ""
 },
 "raon": {
  "id": "raon",
  "highlights": [
   [
    "중화역 초역세권",
    "7호선 중화역 도보 2분 · 상봉역 KTX · GTX-B(예정)"
   ],
   [
    "원스톱 인프라",
    "코스트코 · 홈플러스 · 이마트 · CGV"
   ],
   [
    "다양한 평면",
    "소형부터 중대형 · 일부 펜트하우스(복층)"
   ]
  ],
  "price": "상담문의",
  "name": "중화역 라온프라이빗 센트로",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/raon-hero.jpg",
  "tag": "7호선 중화역 초역세권 · 아파트 176세대 + 오피스텔 74실",
  "type": "아파트 · 오피스텔",
  "scale": "아파트 · 오피스텔 복합단지",
  "count": "아파트 176세대(일반분양 113세대) · 오피스텔 74실",
  "address": "서울특별시 중랑구 중화동 303-9번지 일대",
  "sizes": [
   "아파트 전용 45~126㎡",
   "오피스텔 전용 20~59㎡"
  ],
  "traffic": "7호선 중화역 도보 2분 · 상봉역 KTX · GTX-B(예정)",
  "moveIn": ""
 },
 "detre": {
  "id": "detre",
  "highlights": [
   [
    "호수뷰 프리미엄",
    "옥정호수공원 바로 앞 · 최고 49층 · 유리난간 통창(일부 호실)"
   ],
   [
    "초역세권",
    "7호선 옥정중앙역(예정) 단지 직접 연결 협약"
   ],
   [
    "멀티 발코니",
    "양주옥정 최초 실내형 발코니 · 아파트 84㎡보다 넓은 공간"
   ]
  ],
  "price": "상담문의",
  "name": "옥정중앙역 디에트르 Ⅱ",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/detre-hero.jpg",
  "tag": "7호선 옥정중앙역(예정) 직접 연결 · 최고 49층 호수뷰 · 오피스텔 853실",
  "type": "주거형 오피스텔",
  "scale": "지하 5층 ~ 지상 49층 · 18개 동 중 오피스텔 3개 동",
  "count": "오피스텔 853실 (디에트르 메가시티 총 3,660세대)",
  "address": "경기도 양주시 옥정동 962-9 외 1필지",
  "sizes": [
   "119㎡ OA · OB · OC"
  ],
  "traffic": "7호선 옥정중앙역(예정) 단지 직접 연결 협약",
  "moveIn": ""
 },
 "brownstone": {
  "id": "brownstone",
  "highlights": [
   [
    "염창역 급행 역세권",
    "9호선 급행 여의도 약 8분 · 신논현 약 23분"
   ],
   [
    "목동 학원가 학세권",
    "교육특구 목동 생활권"
   ],
   [
    "용왕산 공세권",
    "용왕산·달마을공원 인접"
   ]
  ],
  "price": "5.6억~13.2억",
  "name": "브라운스톤 목동",
  "img": "https://brownstone-mokdong.vercel.app/images/bs/hero.jpg",
  "tag": "9호선 염창역 역세권 · 85세대",
  "type": "아파트",
  "scale": "지하 2층 ~ 지상 5~10층 · 2개동",
  "count": "총 85세대 (일반분양 29세대)",
  "address": "서울특별시 양천구 목동 557번지 일원",
  "sizes": [
   "38",
   "39",
   "44",
   "49",
   "59",
   "70",
   "81",
   "84B"
  ],
  "traffic": "9호선 급행 여의도 약 8분 · 신논현 약 23분",
  "moveIn": "2027년 1월 예정"
 },
 "parkside": {
  "id": "parkside",
  "highlights": [
   [
    "용산공원 바로 앞",
    "약 303만㎡ 용산공원과 맞닿은 입지 · 6호선 녹사평역 인근"
   ],
   [
    "더파크사이드 클럽",
    "로즈우드서울이 직접 운영하는 입주민 전용 어메니티 클럽"
   ],
   [
    "MXD 복합단지",
    "호텔 · 39,000㎡ 몰 · 330m 더파크사이드 웨이 · 아트&컬처 스페이스"
   ]
  ],
  "price": "상담문의",
  "name": "더파크사이드 스위트",
  "img": "https://www.theparksideseoul.com/suites_resource/img/etc/home-visual.jpg",
  "tag": "용산공원 정면 · 더파크사이드 서울 오피스텔 775실",
  "type": "오피스텔",
  "scale": "복합단지 지하 7층 ~ 지상 20층 · 11개 동",
  "count": "오피스텔 4개동 775실",
  "address": "서울특별시 용산구 이태원동 22-34 일대 (유엔사 부지)",
  "sizes": [
   "53~56㎡",
   "61~69㎡",
   "70~84㎡",
   "94~105㎡",
   "펜트 183~185㎡"
  ],
  "moveIn": "2027년 6월 예정"
 },
 "baekwoon": {
  "id": "baekwoon",
  "highlights": [
   [
    "한 단지 두 가지 상품",
    "오피스텔 842실 + 스위트(노인복지주택) 536세대 · 1·2단지 총 1,378세대"
   ],
   [
    "백운호수 자연환경",
    "백운산·바라산·모락산에 둘러싸인 입지 · 호수 3km 둘레길 · 바라산 자연휴양림 약 5분"
   ],
   [
    "클럽 포시즌",
    "3,500여 평 규모 커뮤니티 · 라이프케어 프로그램 · 즉시 입주 가능"
   ]
  ],
  "price": "분양가: 상담 시 안내",
  "name": "백운호수 푸르지오 숲속의 아침",
  "img": "https://baekwoonlakeprugio.com/theme/grape/img/behavior0.jpg",
  "tag": "백운호수 자연 · 청계IC 인접 · 오피스텔 842실 + 스위트 536세대",
  "type": "오피스텔 · 노인복지주택",
  "scale": "1단지 지하 5층~지상 16층 · 2단지 지하 6층~지상 16층",
  "count": "총 1,378세대 (오피스텔 842실 · 스위트 노인복지주택 536세대)",
  "address": "경기도 의왕시 학의동 1195번지 일대(1단지) · 1193번지 일대(2단지)",
  "sizes": [
   "99㎡",
   "119㎡A·B·C·D·E"
  ],
  "moveIn": ""
 },
 "deokgye": {
  "id": "deokgye",
  "highlights": [
   [
    "덕계역 역세권",
    "1호선 덕계역 인근 · 회천신도시 입지"
   ],
   [
    "대단지 1,595세대",
    "49㎡ 304세대 · 84㎡ 985세대 · 122㎡ 306세대"
   ],
   [
    "신영 · 대방",
    "신영 지웰 엘리움 · 단지 배치도·커뮤니티·인테리어 안내"
   ]
  ],
  "price": "분양가: 상담 시 안내",
  "name": "양주 덕계역 신영 지웰 엘리움",
  "img": "https://lh3.googleusercontent.com/98nASiT1WpjU2R7G5xbJKkRA3EHanDgeuiy5yNANGWDuEnRco8QFCSYuZDXsIkTR5nswdC6NhKNd-kZBPj2THmAFhnw4q02fLnqqhmQnwiKsvrJmn3uCPPM=w1920-h960-n",
  "tag": "1호선 덕계역 인근 · 회천신도시 · 총 1,595세대",
  "type": "아파트",
  "scale": "총 1,595세대 대단지",
  "count": "아파트 총 1,595세대",
  "address": "경기도 양주시 회천신도시 일원 (1호선 덕계역 인근)",
  "sizes": [
   "49㎡",
   "84㎡A·B·C",
   "122㎡A·B"
  ],
  "traffic": "1호선 덕계역 인근 · 회천신도시 입지",
  "moveIn": ""
 },
 "sharphigh": {
  "id": "sharphigh",
  "highlights": [
   [
    "정자역 더블 역세권",
    "신분당선·수인분당선 정자역 도보권 · 판교·강남까지 환승 없이 이동(강남 10분대, 신사 20분대 안내)"
   ],
   [
    "분당 중심 생활 인프라",
    "신분당선 정자역 · 정자동 카페거리 · 분당중앙공원 · 현대백화점 · 분당서울대병원 · 학군 · 학원가"
   ],
   [
    "프리미엄 커뮤니티",
    "스카이라운지 · 스크린 골프 · 건식 사우나 · 게스트하우스 등 고품격 커뮤니티"
   ]
  ],
  "price": "분양가: 상담 시 안내",
  "name": "더샵 분당하이스트",
  "img": "https://thesharphigh.taeboksolution.com/img_up/shop_pds/thesharphigh/build/option/sub01-011776242823.jpg",
  "tag": "정자역 더블 역세권 · 총 1,149세대 · 일반분양 143세대",
  "type": "아파트",
  "scale": "총 1,149세대 대단지 (일반분양 143세대)",
  "count": "총 1,149세대 중 일반분양 143세대",
  "address": "경기도 성남시 분당구 정자동 90번지",
  "sizes": [
   "66㎡",
   "74㎡",
   "84㎡"
  ],
  "traffic": "신분당선·수인분당선 정자역 도보권 · 판교·강남까지 환승 없이 이동(강남 10분대, 신사 20분대 안내)",
  "moveIn": ""
 },
 "theraum": {
  "id": "theraum",
  "highlights": [
   [
    "전 세대 복층 펜트하우스",
    "층고 4.5m(상층부 1.8m) 복층 구조 · 6개 타입 · 실사용 약 91.68~113.64㎡"
   ],
   [
    "건대입구역 더블 역세권",
    "지하철 2·7호선 도보 약 2분 · 강남까지 2정거장(차량 10분대) · 롯데백화점·스타시티몰·이마트"
   ],
   [
    "프리미엄 커뮤니티",
    "인피니티 풀 · 건식 사우나 · 피트니스센터 · 다이닝 · 초미세먼지 차단 시스템"
   ]
  ],
  "price": "분양가: 10.3억~",
  "name": "건대 더 라움 펜트하우스",
  "img": "https://lh3.googleusercontent.com/0kK6uhWliBn1kXKcfIkZ9m4tZIe2VSV1wAulp3lZhXMvsv4cLyL1wf65F-tKrhCsyelBBSLoeQyBhrEsGI4GC8_3ggkbb87NF4xMbDQO1Jzv_DbyxxcIxw=w1920-h953-n",
  "tag": "건대입구역 더블 역세권 · 전 세대 복층 펜트하우스 · 층고 4.5m · 357세대",
  "type": "오피스텔",
  "scale": "지하 6층 ~ 지상 25층 · 2개 동",
  "count": "오피스텔 총 357세대 (전 세대 복층)",
  "address": "서울특별시 광진구 능동로 81 (자양동 2-3)",
  "sizes": [
   "58㎡",
   "61㎡",
   "67㎡",
   "69㎡",
   "72㎡",
   "74㎡"
  ],
  "traffic": "지하철 2·7호선 도보 약 2분 · 강남까지 2정거장(차량 10분대) · 롯데백화점·스타시티몰·이마트",
  "moveIn": ""
 },
 "insignia-retail": {
  "id": "insignia-retail",
  "highlights": [
   [
    "구반포역 도보권",
    "9호선 구반포역 도보 약 5분 · 반포·방배 생활권"
   ],
   [
    "배후 주거단지",
    "반포 재건축 주거타운 약 8천 세대 · 방배 재건축 확대"
   ],
   [
    "업종 상담",
    "병원·음식점·편의점(담배소매인 지정 여부 호실별 확인)"
   ],
   [
    "통매각 가능",
    "개별 호실부터 상가 전체 통매각까지 상담"
   ],
   [
    "분양가 협의",
    "회사 보유분 금액 협의 가능 · 호실별 분양가 안내"
   ]
  ],
  "price": "분양가: 13억~38.8억 (호실별·VAT 별도)",
  "name": "사평대로12 상가 건물명 인시그니아반포",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/insretail-hero.jpg",
  "tag": "구반포역 도보권 · 반포·방배 생활권 · 통매각 가능",
  "type": "상가 · 근린생활시설",
  "scale": "지하 1층 ~ 지상 1층 (근린생활시설 별동)",
  "count": "상가 9호실 (1층 4호실 · 지하 1층 5호실)",
  "address": "서울특별시 서초구 사평대로 12",
  "sizes": [
   "지상 1층 · 전용 24.67~32.34평",
   "지하 1층 · 전용 22.62~80.49평"
  ],
  "moveIn": ""
 },
 "vl-lewest": {
  "id": "vl-lewest",
  "highlights": [
   [
    "트리플 역세권",
    "5호선·9호선·공항철도 도보 이용 · 김포공항 5분 · 인천공항 40분"
   ],
   [
    "호텔식 서비스",
    "롯데호텔 운영 지원 · 호텔식·F&B·건강관리 등 약 60여 가지 서비스"
   ],
   [
    "의료 · 공원 인접",
    "이대서울병원·마곡 의료관광 특구 인근 · 약 15만평 보타닉 공원 인접"
   ]
  ],
  "price": "입소보증금: 7억대~",
  "name": "VL 르웨스트",
  "img": "https://bunyang-alimi.com/outputs/portal/assets/vlw-hero.jpg",
  "tag": "마곡 트리플 역세권 · 노인복지주택 810실",
  "type": "시니어 레지던스",
  "scale": "지하 6층 ~ 지상 15층 · 4개동",
  "count": "노인복지주택 총 810실",
  "address": "서울특별시 강서구 마곡동 마곡도시개발사업지구 CP3-1블록",
  "sizes": [
   "51",
   "79A",
   "79B",
   "79C",
   "81",
   "97A",
   "97B",
   "97C",
   "103",
   "149"
  ],
  "traffic": "5호선·9호선·공항철도 도보 이용 · 김포공항 5분 · 인천공항 40분",
  "moveIn": ""
 }
};
 const extra={
  "tiamo": {
    "규모": "523실 · 3개동 · 지하3~지상46층 · 시공 SGC이테크건설",
    "주차": "652대(오피스텔 597대)",
    "입주": "준공 완료",
    "교통": "7호선 커낼웨이역(예정) · 청라커낼웨이",
    "대지면적": "10,685.00㎡",
    "연면적": "91,210.66㎡"
  },
  "paragon": {
    "규모": "845세대 · 8개동 · 지하2~지상29층 · 시공 라인산업",
    "주차": "1,333대(세대당 약 1.58대)",
    "입주": "일정 문의",
    "교통": "회천중앙역 1호선(예정) · GTX-C 덕정역(예정)",
    "대지면적": "51,520.00㎡",
    "연면적": "155,130.04㎡"
  },
  "firstworld": {
    "규모": "아파트 999세대 · 오피스텔 308실(201동, 지상 48층) · 총 5개동 · 지하8~지상49층",
    "주차": "오피스텔 422대(실당 1.37대, 전체 2,027대)",
    "입주": "2029년 8월 예정",
    "교통": "상봉역 7호선·경의중앙선·경춘선·KTX·GTX-B(예정) · 망우역",
    "대지면적": "22,698.50㎡",
    "연면적": "291,688.39㎡",
    "시공": "포스코이앤씨"
  },
  "metroble": {
    "규모": "주거형 오피스텔 189실 · 2개 동 · 지하 6층~지상 34층 · 시공 현대엔지니어링",
    "주차": "총 350대 (오피스텔 280대 · 근린생활시설 70대)",
    "입주": "2031년 3월 예정",
    "교통": "8호선 단대오거리역 7번 출구 앞 · 성남 법조타운(예정) 인접",
    "대지면적": "사업부지 3,612.20㎡ (오피스텔 2,923.01㎡)",
    "연면적": "50,100.12㎡ (전체)"
  },
  "feliz": {
    "규모": "총 1,252세대 · 일반분양 414세대 · 4개동 · 지하6~지상49층 · 시공 양우건설(주)",
    "주차": "총 1,870대 (공동주택 1,702대)",
    "입주": "2031년 1월 입주 예정",
    "교통": "1호선 의정부역 · 의정부경전철 · 교외선",
    "대지면적": "21,968.50㎡",
    "연면적": "238,496.14㎡"
  },
  "oceanpark": {
    "규모": "총 1,949세대 · 일반분양 1,006세대 · 9개동 · 지하2~지상49층 · 시공 아이파크현대산업개발·현대건설·포스코이앤씨",
    "주차": "총 2,660대",
    "입주": "2030년 4월 입주 예정",
    "교통": "학익역(예정) · KTX송도역(예정) · GTX-B청학역(예정) · 능해IC-제2경인고속도로"
  },
  "elif": {
    "규모": "총 338세대 · 지하 2층~지상 25층 · 4개 동 · 계룡건설",
    "입주": "2029년 8월 예정",
    "교통": "시흥거모지구 · 신길온천역(4호선·수인분당선)",
    "시공": "계룡건설",
    "대지면적": "19,728㎡",
    "연면적": "55,214.31㎡"
  },
  "hyangnam": {
    "규모": "총 1,542세대 · 지하 3층~지상 29층 · 17개 동 · 롯데건설",
    "주차": "아파트 2,236대",
    "입주": "2029년 12월 예정",
    "교통": "향남읍 상신리 · 서해선 향남역 · 서해안고속도로 발안IC",
    "시공": "롯데건설"
  },
  "grove": {
    "규모": "총 933세대 · 지하 2층~지상 29층 · 7개 동 · KCC건설",
    "입주": "2029년 6월 예정",
    "교통": "향남읍 하길리 · 서해선 향남역 · 풍경공원",
    "시공": "KCC건설",
    "대지면적": "53,119㎡",
    "연면적": "162,010.53㎡"
  },
  "artpalace": {
    "규모": "총 835세대 중 일반분양 146세대 · 2개 동 · 지하 5층~지상 최고 36층 · 시공 롯데건설",
    "입주": "2027년 2월 입주 예정",
    "교통": "3호선 남부터미널역 · 예술의전당 맞은편",
    "시공": "롯데건설",
    "주차": "449대"
  },
  "sangok": {
    "규모": "총 2,706세대 · 지하 3층~지상 33층 · 20개 동 · GS건설, 현대건설, 코오롱글로벌",
    "주차": "아파트 3,831대",
    "입주": "2029년 12월 예정",
    "교통": "부평구 산곡동 · 7호선 산곡역 5·6번 출구 앞 · 7호선 청라 연장(계획)",
    "시공": "GS건설 · 현대건설 · 코오롱글로벌",
    "연면적": "394,760.10㎡"
  },
  "gmshops": {
    "규모": "아파트 총 2,878세대 / 최고 37층, 18개동 · 근린생활시설 총 70호실 / 일반분양 49실",
    "시공": "GS건설 · 현대건설 · SK에코플랜트",
    "입점": "2027년 7월 예정"
  },
  "foredu": {
    "규모": "총 572세대 · 지하 2층~지상 29층 · 6개 동 · 제일건설",
    "주차": "아파트 858대",
    "입주": "2029년 11월 예정",
    "교통": "광주시 탄벌동 탄벌A지구 · 이배재로·회안대로 · 수서~광주 복선전철(예정)",
    "시공": "제일건설"
  },
  "parkfore": {
    "규모": "총 482세대 · 지하 2층~지상 14층 · 10개 동",
    "입주": "2024년 12월 준공",
    "교통": "서호·여기산공원 인근 · 수원역·서수원버스터미널 이용",
    "시공": "현대엔지니어링㈜"
  },
  "seonyu": {
    "규모": "오피스텔 69실 · 도시형생활주택 29세대 · 1개동 · 지하1~지상14층",
    "입주": "2027년 3월 준공 예정",
    "교통": "9호선 선유도역 약 450m · 5호선 양평역 · 2호선 당산역",
    "대지면적": "1,091.80㎡",
    "연면적": "4,022.61㎡",
    "주차": "49대(오피스텔 34대 · 도시형생활주택 15대)",
    "시공": "시행사 직영 시공 · 선시공 후분양"
  },
  "arkoffice": {
    "규모": "오피스텔 987실(301~303동, 지상 49층) · 아파트 868세대 · 총 1,855가구 · 지하 5층~지상 49층 6개 동",
    "주차": "오피스텔 1,695대(실당 약 1.7대, 전체 3,124대)",
    "입주": "2031년 8월 예정",
    "교통": "청라국제업무단지 · 7호선 국제업무단지역(예정) · 공항철도 청라국제도시역",
    "시공": "대우건설",
    "대지면적": "35,306㎡",
    "연면적": "424,558.07㎡(오피스텔 245,645.48㎡)"
  },
  "arkapt": {
    "규모": "아파트 868세대(201~203동, 지상 44층) · 오피스텔 987실 · 총 1,855가구 · 지하 5층~지상 49층 6개 동",
    "주차": "아파트 1,389대(세대당 약 1.6대, 전체 3,124대)",
    "입주": "2031년 8월 예정",
    "교통": "청라국제업무단지 · 7호선 국제업무단지역(예정) · 공항철도 청라국제도시역",
    "시공": "대우건설",
    "대지면적": "35,306㎡",
    "연면적": "424,558.07㎡(아파트 173,952.75㎡)"
  },
  "js-tower": {
    "규모": "오피스텔 150실 · 지하5~지상14층",
    "주차": "총 112대 (기계식 76대 · 자주식 36대)",
    "입주": "준공 완료",
    "교통": "7호선 신풍역 도보 6분 · 신안산선 신풍역(예정)",
    "대지면적": "1,747.60㎡",
    "연면적": "13,512.35㎡"
  }
};
 const project=typeof projectInfo==='object'&&projectInfo?projectInfo:directory[section.id.slice('overview-'.length)];
 if(!project)return;
 const values=new Map();
 const clean=node=>node?.innerText?.trim().replace(/\s+/g,' ')||node?.textContent?.trim();
 const old=section.querySelector('dl,table');
 for(const label of old?.querySelectorAll('dt,th')||[]){
  const value=clean(label.nextElementSibling);
  if(value)values.set(clean(label),value)
 }
 for(const [key,value] of Object.entries(extra[project.id]||{}))values.set(key,value);
 const take=(...keys)=>{
  let result='';
  for(const key of keys){if(values.has(key)){result=result||values.get(key);values.delete(key)}}
  return result
 };
 const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
 const block=el('div','ov-columns'),intro=el('div','ov-intro'),facts=el('div','ov-facts');
 facts.setAttribute('role','table');facts.setAttribute('aria-label','사업개요');
 const row=(key,value)=>{
  if(!value)return;
  const line=el('div'),label=el('span','',key),info=el('b','',value);
  line.setAttribute('role','row');label.setAttribute('role','rowheader');info.setAttribute('role','cell');
  line.append(label,info);facts.append(line)
 };
 const title=project.id==='byeolnae'?'자이 브랜드타운 안의 오피스텔':project.name;
 const img=el('img');img.alt=project.name+' 대표 이미지';img.decoding='async';
 const alternate=[...root.querySelectorAll('img')].find(node=>node.src&&node.src!==project.img&&!node.closest('nav,button,form,footer')&&node.alt?.match(/조감도|투시도|전경|외관|대표/));
 img.onerror=()=>{if(alternate&&img.src!==alternate.src)img.src=alternate.src;else img.hidden=true};
 img.src=project.img;
 intro.append(img,el('strong','',title),el('span','',project.id==='byeolnae'?'별내역 8호선·경춘선 도보권, 전용 59·84·92㎡ 세 가지 면적 구성':project.tag));
 const same=[...section.querySelectorAll('figure')].find(f=>f.querySelector('img')?.src===img.src);
 if(same)same.remove();
 const originalName=take('현장명','단지명','사업명');
 const type=take('용도','유형');
 row('상품유형',type||project.type);
 row('위치',take('위치','현장 주소','대지위치','공급위치','사업지')||project.address);
 const size=take('규모','건축규모','단지규모','건설규모');
 values.delete('공급 규모'); const units=take('공급규모','세대수','공급');
 const builder=take('시공');
 const scale=[size||project.scale,units||(!size?project.count:''),builder&&!size.includes(builder)?'시공 '+builder:''].filter(Boolean);
 row('규모',scale.join(' · '));
 row('타입',take('타입','주택형')||project.sizes.join(' · '));
 row('주차',take('주차','주차대수','주차계획')||project.parking);
 row('입주',take('입주','입주예정','입주시기')||project.moveIn);
 row('교통',take('교통')||project.traffic);
 const area=take('대지면적 / 연면적')?.split(' / ')||[];
 row('대지면적',take('대지면적')||area[0]);row('연면적',take('연면적')||area[1]);
 if(originalName&&!originalName.startsWith(project.name)&&project.id!=='insignia')row('사업명',originalName);
 for(const [key,value] of values)if(!/^(분양가|공급금액|입소보증금)$/.test(key)||!termsForOverview(project.id))row(key,value);
 section.classList.add('project-overview');
 block.append(intro,facts);
 old?.remove();
 section.querySelector(':scope>h2').after(block);finishDetail(project,section,el);
}
formatOverview(sections.overview);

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
