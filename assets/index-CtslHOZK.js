var q=Object.defineProperty;var W=(t,e,s)=>e in t?q(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var T=(t,e,s)=>W(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function s(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(a){if(a.ep)return;a.ep=!0;const r=s(a);fetch(a.href,r)}})();const K="1.0.0",G="TCO-001",_="A_SOFT_DAYLIGHT",Y={width:1920,height:1080,aspectRatio:"16:9"},X={firstScreenCritical:["/media/stills/home.webp"],idlePreloadStills:["/media/stills/reception.webp","/media/stills/collection.webp","/media/stills/archive.webp"],onDemandStills:["/media/stills/obj-0027-detail.webp"],onDemandTransitions:!0,reducedMotionFallback:"crossfade-still"},Q={home:{id:"home",camera:"CAM_00_HOME",label:"HOME",still:"/media/stills/home.webp",sizeKb:91.9},reception:{id:"reception",zoneCode:"01",camera:"CAM_01_RECEPTION",label:"RECEPTION",still:"/media/stills/reception.webp",sizeKb:71.8},collection:{id:"collection",zoneCode:"02",camera:"CAM_02_COLLECTION",label:"COLLECTION",still:"/media/stills/collection.webp",sizeKb:85.6},archive:{id:"archive",zoneCode:"03",camera:"CAM_03_ARCHIVE",label:"ARCHIVE",still:"/media/stills/archive.webp",sizeKb:68.1},"obj-0027-detail":{id:"obj-0027-detail",camera:"CAM_OBJ_0027_DETAIL",label:"OBJ-0027 DETAIL",still:"/media/stills/obj-0027-detail.webp",sizeKb:81.3}},tt={"home->reception":{from:"home",to:"reception",video:"/media/transitions/home-to-reception.mp4",frames:39,fps:24,durationMs:1625,sizeMb:.81},"reception->home":{from:"reception",to:"home",video:"/media/transitions/reception-to-home.mp4",frames:39,fps:24,durationMs:1625,sizeMb:.83},"home->collection":{from:"home",to:"collection",video:"/media/transitions/home-to-collection.mp4",frames:39,fps:24,durationMs:1625,sizeMb:.87},"collection->home":{from:"collection",to:"home",video:"/media/transitions/collection-to-home.mp4",frames:39,fps:24,durationMs:1625,sizeMb:.87},"home->archive":{from:"home",to:"archive",video:"/media/transitions/home-to-archive.mp4",frames:45,fps:24,durationMs:1875,sizeMb:1.02},"archive->home":{from:"archive",to:"home",video:"/media/transitions/archive-to-home.mp4",frames:45,fps:24,durationMs:1875,sizeMb:1.08}},et={version:K,projectCode:G,lightingPreset:_,resolution:Y,loadingStrategy:X,scenes:Q,transitions:tt},M="tco_demo_borrow_state_v1",I={borrowed:!1,circulationNo:"005",dateStr:"",timestampStr:"",refCode:"TCO-005-0027"};function st(){const t=new Date,e=a=>String(a).padStart(2,"0"),s=`${t.getFullYear()}.${e(t.getMonth()+1)}.${e(t.getDate())}`,o=`${e(t.getHours())}:${e(t.getMinutes())}:${e(t.getSeconds())}`;return{dateStr:s,timestampStr:`${s} / ${o}`}}function ot(){try{const t=window.localStorage.getItem(M);if(!t)return{...I};const e=JSON.parse(t);return typeof e.borrowed!="boolean"?{...I}:{borrowed:e.borrowed,circulationNo:typeof e.circulationNo=="string"?e.circulationNo:"005",dateStr:typeof e.dateStr=="string"?e.dateStr:"",timestampStr:typeof e.timestampStr=="string"?e.timestampStr:"",refCode:typeof e.refCode=="string"?e.refCode:"TCO-005-0027"}}catch{return{...I}}}function at(t){try{window.localStorage.setItem(M,JSON.stringify(t))}catch{}}function it(){try{window.localStorage.removeItem(M)}catch{}return{...I}}const nt=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;class rt{constructor(){T(this,"state",{currentScene:"home",targetScene:null,isTransitioning:!1,reducedMotion:nt(),drawer:null,transitionNote:null,activeView:"spatial",passportOpen:!1,passportZoomed:!1,selectedStampNo:null,activeTimelineIndex:3,borrowDemo:ot(),justStamped:!1});T(this,"listeners",new Set);typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",s=>{this.patch({reducedMotion:s.matches})})}getState(){return this.state}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}patch(e){this.state={...this.state,...e},this.listeners.forEach(s=>s(this.state))}openDrawer(e){this.patch({drawer:e})}setActiveView(e,s){this.patch({activeView:e,drawer:null,passportOpen:(s==null?void 0:s.passportOpen)??(e==="passport"?this.state.passportOpen:!1),passportZoomed:!1,selectedStampNo:null,activeTimelineIndex:typeof(s==null?void 0:s.timelineIndex)=="number"?s.timelineIndex:this.state.activeTimelineIndex,justStamped:!1})}confirmBorrowDemo(){if(this.state.borrowDemo.borrowed)return;const{dateStr:e,timestampStr:s}=st(),o={borrowed:!0,circulationNo:"005",dateStr:e,timestampStr:s,refCode:"TCO-005-0027"};at(o),this.patch({borrowDemo:o,justStamped:!0,activeView:"borrow"})}resetBorrowDemo(){const e=it();this.patch({borrowDemo:e,justStamped:!1,selectedStampNo:null})}setSceneImmediate(e){this.patch({currentScene:e,targetScene:null,isTransitioning:!1,drawer:null,transitionNote:null,activeView:"spatial",justStamped:!1})}}const i=new rt,E=et;function u(t){const e=t.replace(/^\/+/,""),s="./";return`${s.endsWith("/")?s:`${s}/`}${e}`}class lt{constructor(e,s){T(this,"stillImg");T(this,"videoEl");T(this,"preloadedUrls",new Set);this.stillImg=e,this.videoEl=s;const o=u(E.scenes.home.still);this.stillImg.src=o,this.preloadedUrls.add(o),this.scheduleIdlePreload()}scheduleIdlePreload(){const e=()=>{for(const s of E.loadingStrategy.idlePreloadStills){const o=u(s);if(this.preloadedUrls.has(o))continue;const a=new Image;a.decoding="async",a.src=o,this.preloadedUrls.add(o)}};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:2500}):setTimeout(e,1200)}prefetchTransition(e,s){const o=this.resolveRoute(e,s);for(const a of o){const r=u(a.video);if(this.preloadedUrls.has(r))continue;const n=document.createElement("link");n.rel="prefetch",n.as="video",n.href=r,document.head.appendChild(n),this.preloadedUrls.add(r)}}resolveRoute(e,s){if(e===s)return[];const o=E.transitions[`${e}->${s}`];if(o)return[o];const a=E.transitions[`${e}->home`],r=E.transitions[`home->${s}`];return a&&r?[a,r]:[]}async navigateTo(e){var r;const s=i.getState();if(s.isTransitioning||s.currentScene===e)return;const o=this.resolveRoute(s.currentScene,e),a=u(E.scenes[e].still);i.patch({drawer:null,isTransitioning:!0,targetScene:e,transitionNote:null});for(const n of o){const d=new Image;d.src=u(E.scenes[n.to].still),(r=d.decode)==null||r.call(d).catch(()=>{})}if(s.reducedMotion||o.length===0){await this.crossfadeToStill(a),i.setSceneImmediate(e);return}try{for(const n of o){const d=u(E.scenes[n.to].still);await this.playSegmentSeamless(u(n.video),d,n.durationMs)}i.setSceneImmediate(e)}catch{this.hideVideoImmediate(),await this.crossfadeToStill(a),i.patch({currentScene:e,targetScene:null,isTransitioning:!1,transitionNote:"STATIC FALLBACK ACTIVE"})}}playSegmentSeamless(e,s,o){return new Promise((a,r)=>{const n=this.videoEl;let d=!1,b=!1;const f=()=>{clearTimeout(c),n.onended=null,n.onerror=null,n.onloadeddata=null,n.onplaying=null},v=()=>{d||(d=!0,f(),r(new Error(`Video playback failed: ${e}`)))},O=()=>{b||d||(b=!0,n.classList.add("is-playing"))},c=window.setTimeout(v,Math.max(6e3,o+4e3));n.onerror=v,n.onended=async()=>{d||(d=!0,f(),await this.commitStillImage(s),this.hideVideoImmediate(),a())},n.onplaying=()=>{typeof n.requestVideoFrameCallback=="function"?n.requestVideoFrameCallback(()=>O()):requestAnimationFrame(()=>requestAnimationFrame(()=>O()))},n.onloadeddata=()=>{const l=n.play();l&&typeof l.catch=="function"&&l.catch(v)},n.classList.remove("is-playing"),n.pause(),n.src=e,n.load()})}hideVideoImmediate(){this.videoEl.classList.remove("is-playing"),this.videoEl.pause()}async commitStillImage(e){this.stillImg.src!==new URL(e,window.location.href).href&&(this.stillImg.src=e);try{await this.stillImg.decode()}catch{await this.waitImageReady(this.stillImg)}await new Promise(s=>requestAnimationFrame(()=>s()))}async crossfadeToStill(e){this.stillImg.classList.add("is-fading"),await new Promise(s=>setTimeout(s,160)),await this.commitStillImage(e),this.stillImg.classList.remove("is-fading")}waitImageReady(e){return e.complete&&e.naturalWidth>0?Promise.resolve():new Promise(s=>{const o=()=>{e.onload=null,e.onerror=null,s()};e.onload=o,e.onerror=o})}}const ct="南京艺术学院 · 校园艺术资源共享与循环利用协会（筹）",dt="《艺术政策与法律法规》2026年秋季学期课程实践项目",pt="ARCHIVE NO. 001",mt="OBJECTS IN TRANSIT.",ut={subtitle:"A STUDENT-RUN CREATIVE COMMONS.",taglineEn:"Not everything needs to be owned.",taglineZh:"不是所有东西都需要拥有。"},vt=[{code:"01",id:"borrow",title:"BORROW",titleZh:"借用",summaryEn:"REUSABLE STUDIO OBJECTS / ACTIVE CIRCULATION",summaryZh:"面向可重复使用的创作物料（背景布、展架、道具、造型服装等）。凭学生证登记一页纸借用协议，零押金与守约信用记录并行，附带《物件护照》记录每一次创作履历。",rules:["适用范围：影像、时尚、展览、演艺类可循环物料（首年暂不纳入精密摄影/灯光器材）。","凭证文本：一页纸《物品借用协议》，明确标的、期限、用途、损坏修复优先与上限赔付。","交互说明：核心物件 OBJ-0027 支持完整模拟借用闭环（将于 P04–P05 正式开放）。"],interactiveSimulation:!0},{code:"02",id:"take",title:"TAKE",titleZh:"领取",summaryEn:"AVAILABLE TO ALL CAMPUS CREATIVES",summaryZh:"面向可消耗类创作余料（剩余布头、特种纸、边角板材、线材等）。凭学生证免费领取，实行每人每次限三件并登记用途，防止囤积型消耗。",rules:["适用范围：材料类可消耗余料，以及迎新周「新生补给站」专场物料。","防囤积机制：每人每次限领三件、登记使用用途，高频领取者由运营团队友善提醒。","交互说明：本机制为概念制度展示，不展开独立申领后台。"],interactiveSimulation:!1},{code:"03",id:"deposit",title:"DEPOSIT",titleZh:"寄存 / 捐赠",summaryEn:"CONTRIBUTE UNUSED MATERIALS & TOOLS",summaryZh:"支持学生保留所有权的短期寄存，或毕业季/结课季清仓无偿捐赠入库。现场估值拍照、粘贴唯一编号并建立《物件护照》，让闲置物料重新进入校园创作流转。",rules:["寄存协议：写明所有权不转移、公社保管责任及取回期限；逾期 30 日未取经公示 30 日后按章处置。","捐赠确认：自愿无偿、权属清晰，保留投入使用前撤回权利；公社严守不收购、不转售、不代卖红线。","交互说明：本机制为概念制度展示，不采集真实个人身份信息。"],interactiveSimulation:!1}],h={institution:ct,course:dt,archiveNo:pt,coreConcept:mt,studioMeta:ut,mechanisms:vt},ht=[{id:"OBJ-0027",nameEn:"RED VELVET BACKDROP",nameZh:"红色绒面背景布",category:"IMAGE",categoryZh:"影像 / 织物 / 舞台",material:"VELVET POLYESTER",materialZh:"绒面涤纶",dimensions:"300 × 400 CM",source:"服装设计专业 2022 级学生捐赠",status:"AVAILABLE",circulationCount:4,totalDaysOut:27,isHero:!0,shelfSlot:"BAY 01 / LEVEL 03",descriptionZh:"两年内跨越服装、戏剧、影视、摄影四个专业与四种用途的核心策展物件。已建立完整《物件护照》与四条流转履历。"},{id:"OBJ-0014",nameEn:"EXPERIMENTAL GARMENT",nameZh:"米白色解构实验风衣",category:"FASHION",categoryZh:"时尚 / 造型服装",material:"COTTON CANVAS",materialZh:"米白棉质帆布（概念演示参数）",dimensions:"FREE SIZE / 112 CM",source:"服装与服饰设计专业结课展捐赠（概念演示）",status:"IN TRANSIT",circulationCount:3,totalDaysOut:18,isHero:!1,shelfSlot:"BAY 02 / GARMENT ROD",descriptionZh:"用于造型拍摄与实验影像的解构主义长款外套，支持借用流转（基础空间展示物件）。"},{id:"OBJ-0031",nameEn:"PLYWOOD DISPLAY PLINTH",nameZh:"桦木胶合板展陈底座",category:"EXHIBITION",categoryZh:"展览 / 展陈底座",material:"BIRCH PLYWOOD",materialZh:"18mm 桦木多层胶合板（概念演示参数）",dimensions:"84 × 48 × 38 CM",source:"毕业季清仓回收（概念演示）",status:"AVAILABLE",circulationCount:2,totalDaysOut:14,isHero:!1,shelfSlot:"BAY 02 / LEVEL 01",descriptionZh:"模块化展陈木箱底座，适用于雕塑、装置及小型课程作品展陈（基础空间展示物件）。"},{id:"OBJ-0019",nameEn:"BIRCH WOOD OFFCUTS",nameZh:"桦木创作余料捆",category:"MATERIAL",categoryZh:"材料 / 边角板材",material:"SOLID BIRCH / PINE",materialZh:"桦木及松木余料（概念演示参数）",dimensions:"ASSORTED / 45 CM",source:"雕塑与木工坊结课余料（概念演示）",status:"TAKE",circulationCount:7,totalDaysOut:0,isHero:!1,shelfSlot:"BAY 01 / LEVEL 02",descriptionZh:"可消耗型木质创作余料，面向全校学生免费领取（TAKE），每人每次限领三件。"},{id:"OBJ-0021",nameEn:"SEAMLESS PAPER ROLLS",nameZh:"摄影无缝背景纸卷",category:"IMAGE",categoryZh:"影像 / 摄影道具",material:"MATTE ARCHIVAL PAPER",materialZh:"哑光摄影纸卷（概念演示参数）",dimensions:"50 CM × ASSORTED",source:"影视摄影结课季回收（概念演示）",status:"AVAILABLE",circulationCount:5,totalDaysOut:21,isHero:!1,shelfSlot:"BAY 01 / LEVEL 02",descriptionZh:"多色调桌面静物与小尺度背景纸卷，支持跨专业循环借用。"}],bt={objects:ht},ft="THE LIVING ARCHIVE.",Ot="Every object has a past. Every creator is a destination.",Et="每一件物件都有来处，每一位创作者都是它的下一站。",wt=[{code:"01",id:"object-records",title:"OBJECT RECORDS",titleZh:"物件档案总目",note:"每件入库物料均获唯一四位等宽编号（前缀 OBJ-）、实体挂牌与专属《物件护照》，将“库存”转化为“有履历的校园创作藏品”。",items:["OBJ-0027 · 红色绒面背景布 · IMAGE · 可借用 · 已流转 4 次","OBJ-0014 · 米白色解构实验风衣 · FASHION · 流转中 · 已流转 3 次","OBJ-0031 · 桦木胶合板展陈底座 · EXHIBITION · 可借用 · 已流转 2 次","OBJ-0019 · 桦木创作余料捆 · MATERIAL · 免费领取（TAKE）","OBJ-0021 · 摄影无缝背景纸卷 · IMAGE · 可借用 · 已流转 5 次"]},{code:"02",id:"circulation-logs",title:"CIRCULATION LOGS",titleZh:"流转记录（OBJ-0027 示范履历）",note:"依据正式策划书 ARCHIVE NO. 001 记录的示范流转链条（概念演示数据）：",items:["01 / 2024.11 — 服装作品集拍摄（FASHION PORTFOLIO · 服装设计专业）","02 / 2025.04 — 实验戏剧《夜航》舞台布景（THEATRE / 夜航 · 戏剧舞美）","03 / 2025.06 — 时尚短片《渡》内景（FASHION FILM / 渡 · 影视创作）","04 / 2025.11 — 摄影装置《红》主体材料（PHOTOGRAPHIC INSTALLATION / 红 · 摄影专业）"]},{code:"03",id:"creator-photos",title:"CREATOR PHOTOS",titleZh:"创作者作品留档与授权规则",note:"依据《中华人民共和国著作权法》与《个人信息保护法》建立最小必要与书面授权机制：",items:["每一张进入《物件护照》或墙面展陈的作品照片，须取得创作者本人书面授权。","授权范围严格限定为「仅用于物件档案展示与公社非商业宣传」，作者可随时撤回并在 7 日内下线。","公社仅享有自编档案目录与策展文本的汇编层面权利，绝不主张物件本身及他人作品的著作权。","借还登记遵循最小必要原则，学期结束后对非必要个人字段做脱敏处理，仅保留统计数据。"]},{code:"04",id:"commons-charter",title:"COMMONS CHARTER",titleZh:"公社章程与合规底线",note:"依据《高校学生社团建设管理办法》《民法典》合同编与《消防法》建立轻资产治理制度：",items:["身份定位：校内注册学生社团，挂靠艺术实践中心或美术馆；限校内活动、不对外募资、不以营利为目的。","交易红线：公社不收购、不转售、不代卖；所有流转落入借用、寄存、捐赠三类一页纸格式文本。","资金与制衡：押金须报批并独立专户记账（归还验收后 3 个工作日原路退还）；CFO 拥有支出否决权，大额支出与章程修订须三人联署。","安全与换届：主通道净宽 ≥ 1.2 m、灭火器月检；换届强制执行「档案移交清单」与「离任审计」。"]}],A={archiveTitle:ft,subtitleEn:Ot,subtitleZh:Et,sections:wt};function g(t=56,e="tco-mark"){return`
    <svg
      class="${e}"
      width="${t}"
      height="${t}"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="THE COMMON OBJECT. 物件公社 品牌标识"
      role="img"
    >
      <rect x="4" y="4" width="38" height="38" fill="#202020" />
      <rect x="48" y="4" width="38" height="38" fill="#202020" />
      <rect x="4" y="48" width="38" height="38" fill="#202020" />
      <rect
        x="52"
        y="53"
        width="38"
        height="38"
        fill="#FF5100"
        transform="rotate(-14 71 72)"
      />
    </svg>
  `}function N(t=16){return`
    <svg
      class="tco-mark-mini"
      width="${t}"
      height="${t}"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="38" height="38" fill="currentColor" />
      <rect x="48" y="4" width="38" height="38" fill="currentColor" />
      <rect x="4" y="48" width="38" height="38" fill="currentColor" />
      <rect x="52" y="53" width="38" height="38" fill="#FF5100" transform="rotate(-14 71 72)" />
    </svg>
  `}const gt=bt.objects,z=h.mechanisms,Tt=A.sections;function w(t){return gt.find(e=>e.id===t)}function C(t){return t.borrowDemo.borrowed?{en:"BORROWED",zh:"已借出",count:5}:{en:"AVAILABLE",zh:"可借用",count:4}}function S(t){switch(t){case"AVAILABLE":return"可借用";case"IN TRANSIT":return"流转中";case"TAKE":return"免费领取";case"BORROWED":return"已借出"}}function yt(t,e){const s=t.isHero,o=s?C(e):null,a=o?`${o.en} ${o.zh}`:`${t.status} ${S(t.status)}`,r=o?o.count:t.circulationCount;return{tag:`${t.id} · ${t.shelfSlot}`,titleEn:t.nameEn,titleZh:t.nameZh,badge:a,image:s?u("/media/stills/obj-0027-detail.webp"):void 0,meta:[{label:"CATEGORY 分类",value:`${t.category} / ${t.categoryZh}`},{label:"MATERIAL 材质",value:`${t.material} · ${t.materialZh}`},{label:"DIMENSIONS 尺寸",value:t.dimensions},{label:"SOURCE 来源",value:t.source},{label:"CIRCULATION 流转",value:`已流转 ${r} 次`}],body:t.descriptionZh,footerNote:s?"核心交互物件 · 可前往物件详情页查阅《物件护照》、流转时间轴与模拟借用闭环。":"基础空间展示物件（概念演示数据）· 仅核心物件 OBJ-0027 开放完整护照与模拟借用闭环。"}}function k(t){const e=z.find(s=>s.id===t);return e?{tag:`RECEPTION 接待区 · ${e.code} / ${e.title} ${e.titleZh}`,titleEn:`${e.code} / ${e.title}`,titleZh:e.titleZh,subtitle:e.summaryEn,badge:e.interactiveSimulation?"可体验模拟借用":"制度说明",body:e.summaryZh,bullets:e.rules,footerNote:`${h.institution} · ${h.archiveNo}`}:null}function H(t,e){const s=Tt.find(a=>a.id===t);if(!s)return null;const o=[...s.items];return t==="circulation-logs"&&e.borrowDemo.borrowed&&o.push(`05 / ${e.borrowDemo.dateStr} — 你的模拟借用登记（CIRCULATION NO. ${e.borrowDemo.circulationNo} · 演示状态已同步）`),{tag:`ARCHIVE 档案区 · ${s.code} / ${s.title} ${s.titleZh}`,titleEn:s.title,titleZh:s.titleZh,body:s.note,bullets:o,footerNote:`${h.course} · 概念演示数据与正式策划制度并行展示`}}function Ct(t){const e=w("OBJ-0027"),s=w("OBJ-0014"),o=C(t);return`
    <div class="scene-layer scene-home" data-scene="home">
      <div class="swiss-grid-lines" aria-hidden="true"></div>

      <header class="hero-masthead">
        <div class="masthead-left-rail">
          ${g(54,"tco-mark-hero")}
          <div class="masthead-meta mono">
            <span>60 m²</span>
            <span>THE CREATIVE COMMONS</span>
            <span>STUDIO 01</span>
          </div>
        </div>
        <div class="masthead-title-block">
          <h1 class="display-title">THE<br />COMMON<br />OBJECT.</h1>
          <p class="display-title-zh">物件公社</p>
          <div class="masthead-statement">
            <p class="stmt-strong">${h.studioMeta.subtitle}</p>
            <p class="stmt-sub">${h.studioMeta.taglineEn} · ${h.studioMeta.taglineZh}</p>
          </div>
        </div>
      </header>

      <!-- 空间热点 01：RECEPTION -->
      <div class="hotspot-group" style="left: 14.5%; top: 53.5%;">
        <button class="zone-pin" data-nav="reception" type="button">
          <span class="orange-sq" aria-hidden="true"></span>
          <span class="zone-pin-label">[01] RECEPTION 接待区</span>
        </button>
        <div class="zone-sublinks">
          <button class="sublink-pill" data-nav="reception" type="button">
            <span class="sq-sm"></span><span>01 / BORROW 借用</span><span class="arrow">→</span>
          </button>
          <button class="sublink-pill" data-nav="reception" type="button">
            <span class="sq-sm"></span><span>02 / TAKE 领取</span><span class="arrow">→</span>
          </button>
          <button class="sublink-pill" data-nav="reception" type="button">
            <span class="sq-sm"></span><span>03 / DEPOSIT 寄存</span><span class="arrow">→</span>
          </button>
        </div>
      </div>

      <!-- 空间热点 02：COLLECTION -->
      <div class="hotspot-group" style="left: 54.5%; top: 21.5%;">
        <button class="zone-pin" data-nav="collection" type="button">
          <span class="orange-sq" aria-hidden="true"></span>
          <span class="zone-pin-label">[02] COLLECTION 陈列区</span>
        </button>
      </div>

      <!-- 空间锚点：OBJ-0027 红布 -->
      <button class="object-tag-pin" style="left: 47.5%; top: 50.8%;" data-nav="collection" type="button">
        <span class="sq-sm"></span>
        <span class="mono">→ ${e.id} / ${o.en} ${o.zh}</span>
      </button>

      <!-- 空间锚点：OBJ-014 实验服装 -->
      <button class="object-tag-pin" style="left: 68.5%; top: 44.5%;" data-object="OBJ-0014" type="button">
        <span class="sq-sm"></span>
        <span class="mono">→ ${s.id} / ${s.status} ${S(s.status)}</span>
      </button>

      <!-- 空间热点 03：ARCHIVE -->
      <div class="hotspot-group" style="left: 80.5%; top: 37.5%;">
        <button class="zone-pin" data-nav="archive" type="button">
          <span class="orange-sq" aria-hidden="true"></span>
          <span class="zone-pin-label">[03] ARCHIVE 档案区</span>
        </button>
      </div>
    </div>
  `}function It(){return`
    <div class="scene-layer scene-reception" data-scene="reception">
      <header class="zone-masthead">
        <div class="zone-masthead-top">
          ${g(46,"tco-mark-zone")}
          <div>
            <h1 class="display-title-md">THE<br />COMMON<br />OBJECT.</h1>
            <p class="display-title-zh-md">物件公社</p>
          </div>
        </div>
        <div class="zone-copy">
          <p class="stmt-strong">${h.studioMeta.subtitle}</p>
          <p class="stmt-sub">${h.studioMeta.taglineEn} · ${h.studioMeta.taglineZh}</p>
          <p class="stmt-concept">${h.coreConcept} 流转中的物件</p>
          <p class="mono zone-footnote">60 m² / STUDIO 01<br />THE CREATIVE COMMONS<br />RECEPTION AREA 接待区</p>
        </div>
      </header>

      <section class="reception-wall-panel" aria-label="资源流转机制">
        <div class="wall-section-tag">
          <span class="orange-sq"></span>
          <span>[01] RECEPTION 接待区</span>
        </div>
        <div class="mechanism-list">
          ${z.map(t=>`
            <button class="mechanism-row" data-mechanism="${t.id}" type="button">
              <div class="mechanism-row-head">
                <span class="mechanism-title">${t.code} / ${t.title} <span class="mechanism-title-zh">${t.titleZh}</span></span>
                <span class="mechanism-arrow">→</span>
                <span class="orange-sq-md"></span>
              </div>
              <p class="mechanism-sub mono">${t.summaryEn}</p>
            </button>
          `).join("")}
        </div>
      </section>
    </div>
  `}function At(t){const e=w("OBJ-0027"),s=w("OBJ-0014"),o=w("OBJ-0031"),a=C(t);return`
    <div class="scene-layer scene-collection" data-scene="collection">
      <header class="collection-header">
        <div class="compact-brand">
          ${g(38,"tco-mark-compact")}
          <div>
            <p class="compact-brand-name">THE COMMON OBJECT. 物件公社</p>
            <p class="mono compact-brand-sub">OBJECTS IN TRANSIT. / 60 m² / STUDIO 01</p>
          </div>
        </div>
        <h1 class="zone-big-label">[02] COLLECTION <span class="zone-big-zh">陈列区</span></h1>
      </header>

      <div class="grid-coord-tag mono">SECTION: COLLECTION / GRID 02-B</div>

      <!-- 核心物件 OBJ-0027 强焦点交互卡片 -->
      <div class="hero-object-callout" style="left: 44.5%; top: 44.5%;">
        <div class="callout-leader" aria-hidden="true"></div>
        <div class="callout-box">
          <div class="callout-head">
            <span class="orange-sq-md"></span>
            <span class="mono callout-id">${e.id}</span>
          </div>
          <p class="callout-name">${e.nameEn}</p>
          <p class="callout-name-zh">${e.nameZh}</p>
          <p class="mono callout-status ${t.borrowDemo.borrowed?"text-orange":""}">
            ${a.en} · ${a.zh}
          </p>
          <button class="callout-action" data-open-detail="OBJ-0027" type="button">
            <span>VIEW DETAIL &amp; PASSPORT 查看详情与护照 →</span>
            <span class="sq-sm"></span>
          </button>
        </div>
      </div>

      <!-- 基础展示物件 OBJ-014 -->
      <button class="object-tag-pin" style="left: 71.5%; top: 45.5%;" data-object="OBJ-0014" type="button">
        <span class="sq-sm"></span>
        <span class="mono">→ ${s.id} / ${s.status} ${S(s.status)}</span>
      </button>

      <!-- 基础展示物件 OBJ-031 -->
      <button class="object-tag-pin" style="left: 60.5%; top: 82.0%;" data-object="OBJ-0031" type="button">
        <span class="sq-sm"></span>
        <span class="mono">→ ${o.id} / ${o.status} ${S(o.status)}</span>
      </button>
    </div>
  `}function St(){return`
    <div class="scene-layer scene-archive" data-scene="archive">
      <header class="zone-masthead">
        <div class="zone-masthead-top">
          ${g(46,"tco-mark-zone")}
          <div>
            <h1 class="display-title-md">THE<br />COMMON<br />OBJECT.</h1>
            <p class="display-title-zh-md">物件公社</p>
          </div>
        </div>
        <div class="zone-copy">
          <p class="stmt-strong">${A.archiveTitle}</p>
          <p class="stmt-sub">${A.subtitleEn}</p>
          <p class="stmt-sub">${A.subtitleZh}</p>
          <p class="mono zone-footnote">STUDIO 01 / ARCHIVE SECTION 档案区 · 60 m²</p>
        </div>
      </header>

      <div class="wall-section-tag archive-tag" style="left: 52%; top: 21%;">
        <span class="orange-sq"></span>
        <span>[03] ARCHIVE 档案区</span>
      </div>

      <button class="archive-pin" style="left: 33.5%; top: 58.5%;" data-charter="object-records" type="button">
        <span class="mono">01 / OBJECT RECORDS 物件档案 →</span>
        <span class="sq-sm"></span>
      </button>

      <button class="archive-pin" style="left: 54.5%; top: 70.0%;" data-charter="circulation-logs" type="button">
        <span class="sq-sm"></span>
        <span class="mono">02 / CIRCULATION LOGS 流转记录 →</span>
      </button>

      <button class="archive-pin" style="left: 69.0%; top: 25.0%;" data-charter="creator-photos" type="button">
        <span class="sq-sm"></span>
        <span class="mono">03 / CREATOR PHOTOS 作品留档 →</span>
      </button>

      <button class="archive-pin" style="left: 71.5%; top: 55.5%;" data-charter="commons-charter" type="button">
        <span class="sq-sm"></span>
        <span class="mono">04 / COMMONS CHARTER 公社章程 →</span>
      </button>
    </div>
  `}function Nt(t){switch(t.currentScene){case"reception":return It();case"collection":return At(t);case"archive":return St();case"home":default:return Ct(t)}}function $t(t){const e=[{id:"reception",code:"01",label:"RECEPTION",zh:"接待区"},{id:"collection",code:"02",label:"COLLECTION",zh:"陈列区"},{id:"archive",code:"03",label:"ARCHIVE",zh:"档案区"}],s=t.targetScene??t.currentScene;return`
    <nav class="bottom-nav" aria-label="空间主导航">
      <button
        class="bottom-brand-btn ${s==="home"?"is-active":""}"
        data-nav="home"
        type="button"
        ${t.isTransitioning?"disabled":""}
      >
        ${N(15)}
        <span class="mono">THE CREATIVE COMMONS 首页</span>
      </button>

      <div class="bottom-nav-links">
        ${t.borrowDemo.borrowed?'<button class="nav-reset-pill mono" data-reset-borrow="true" type="button">RESET DEMO 重置演示</button>':""}
        ${t.transitionNote?`<span class="mono nav-status-note">${t.transitionNote}</span>`:""}
        ${e.map(o=>`
          <button
            class="bottom-nav-btn mono ${s===o.id?"is-active":""}"
            data-nav="${o.id}"
            type="button"
            ${t.isTransitioning?"disabled":""}
          >
            <span>${o.code} ${o.label} ${o.zh}</span>
            <span class="nav-active-dot" aria-hidden="true"></span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function Rt(t){return t?`
    <div class="drawer-backdrop" data-close-drawer="true" role="dialog" aria-modal="true" aria-label="${t.titleEn}">
      <aside class="swiss-drawer">
        <div class="drawer-header">
          <span class="mono drawer-tag">${t.tag}</span>
          <button class="drawer-close mono" data-close-drawer="true" type="button" aria-label="关闭面板">CLOSE 关闭 [ESC]</button>
        </div>

        <div class="drawer-title-row">
          <div>
            <h2 class="drawer-title-en">${t.titleEn}</h2>
            <p class="drawer-title-zh">${t.titleZh}</p>
          </div>
          ${t.badge?`<span class="mono drawer-badge">${t.badge}</span>`:""}
        </div>

        ${t.image?`<div class="drawer-media"><img src="${t.image}" alt="${t.titleEn}" /></div>`:""}

        ${t.meta?`
          <dl class="drawer-meta-grid">
            ${t.meta.map(e=>`
              <div class="drawer-meta-row">
                <dt class="mono">${e.label}</dt>
                <dd>${e.value}</dd>
              </div>
            `).join("")}
          </dl>
        `:""}

        <p class="drawer-body">${t.body}</p>

        ${t.bullets?`
          <ul class="drawer-bullets">
            ${t.bullets.map(e=>`<li>${e}</li>`).join("")}
          </ul>
        `:""}

        ${t.footerNote?`<div class="drawer-footer mono">${t.footerNote}</div>`:""}
      </aside>
    </div>
  `:""}function xt(t){if(t.activeView!=="object-detail")return"";const e=w("OBJ-0027");if(!e)return"";const s=C(t),o=String(s.count).padStart(2,"0"),a=u("/media/stills/obj-0027-detail.webp");return`
    <section class="v07-screen" role="dialog" aria-modal="true" aria-label="OBJ-0027 RED VELVET BACKDROP 物件详情">
      <div class="v07-grid">
        <header class="v07-topbar-left">
          <div class="v07-brand-row">
            ${g(46,"tco-mark-v07")}
            <div>
              <p class="v07-brand-name">THE COMMON OBJECT. 物件公社</p>
              <button class="v07-back-btn mono" data-close-view="spatial" type="button">
                ← [02] COLLECTION 返回陈列区
              </button>
            </div>
          </div>
        </header>

        <div class="v07-topbar-mid mono">
          <p>V07 / OBJECT DETAIL 物件详情</p>
          <p>THE CREATIVE COMMONS / STUDIO 01</p>
          <p class="v07-demo-tag">CONCEPT DEMO DATA · ARCHIVE NO. 001</p>
        </div>

        <div class="v07-media-pane">
          <img
            src="${a}"
            alt="OBJ-0027 红色绒面背景布 Blender Cycles 实机特写"
            class="v07-hero-img"
          />
          <div class="v07-media-bottom-bar">
            <button class="v07-bottom-brand mono" data-nav="home" type="button">
              ${N(14)}
              <span>THE CREATIVE COMMONS 首页</span>
            </button>
            <div class="v07-bottom-zones mono">
              <button data-nav="reception" type="button">01 RECEPTION 接待区</button>
              <button class="is-active" data-close-view="spatial" type="button">02 COLLECTION 陈列区</button>
              <button data-nav="archive" type="button">03 ARCHIVE 档案区</button>
            </div>
          </div>
        </div>

        <aside class="v07-info-pane">
          <div class="v07-title-block">
            <h1 class="v07-title">${e.id}<br />RED VELVET<br />BACKDROP</h1>
            <p class="v07-title-zh">${e.nameZh} · ${e.source}</p>
          </div>

          <dl class="v07-specs">
            <div class="v07-spec-row">
              <dt class="mono">CATEGORY 分类</dt>
              <dd class="mono">${e.category}</dd>
            </div>
            <div class="v07-spec-row">
              <dt class="mono">MATERIAL 材质</dt>
              <dd class="mono">${e.material}</dd>
            </div>
            <div class="v07-spec-row">
              <dt class="mono">DIMENSIONS 尺寸</dt>
              <dd class="mono">${e.dimensions}</dd>
            </div>
            <div class="v07-spec-row">
              <dt class="mono">STATUS 状态</dt>
              <dd class="mono v07-status-cell">
                <span class="${t.borrowDemo.borrowed?"text-orange":""}">${s.en} ${s.zh}</span>
                <span class="sq-sm" aria-hidden="true"></span>
              </dd>
            </div>
          </dl>

          <div class="v07-actions">
            <button class="v07-action-row mono" data-open-passport="cover" type="button">
              <span class="v07-action-left">
                <span class="sq-sm" aria-hidden="true"></span>
                <span>VIEW OBJECT PASSPORT 查看物件护照</span>
              </span>
              <span aria-hidden="true">→</span>
            </button>

            <button class="v07-action-row mono" data-open-circulation="3" type="button">
              <span class="v07-action-left">
                <span class="sq-sm" aria-hidden="true"></span>
                <span>CIRCULATION HISTORY (${o}) 流转履历</span>
              </span>
              <span aria-hidden="true">→</span>
            </button>

            <button class="v07-action-row v07-action-primary mono" data-open-borrow="true" type="button">
              <span>
                ${t.borrowDemo.borrowed?"BORROWED · VIEW CONFIRMATION 查看借用凭证":"BORROW OBJECT 模拟借用"}
              </span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  `}const Bt=["P<TCO<<RED<VELVET<BACKDROP<<<<<<<<<<<<<<<<<<","OBJ0027<<0TC02411018M2612315<<<<<<<<<<<<<<04"],Mt=[{no:"01",date:"2024.11",titleEn:"FASHION PORTFOLIO",titleZh:"服装作品集拍摄",department:"服装设计专业",location:"STUDIO 01 / 校内摄影棚",statusLabel:"CHECKED",stampType:"rect-checked",stampTop:"THE COMMON OBJECT",stampMid:"CHECKED",stampBot:"DEP: STUDIO 01",note:"概念演示记录：作为三米红色绒面背景布首次用于服装作品集拍摄。"},{no:"02",date:"2025.04",titleEn:"THEATRE / 夜航",titleZh:"实验戏剧《夜航》舞台布景",department:"戏剧舞美专业",location:"NUA 黑匣子剧场",statusLabel:"ARCHIVED & RETURNED",stampType:"circle-institutional",stampTop:"INSTITUTIONAL",stampMid:"NUA",stampBot:"DEPOSIT COMMONS",note:"概念演示记录：借出用于实验戏剧《夜航》船舱背景布景，演后完好归还。"},{no:"03",date:"2025.06",titleEn:"FASHION FILM / 渡",titleZh:"时尚短片《渡》内景",department:"影视创作专业",location:"校内实验影像棚",statusLabel:"IN TRANSIT / RETURNED",stampType:"oval-transit",stampTop:"IN TRANSIT",stampMid:"OBJ-0027",stampBot:"VALID",note:"概念演示记录：用于时尚短片《渡》室内空间整面红色绒幕视觉。"},{no:"04",date:"2025.11",titleEn:"PHOTOGRAPHIC INSTALLATION / 红",titleZh:"摄影装置《红》主体材料",department:"摄影专业",location:"NUA 实验影像工作室",statusLabel:"INSPECTION / RETURNED",stampType:"grid-inspection",stampTop:"INSPECTION",stampMid:"RETURNED",stampBot:"STUDIO 01",note:"概念演示记录：通过揉皱、绷开与侧光拍摄“褶皱”主题摄影装置作品。"}],y={mrzLines:Bt,records:Mt};function Dt(t){switch(t.stampType){case"rect-checked":return`
        <svg class="visa-stamp-svg stamp-rect" viewBox="0 0 210 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t.date} ${t.stampMid}">
          <rect x="4" y="4" width="202" height="124" rx="4" fill="none" stroke="#FF5100" stroke-width="2.6" />
          <rect x="9" y="9" width="192" height="114" rx="2" fill="none" stroke="#FF5100" stroke-width="1" />
          <text x="105" y="30" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">${t.stampTop}</text>
          <text x="105" y="47" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="12" font-weight="700">${t.date}</text>
          <rect x="26" y="55" width="158" height="34" fill="none" stroke="#FF5100" stroke-width="2" />
          <text x="105" y="78" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="19" font-weight="800" letter-spacing="2.2">${t.stampMid}</text>
          <text x="105" y="109" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="10.5" font-weight="600" letter-spacing="1">${t.stampBot}</text>
        </svg>
      `;case"circle-institutional":return`
        <svg class="visa-stamp-svg stamp-circle" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t.date} ${t.stampMid}">
          <circle cx="90" cy="90" r="82" fill="none" stroke="#FF5100" stroke-width="2.6" />
          <circle cx="90" cy="90" r="74" fill="none" stroke="#FF5100" stroke-width="1" stroke-dasharray="3 2" />
          <text x="90" y="38" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="1.4">${t.stampTop}</text>
          <text x="90" y="57" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="12.5" font-weight="700">${t.date}</text>
          <rect x="34" y="68" width="112" height="38" fill="none" stroke="#FF5100" stroke-width="2" />
          <text x="90" y="94" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="3">${t.stampMid}</text>
          <text x="90" y="128" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="10" font-weight="700" letter-spacing="1">DEPOSIT</text>
          <text x="90" y="144" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="11.5" font-weight="800" letter-spacing="1.4">COMMONS</text>
        </svg>
      `;case"oval-transit":return`
        <svg class="visa-stamp-svg stamp-oval" viewBox="0 0 220 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t.date} ${t.stampTop}">
          <ellipse cx="110" cy="72" rx="104" ry="66" fill="none" stroke="#FF5100" stroke-width="2.6" />
          <ellipse cx="110" cy="72" rx="96" ry="58" fill="none" stroke="#FF5100" stroke-width="1" />
          <text x="110" y="39" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="12.5" font-weight="700">${t.date}</text>
          <line x1="22" y1="50" x2="198" y2="50" stroke="#FF5100" stroke-width="1.4" />
          <text x="110" y="79" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="800" letter-spacing="2">${t.stampTop}</text>
          <line x1="22" y1="90" x2="198" y2="90" stroke="#FF5100" stroke-width="1.4" />
          <text x="110" y="108" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="11.5" font-weight="700">${t.stampMid}</text>
          <text x="110" y="122" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="10" font-weight="700" letter-spacing="1.5">${t.stampBot}</text>
        </svg>
      `;case"grid-inspection":default:return`
        <svg class="visa-stamp-svg stamp-grid" viewBox="0 0 176 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t.date} ${t.stampMid}">
          <rect x="4" y="4" width="168" height="148" fill="none" stroke="#FF5100" stroke-width="2.6" />
          <line x1="4" y1="36" x2="172" y2="36" stroke="#FF5100" stroke-width="1.6" />
          <line x1="4" y1="68" x2="172" y2="68" stroke="#FF5100" stroke-width="1.6" />
          <line x1="4" y1="104" x2="172" y2="104" stroke="#FF5100" stroke-width="1.6" />
          <line x1="60" y1="4" x2="60" y2="68" stroke="#FF5100" stroke-width="1.4" />
          <line x1="116" y1="4" x2="116" y2="68" stroke="#FF5100" stroke-width="1.4" />
          <text x="88" y="93" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="19" font-weight="800" letter-spacing="1.2">${t.date}</text>
          <text x="88" y="125" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="13.5" font-weight="800" letter-spacing="1.5">${t.stampTop}</text>
          <text x="88" y="143" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="13.5" font-weight="800" letter-spacing="1.5">${t.stampMid}</text>
        </svg>
      `}}function Lt(){return`
    <svg width="26" height="16" viewBox="0 0 26 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="1" width="24" height="14" stroke="#EAE5D9" stroke-width="1.6" />
      <circle cx="13" cy="8" r="3.2" stroke="#EAE5D9" stroke-width="1.6" />
      <line x1="1" y1="8" x2="9.8" y2="8" stroke="#EAE5D9" stroke-width="1.4" />
      <line x1="16.2" y1="8" x2="25" y2="8" stroke="#EAE5D9" stroke-width="1.4" />
    </svg>
  `}function Ft(){return`
    <svg width="86" height="86" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="THE COMMON OBJECT 护照封面标志" role="img">
      <rect x="4" y="4" width="38" height="38" fill="#EAE5D9" />
      <rect x="48" y="4" width="38" height="38" fill="#EAE5D9" />
      <rect x="4" y="48" width="38" height="38" fill="#EAE5D9" />
      <rect x="52" y="53" width="38" height="38" fill="#EAE5D9" transform="rotate(-14 71 72)" />
    </svg>
  `}function Z(t,e="TCO-005-0027"){return`
    <svg class="borrow-big-stamp-svg" viewBox="0 0 460 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OBJ-0027 BORROWED CIRCULATION NO. 005 认证印章">
      <!-- 切角外框与虚线内框 -->
      <polygon points="56,28 404,28 432,56 432,304 404,332 56,332 28,304 28,56" fill="none" stroke="#FF5100" stroke-width="3.2" />
      <polygon points="62,38 398,38 422,62 422,298 398,322 62,322 38,298 38,62" fill="none" stroke="#FF5100" stroke-width="1.2" stroke-dasharray="6 4" />

      <!-- 四角十字准星 -->
      <g stroke="#FF5100" stroke-width="1.4" fill="none">
        <circle cx="64" cy="64" r="7" /><line x1="52" y1="64" x2="76" y2="64" /><line x1="64" y1="52" x2="64" y2="76" />
        <circle cx="396" cy="64" r="7" /><line x1="384" y1="64" x2="408" y2="64" /><line x1="396" y1="52" x2="396" y2="76" />
        <circle cx="64" cy="296" r="7" /><line x1="52" y1="296" x2="76" y2="296" /><line x1="64" y1="284" x2="64" y2="308" />
        <circle cx="396" cy="296" r="7" /><line x1="384" y1="296" x2="408" y2="296" /><line x1="396" y1="284" x2="396" y2="308" />
      </g>

      <!-- 上下左右定位线 -->
      <line x1="230" y1="10" x2="230" y2="28" stroke="#FF5100" stroke-width="2" />
      <line x1="230" y1="332" x2="230" y2="350" stroke="#FF5100" stroke-width="2" />
      <line x1="10" y1="180" x2="28" y2="180" stroke="#FF5100" stroke-width="2" />
      <line x1="432" y1="180" x2="450" y2="180" stroke="#FF5100" stroke-width="2" />

      <!-- 中心双环圆形主印 -->
      <circle cx="230" cy="180" r="146" fill="none" stroke="#FF5100" stroke-width="3" />
      <circle cx="230" cy="180" r="114" fill="none" stroke="#FF5100" stroke-width="1.6" />

      <!-- 顶部环绕文字 -->
      <defs>
        <path id="tcoTopArc" d="M 105,175 A 125,125 0 0,1 355,175" />
        <path id="tcoBotArc" d="M 102,192 A 128,128 0 0,0 358,192" />
      </defs>
      <text fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="3">
        <textPath href="#tcoTopArc" startOffset="50%" text-anchor="middle">THE COMMON OBJECT</textPath>
      </text>
      <text fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="800" letter-spacing="2">
        <textPath href="#tcoBotArc" startOffset="50%" text-anchor="middle">STATUS: IN TRANSIT / VALID</textPath>
      </text>

      <!-- 印章内四模块橙色品牌标识 -->
      <g transform="translate(208, 86) scale(0.44)">
        <rect x="4" y="4" width="38" height="38" fill="#FF5100" />
        <rect x="48" y="4" width="38" height="38" fill="#FF5100" />
        <rect x="4" y="48" width="38" height="38" fill="#FF5100" />
        <rect x="52" y="53" width="38" height="38" fill="#FF5100" transform="rotate(-14 71 72)" />
      </g>

      <!-- 中部横幅矩形框 -->
      <rect x="50" y="140" width="360" height="72" fill="#F2F0E9" stroke="#FF5100" stroke-width="2.6" />
      <text x="230" y="177" text-anchor="middle" fill="#FF5100" font-family="Helvetica Neue, Arial, sans-serif" font-size="29" font-weight="800" letter-spacing="1.4">OBJ-0027 / BORROWED</text>
      <text x="230" y="201" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="15" font-weight="700" letter-spacing="1.2">CIRCULATION NO. 005</text>

      <!-- 日期与地点栏 -->
      <rect x="50" y="212" width="360" height="30" fill="#F2F0E9" stroke="#FF5100" stroke-width="2" />
      <line x1="230" y1="212" x2="230" y2="242" stroke="#FF5100" stroke-width="1.8" />
      <text x="140" y="232" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700">DATE: ${t||"2026.12.14"}</text>
      <text x="320" y="232" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="12.5" font-weight="700">STUDIO 01 / RECEPTION</text>

      <!-- 演示交易标注 -->
      <rect x="148" y="248" width="164" height="22" fill="#F2F0E9" stroke="#FF5100" stroke-width="1.5" />
      <text x="230" y="263" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="11" font-weight="700" letter-spacing="0.8">DEMO TRANSACTION</text>
      <text x="230" y="284" text-anchor="middle" fill="#FF5100" font-family="JetBrains Mono, Consolas, monospace" font-size="10.5" font-weight="700">REF ${e}</text>
    </svg>
  `}const U=y.records;function Vt(t){if(t.activeView!=="passport")return"";const e=w("OBJ-0027");if(!e)return"";const s=u("/media/stills/obj-0027-detail.webp"),o=U.find(r=>r.no===t.selectedStampNo)??null,a=t.selectedStampNo==="05"&&t.borrowDemo.borrowed;return`
    <section class="passport-screen" role="dialog" aria-modal="true" aria-label="OBJ-0027 数字物件护照">
      <header class="passport-topbar">
        <div class="passport-topbar-left">
          <button class="v07-back-btn mono" data-open-detail="OBJ-0027" type="button">
            ← OBJECT DETAIL 返回详情
          </button>
          <span class="mono passport-crumb">
            ${t.passportOpen?"V06 / PASSPORT INTERIOR 护照内页":"V05 / PASSPORT COVER 护照封面"} · ${e.id}
          </span>
        </div>

        <div class="passport-toolbar">
          <button class="passport-tool-btn mono" data-toggle-passport-open="true" type="button">
            ${t.passportOpen?"CLOSE COVER 合上封面":"OPEN PASSPORT 翻开护照 →"}
          </button>
          ${t.passportOpen?`
            <button class="passport-tool-btn mono" data-toggle-passport-zoom="true" type="button">
              ${t.passportZoomed?"ZOOM 100% 还原尺寸":"ZOOM 118% 放大阅读"}
            </button>
          `:""}
          ${t.borrowDemo.borrowed?`
            <button class="passport-tool-btn mono" data-reset-borrow="true" type="button">
              RESET DEMO 重置演示
            </button>
          `:""}
          <button class="passport-tool-btn mono" data-close-view="spatial" type="button">
            EXIT 退出 [ESC]
          </button>
        </div>
      </header>

      <div class="passport-stage ${t.passportZoomed?"is-zoomed":""}">
        ${t.passportOpen?kt(t,e,s,o,a):Pt(e.id)}
      </div>

      <footer class="passport-footer mono">
        <span>THE COMMON OBJECT. 物件公社 · 南京艺术学院 · OBJECTS IN TRANSIT.</span>
        <span>CONCEPT DEMO PASSPORT · 点击${t.passportOpen?"任意橙色签证印章可查看对应创作履历":"封面即可展开内页查阅流转签证"}</span>
      </footer>
    </section>
  `}function Pt(t){return`
    <div class="passport-cover-wrap">
      <button
        class="passport-cover-book"
        data-toggle-passport-open="true"
        type="button"
        aria-label="点击翻开 OBJ-0027 物件护照"
      >
        <div class="passport-spine-line" aria-hidden="true"></div>
        <div class="passport-cover-content">
          <div class="passport-cover-head">
            <p class="pc-en">THE COMMON OBJECT</p>
            <p class="pc-zh">物件公社</p>
            <p class="pc-inst">南京艺术学院</p>
          </div>

          <div class="passport-cover-mark">
            ${Ft()}
          </div>

          <div class="passport-cover-foot">
            <p class="pc-doc-en">OBJECT PASSPORT</p>
            <p class="pc-doc-zh">物件护照</p>
            <div class="pc-meta mono">
              <p>SPECIMEN NO. ${t}</p>
              <p>NOT EVERYTHING NEEDS TO BE OWNED.</p>
              <p>OBJECTS IN TRANSIT</p>
            </div>
            <div class="pc-emblem">
              ${Lt()}
            </div>
          </div>
        </div>
      </button>

      <p class="passport-cover-hint mono">
        <span class="sq-sm" aria-hidden="true"></span>
        <span>CLICK COVER TO OPEN PASSPORT · 点击封面翻开护照</span>
      </p>
    </div>
  `}function kt(t,e,s,o,a){const r=C(t),n=t.borrowDemo.borrowed?y.mrzLines[1].replace(/04$/,"05"):y.mrzLines[1];return`
    <div class="passport-spread-wrap">
      <div class="passport-spread">
        <!-- 左页：物件身份资料 -->
        <div class="passport-page passport-page-left">
          <div class="passport-guilloche" aria-hidden="true"></div>

          <div class="pp-left-header">
            ${g(38,"tco-mark-pp")}
            <div>
              <p class="pp-org">THE COMMON OBJECT</p>
              <p class="pp-doc">OBJECT PASSPORT · 物件护照</p>
            </div>
          </div>

          <div class="pp-identity-body">
            <div class="pp-photo-frame">
              <span class="crop-tl" aria-hidden="true"></span>
              <span class="crop-tr" aria-hidden="true"></span>
              <span class="crop-bl" aria-hidden="true"></span>
              <span class="crop-br" aria-hidden="true"></span>
              <img src="${s}" alt="OBJ-0027 红色绒面背景布证件照" />
            </div>

            <dl class="pp-fields mono">
              <div class="pp-field">
                <dt>OBJECT ID 编号:</dt>
                <dd>${e.id}</dd>
              </div>
              <div class="pp-field">
                <dt>HOLDER 物件:</dt>
                <dd>${e.nameEn}</dd>
              </div>
              <div class="pp-field">
                <dt>CATEGORY 分类:</dt>
                <dd>${e.category}</dd>
              </div>
              <div class="pp-field">
                <dt>MATERIAL 材质:</dt>
                <dd>${e.material}</dd>
              </div>
              <div class="pp-field">
                <dt>DIMENSIONS 尺寸:</dt>
                <dd>${e.dimensions}</dd>
              </div>
              <div class="pp-field pp-field-status">
                <dt>STATUS 状态:</dt>
                <dd>
                  <span class="${t.borrowDemo.borrowed?"text-orange":""}">${r.en} ${r.zh}</span>
                  <span class="sq-sm" aria-hidden="true"></span>
                </dd>
              </div>
            </dl>
          </div>

          <div class="pp-mrz mono" aria-label="虚构档案机读编码">
            <p>${y.mrzLines[0].replace(/</g,"&lt;")}</p>
            <p>${n.replace(/</g,"&lt;")}</p>
          </div>
        </div>

        <!-- 中缝书脊 -->
        <div class="passport-gutter" aria-hidden="true"></div>

        <!-- 右页：流转签证印章记录（支持动态落印第 5 枚印章） -->
        <div class="passport-page passport-page-right">
          <div class="passport-guilloche" aria-hidden="true"></div>

          <div class="pp-right-header mono">
            <span>CIRCULATION RECORD / 流转签证</span>
            <span class="pp-page-num">05</span>
          </div>

          <div class="pp-stamps-grid">
            ${U.map(d=>`
              <button
                class="pp-stamp-btn stamp-pos-${d.no} ${(o==null?void 0:o.no)===d.no?"is-selected":""}"
                data-select-stamp="${d.no}"
                type="button"
                title="${d.date} · ${d.titleZh}"
              >
                ${Dt(d)}
              </button>
            `).join("")}
          </div>

          ${t.borrowDemo.borrowed?`
            <div class="pp-fifth-stamp-zone">
              <button
                class="pp-fifth-stamp-btn ${a?"is-selected":""}"
                data-select-stamp="05"
                type="button"
                title="CIRCULATION NO. 005 · 模拟借用签证印章"
              >
                ${Z(t.borrowDemo.dateStr,t.borrowDemo.refCode)}
              </button>
            </div>
          `:`
            <div class="pp-next-slot mono">
              <button class="pp-borrow-inline mono" data-open-borrow="true" type="button">
                SLOT 05 · BORROW OBJECT 模拟借用并加盖第五枚印章 →
              </button>
            </div>
          `}
        </div>
      </div>

      ${o?`
        <div class="passport-stamp-inspector">
          <div class="psi-head mono">
            <span>RECORD ${o.no} / ${o.date} · ${o.department}</span>
            <button class="psi-close mono" data-select-stamp="" type="button">CLOSE 关闭</button>
          </div>
          <p class="psi-title">${o.titleEn} — ${o.titleZh}</p>
          <p class="psi-note">${o.note}（地点：${o.location}）</p>
        </div>
      `:a?`
        <div class="passport-stamp-inspector">
          <div class="psi-head mono">
            <span>RECORD 05 / ${t.borrowDemo.timestampStr} · DEMO TRANSACTION 演示交易</span>
            <button class="psi-close mono" data-select-stamp="" type="button">CLOSE 关闭</button>
          </div>
          <p class="psi-title">CIRCULATION NO. 005 — WRITE ITS NEXT CHAPTER. 写下它的下一章</p>
          <p class="psi-note">本地模拟借用记录（REF ${t.borrowDemo.refCode}，不采集个人信息）。状态已同步更新至全站。</p>
        </div>
      `:""}
    </div>
  `}const J=y.records,Ht=[{img:"/media/stills/obj-0027-detail.webp",pos:"50% 45%",caption:"ARCHIVE FRAME 01 · 2024.11 · 服装作品集拍摄（概念演示视觉）"},{img:"/media/stills/collection.webp",pos:"36% 52%",caption:"ARCHIVE FRAME 02 · 2025.04 · 实验戏剧《夜航》舞台布景（概念演示视觉）"},{img:"/media/stills/obj-0027-detail.webp",pos:"62% 55%",caption:"ARCHIVE FRAME 03 · 2025.06 · 时尚短片《渡》内景（概念演示视觉）"},{img:"/media/stills/obj-0027-detail.webp",pos:"42% 48%",caption:"ARCHIVE FRAME 04 · 2025.11 · 摄影装置《红》主体材料（概念演示视觉）"},{img:"/media/stills/home.webp",pos:"52% 50%",caption:"NEXT CHAPTER · NOW · 等待你的下一场校园创作（概念演示）"}];function Jt(t){if(t.activeView!=="circulation")return"";const e=t.borrowDemo.borrowed?5:4,s=Math.max(0,Math.min(4,t.activeTimelineIndex)),o=s===4,a=o?null:J[s],r=Ht[s],n=u(r.img),d=o?t.borrowDemo.borrowed?t.borrowDemo.dateStr.slice(0,7):"NOW":a.date,b=o?"THE NEXT CHAPTER":a.titleEn,f=o?t.borrowDemo.borrowed?"第五次流转已登记 · 你的创作篇章":"下一章 · 等待下一位创作者":a.titleZh;return`
    <section class="v08-screen" role="dialog" aria-modal="true" aria-label="OBJ-0027 流转履历时间轴">
      <!-- 顶部三栏网格 -->
      <header class="v08-topbar">
        <div class="v08-top-left">
          ${g(40,"tco-mark-v08")}
          <span class="v08-brand-title">THE COMMON OBJECT. 物件公社</span>
        </div>
        <div class="v08-top-mid mono">
          <span>V08 / CIRCULATION — OBJ-0027 / RED VELVET BACKDROP</span>
          <span class="v08-demo-pill">CONCEPT DEMO DATA · 概念演示履历</span>
        </div>
        <div class="v08-top-right">
          <button class="v07-back-btn mono" data-open-detail="OBJ-0027" type="button">
            ← OBJECT DETAIL 返回详情
          </button>
        </div>
      </header>

      <!-- 主体：左 66% 大幅影像 + 右 34% 超大年份与现代主义信息网格 -->
      <div class="v08-main">
        <div class="v08-media-pane">
          <img
            src="${n}"
            alt="${b} ${f}"
            class="v08-visual-img"
            style="object-position: ${r.pos};"
          />
          <div class="v08-visual-caption mono">
            <span class="sq-sm" aria-hidden="true"></span>
            <span>${r.caption}</span>
          </div>
        </div>

        <aside class="v08-detail-pane">
          <div class="v08-year-block">
            <p class="mono v08-record-no">
              ${o?`RECORD 05 / 0${e}`:`RECORD ${a.no} / 0${e}`}
            </p>
            <h1 class="v08-big-year">${d}</h1>
          </div>

          <div class="v08-title-block">
            <h2 class="v08-entry-title">${b}</h2>
            <p class="v08-entry-zh">${f}</p>
          </div>

          <dl class="v08-meta-table mono">
            <div class="v08-meta-row">
              <dt>PROJECT 项目</dt>
              <dd>${o?"CAMPUS CREATION 校园创作":a.titleZh}</dd>
            </div>
            <div class="v08-meta-row">
              <dt>DEPT 专业/来源</dt>
              <dd>${o?"OPEN TO ALL NUA CREATIVES":a.department}</dd>
            </div>
            <div class="v08-meta-row">
              <dt>LOCATION 地点</dt>
              <dd>${o?"STUDIO 01 / RECEPTION":a.location}</dd>
            </div>
            <div class="v08-meta-row">
              <dt>STATUS 状态</dt>
              <dd class="v07-status-cell">
                <span>${o?t.borrowDemo.borrowed?"BORROWED / IN TRANSIT 已借出":"AVAILABLE 可借用":`${a.statusLabel} 已归档`}</span>
                <span class="sq-sm" aria-hidden="true"></span>
              </dd>
            </div>
          </dl>

          <p class="v08-entry-note">
            ${o?t.borrowDemo.borrowed?`演示借用记录（CIRCULATION NO. ${t.borrowDemo.circulationNo}）已于 ${t.borrowDemo.timestampStr} 写入本地状态并落印至数字《物件护照》。`:"每一块布、每一件道具都等待下一次被重新使用。点击下方「模拟借用」为 OBJ-0027 盖下第五枚流转印章。":a.note}
          </p>
        </aside>
      </div>

      <!-- 底部横向 5 节点现代主义时间轴 -->
      <nav class="v08-timeline-strip" aria-label="流转时间节点">
        ${J.map((v,O)=>`
          <button
            class="v08-node ${s===O?"is-active":""}"
            data-timeline-idx="${O}"
            type="button"
          >
            <span class="v08-node-date mono">${v.no} / ${v.date}</span>
            <strong class="v08-node-title">${v.titleEn}</strong>
            <span class="v08-node-sub mono">${v.titleZh}</span>
          </button>
        `).join("")}

        <div class="v08-node v08-node-now ${o?"is-active":""}">
          <button class="v08-now-select" data-timeline-idx="4" type="button">
            <span class="v08-node-date mono">
              ${t.borrowDemo.borrowed?"05 / CIRCULATION NO. 005":"NOW — THE NEXT CHAPTER 下一章"}
            </span>
            <span class="orange-sq-md" aria-hidden="true"></span>
          </button>
          <button class="v08-borrow-cta mono" data-open-borrow="true" type="button">
            ${t.borrowDemo.borrowed?"VIEW CONFIRMATION 查看借用凭证 →":"BORROW THIS OBJECT 模拟借用 →"}
          </button>
        </div>
      </nav>

      <!-- 极简底部导航一致条 -->
      <footer class="v08-footer mono">
        <button class="v08-foot-btn" data-nav="home" type="button">
          ${N(14)}
          <span>THE CREATIVE COMMONS 物件公社</span>
        </button>
        <div class="v08-foot-zones">
          <button class="v08-foot-btn" data-nav="reception" type="button">01 RECEPTION 接待区</button>
          <button class="v08-foot-btn is-active" data-close-view="spatial" type="button">02 COLLECTION 陈列区</button>
          <button class="v08-foot-btn" data-nav="archive" type="button">03 ARCHIVE 档案区</button>
        </div>
      </footer>
    </section>
  `}function zt(t){if(t.activeView!=="borrow")return"";const{borrowDemo:e,justStamped:s}=t,o=u("/media/stills/obj-0027-detail.webp");return`
    <section class="v09-screen" role="dialog" aria-modal="true" aria-label="OBJ-0027 模拟借用确认">
      <!-- 顶部三栏 -->
      <header class="v09-topbar">
        <div class="v09-top-left">
          ${g(42,"tco-mark-v09")}
          <span class="v09-brand-title">THE COMMON OBJECT. 物件公社</span>
        </div>

        <div class="v09-top-mid mono">
          <p>V09 / BORROW CONFIRMATION 模拟借用确认</p>
          <p>THE CREATIVE COMMONS / STUDIO 01</p>
        </div>

        <div class="v09-top-right">
          <div class="v09-demo-box mono">
            <span>DEMO TRANSACTION</span>
            <span>NO PERSONAL DATA · 演示交易不收集个人信息</span>
          </div>
        </div>
      </header>

      <!-- 主体双栏 -->
      <div class="v09-main">
        <!-- 左栏：标题 + 数据表 + 红布取景缩略图 -->
        <div class="v09-left-col">
          <h1 class="v09-big-title">WRITE ITS<br />NEXT CHAPTER.</h1>
          <p class="v09-big-title-zh">写下它的下一章。 · OBJ-0027 模拟流转登记</p>

          <div class="v09-record-grid">
            <dl class="v09-specs mono">
              <div class="v09-spec-row">
                <dt>OBJECT ID 编号</dt>
                <dd>OBJ-0027</dd>
              </div>
              <div class="v09-spec-row">
                <dt>HOLDER 物件</dt>
                <dd>RED VELVET BACKDROP</dd>
              </div>
              <div class="v09-spec-row">
                <dt>CATEGORY 分类</dt>
                <dd>IMAGE / TEXTILE / STAGE</dd>
              </div>
              <div class="v09-spec-row">
                <dt>CIRCULATION NO. 流转次序</dt>
                <dd>${e.circulationNo}</dd>
              </div>
              <div class="v09-spec-row">
                <dt>STATUS 状态</dt>
                <dd class="v07-status-cell">
                  <span class="${e.borrowed?"text-orange":""}">
                    ${e.borrowed?"AVAILABLE → BORROWED 已借出":"AVAILABLE 可借用"}
                  </span>
                  <span class="sq-sm" aria-hidden="true"></span>
                </dd>
              </div>
              <div class="v09-spec-row">
                <dt>PICKUP 领取点</dt>
                <dd>STUDIO 01 / RECEPTION</dd>
              </div>
              <div class="v09-spec-row">
                <dt>TIMESTAMP 时间戳</dt>
                <dd>${e.borrowed?e.timestampStr:"PENDING CONFIRMATION 待确认"}</dd>
              </div>
              <div class="v09-spec-row">
                <dt>TRANSACTION 交易状态</dt>
                <dd>${e.borrowed?"CONFIRMED / IN TRANSIT 已确认":"READY FOR DEMO 待模拟借用"}</dd>
              </div>
            </dl>

            <div class="v09-thumb-frame">
              <img src="${o}" alt="OBJ-0027 红色绒面背景布" />
            </div>
          </div>
        </div>

        <!-- 右栏：未确认时展示借用规则确认卡；确认后展示动态落印的工业橙认证大印章 -->
        <div class="v09-right-col">
          ${e.borrowed?`
            <div class="v09-stamp-stage ${s?"is-stamping":""}">
              ${Z(e.dateStr,e.refCode)}
              <p class="v09-stamp-caption mono">
                CIRCULATION NO. 005 已写入本地演示状态并同步落印至《物件护照》
              </p>
            </div>
          `:`
            <div class="v09-confirm-card">
              <p class="mono v09-card-kicker">ONE-PAGE DEMO AGREEMENT · 一页纸模拟借用规则</p>
              <h2 class="v09-card-title">确认借用 OBJ-0027 红色绒面背景布</h2>
              <ul class="v09-rules">
                <li><strong>零押金 + 信用记录：</strong>按策划书制度，首年以按期归还守约记录替代押金。</li>
                <li><strong>修复优先原则：</strong>正常创作使用磨损免责；损坏按「修复优先、折旧赔付、上限封顶」处理。</li>
                <li><strong>隐私与演示边界：</strong>本操作为本地浏览器概念演示（DEMO TRANSACTION），不采集任何真实姓名、学号或联系方式，不代表真实校内审批预约。</li>
                <li><strong>动态状态同步：</strong>确认后将生成 <code>CIRCULATION NO. 005</code> 工业橙认证印章，并同步更新物件详情、陈列区与数字《物件护照》。</li>
              </ul>

              <button class="v09-confirm-btn mono" data-confirm-borrow="true" type="button">
                <span>CONFIRM BORROW &amp; STAMP 确认借用并盖章</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          `}
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="v09-action-bar mono">
        <button class="v09-bar-btn" data-close-view="spatial" type="button">
          ← RETURN TO COLLECTION 返回陈列区
        </button>

        <div class="v09-bar-right">
          ${e.borrowed?`
            <button class="v09-reset-btn mono" data-reset-borrow="true" type="button">
              RESET DEMO 重置演示
            </button>
          `:`
            <button class="v09-reset-btn mono" data-open-detail="OBJ-0027" type="button">
              ← BACK TO DETAIL 返回详情
            </button>
          `}
          <button class="v09-bar-btn v09-bar-passport" data-open-passport="interior" type="button">
            <span>VIEW UPDATED PASSPORT 查看更新后的护照 →</span>
            <span class="orange-sq-md" aria-hidden="true"></span>
          </button>
        </div>
      </div>

      <!-- 底部极简空间导航一致条 -->
      <footer class="v08-footer mono">
        <button class="v08-foot-btn" data-nav="home" type="button">
          ${N(14)}
          <span>THE CREATIVE COMMONS 物件公社</span>
        </button>
        <div class="v08-foot-zones">
          <button class="v08-foot-btn" data-nav="reception" type="button">01 RECEPTION 接待区</button>
          <button class="v08-foot-btn is-active" data-close-view="spatial" type="button">02 COLLECTION 陈列区</button>
          <button class="v08-foot-btn" data-nav="archive" type="button">03 ARCHIVE 档案区</button>
        </div>
      </footer>
    </section>
  `}function Zt(){const t=document.getElementById("app");if(!t)return;t.innerHTML=`
    <main class="spatial-stage" id="spatial-stage" data-scene="home">
      <img class="stage-media-still" id="stage-still" alt="THE COMMON OBJECT. 物件公社校园工作室空间" />
      <video
        class="stage-media-video"
        id="stage-video"
        muted
        playsinline
        preload="auto"
        aria-hidden="true"
      ></video>
      <div class="stage-bottom-scrim" aria-hidden="true"></div>
      <div class="stage-overlay-root" id="stage-overlay"></div>
      <div id="bottom-nav-root"></div>
      <div id="experience-view-root"></div>
      <div id="drawer-root"></div>
      <div class="sr-only" id="a11y-live" aria-live="polite" aria-atomic="true"></div>
    </main>
  `;const e=document.getElementById("spatial-stage"),s=document.getElementById("stage-still"),o=document.getElementById("stage-video"),a=document.getElementById("stage-overlay"),r=document.getElementById("bottom-nav-root"),n=document.getElementById("experience-view-root"),d=document.getElementById("drawer-root"),b=document.getElementById("a11y-live"),f=new lt(s,o),v=new URLSearchParams(window.location.search).get("demo");if(v){const c="2026.12.14",l={borrowed:!0,circulationNo:"005",dateStr:c,timestampStr:`${c} / 23:05:00`,refCode:"TCO-005-0027"},p=$=>{s.src=`./media/stills/${$}.webp`,i.setSceneImmediate($)};switch(v){case"reception":p("reception");break;case"reception-borrow":p("reception"),i.openDrawer(k("borrow"));break;case"collection":p("collection");break;case"detail":p("collection"),i.setActiveView("object-detail");break;case"passport-cover":p("collection"),i.setActiveView("passport",{passportOpen:!1});break;case"passport-open":p("collection"),i.setActiveView("passport",{passportOpen:!0});break;case"circulation":p("collection"),i.setActiveView("circulation",{timelineIndex:3});break;case"borrow-confirm":p("collection"),i.patch({borrowDemo:{borrowed:!1,circulationNo:"005",dateStr:"",timestampStr:"",refCode:"TCO-005-0027"}}),i.setActiveView("borrow");break;case"borrow-stamped":p("collection"),i.patch({borrowDemo:l,justStamped:!1}),i.setActiveView("borrow");break;case"passport-updated":p("collection"),i.patch({borrowDemo:l}),i.setActiveView("passport",{passportOpen:!0});break;case"archive":p("archive");break;case"archive-charter":p("archive"),i.openDrawer(H("commons-charter",i.getState()));break}}const O=()=>{const c=i.getState();if(e.dataset.scene=c.targetScene??c.currentScene,a.classList.toggle("is-transitioning",c.isTransitioning),c.isTransitioning||(a.innerHTML=Nt(c)),r.innerHTML=$t(c),c.activeView==="object-detail"?n.innerHTML=xt(c):c.activeView==="passport"?n.innerHTML=Vt(c):c.activeView==="circulation"?n.innerHTML=Jt(c):c.activeView==="borrow"?n.innerHTML=zt(c):n.innerHTML="",d.innerHTML=Rt(c.drawer),b){const l={spatial:`当前空间：${c.currentScene.toUpperCase()}`,"object-detail":"已打开 OBJ-0027 核心物件详情页",passport:c.passportOpen?"已翻开 OBJ-0027 数字物件护照内页":"已打开 OBJ-0027 数字物件护照封面",circulation:"已打开 OBJ-0027 数字流转时间轴",borrow:c.borrowDemo.borrowed?"模拟借用已确认，已生成 CIRCULATION NO. 005 认证印章":"已打开 OBJ-0027 模拟借用确认页"};b.textContent=l[c.activeView]||""}};i.subscribe(O),O(),t.addEventListener("click",c=>{const l=c.target,p=l.closest("[data-close-drawer]");if(p&&(l===p||p.tagName==="BUTTON")){i.openDrawer(null);return}if(l.closest("[data-open-detail]")){i.setActiveView("object-detail");return}const D=l.closest("[data-open-passport]");if(D){const m=D.dataset.openPassport;i.setActiveView("passport",{passportOpen:m==="interior"});return}if(l.closest("[data-toggle-passport-open]")){const m=i.getState();i.patch({passportOpen:!m.passportOpen,passportZoomed:!1,selectedStampNo:null});return}if(l.closest("[data-toggle-passport-zoom]")){i.patch({passportZoomed:!i.getState().passportZoomed});return}const L=l.closest("[data-select-stamp]");if(L){const m=L.dataset.selectStamp||null,j=i.getState().selectedStampNo;i.patch({selectedStampNo:m===j?null:m});return}const F=l.closest("[data-open-circulation]");if(F){const m=Number(F.dataset.openCirculation??3);i.setActiveView("circulation",{timelineIndex:Number.isNaN(m)?3:m});return}const V=l.closest("[data-timeline-idx]");if(V){const m=Number(V.dataset.timelineIdx??0);Number.isNaN(m)||i.patch({activeTimelineIndex:m});return}if(l.closest("[data-open-borrow]")){i.setActiveView("borrow");return}if(l.closest("[data-confirm-borrow]")){i.confirmBorrowDemo();return}if(l.closest("[data-reset-borrow]")){i.resetBorrowDemo();return}if(l.closest("[data-close-view]")){i.setActiveView("spatial");return}const P=l.closest("[data-nav]");if(P){const m=P.dataset.nav;i.getState().activeView!=="spatial"&&i.setActiveView("spatial"),f.navigateTo(m);return}const R=l.closest("[data-mechanism]");if(R&&R.dataset.mechanism){i.openDrawer(k(R.dataset.mechanism));return}const x=l.closest("[data-object]");if(x&&x.dataset.object){const m=w(x.dataset.object);m&&i.openDrawer(yt(m,i.getState()));return}const B=l.closest("[data-charter]");B&&B.dataset.charter&&i.openDrawer(H(B.dataset.charter,i.getState()))}),t.addEventListener("pointerover",c=>{const l=c.target.closest("[data-nav]");if(!l||!l.dataset.nav)return;const p=i.getState();p.isTransitioning||f.prefetchTransition(p.currentScene,l.dataset.nav)}),window.addEventListener("keydown",c=>{if(c.key!=="Escape")return;const l=i.getState();l.drawer?i.openDrawer(null):l.activeView==="passport"||l.activeView==="circulation"||l.activeView==="borrow"?i.setActiveView("object-detail"):l.activeView==="object-detail"&&i.setActiveView("spatial")})}Zt();
