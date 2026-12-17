(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`koalasnap_state`,t=`koalasnap_templates`,n=`koalasnap_sidebar`,r=3,i={bgGradient:`from-sky-400 to-indigo-600`},a={1:e=>(e.bgGradient===i.bgGradient&&(e.bgGradient=`from-slate-900 to-indigo-950`),e),2:e=>(e.bgGradient===i.bgGradient&&(e.bgGradient=`from-slate-900 to-indigo-950`),e)};function o(t){try{let n=localStorage.getItem(e);if(n){let i=JSON.parse(n);i.bgGradient===`from-sky-400 to-indigo-600`&&(i.bgGradient=`from-slate-900 to-indigo-950`);let o=i._version||1;if(o<r){for(let e=o;e<r;e++)a[e]&&a[e](i);i._version=r;let{avatar:t,...n}=i;localStorage.setItem(e,JSON.stringify(n))}return{...t,...i}}}catch{}return{...t}}function s(t){try{let{avatar:n,...r}=t;localStorage.setItem(e,JSON.stringify(r))}catch{}}function c(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return null;let t=atob(e),n=Uint8Array.from(t,e=>e.charCodeAt(0)),r=new TextDecoder().decode(n),i=JSON.parse(r);if(i&&typeof i==`object`)return i}catch{}return null}var l=function(e){let r=c(),i=r?{...e,...r}:o(e),a=new Set,l=[],u=[],d=!1;function f(){d||(l.push(JSON.parse(JSON.stringify(i))),l.length>50&&l.shift(),u.length=0)}return{get(e){return i[e]},getState(){return{...i}},set(e,t){f(),i[e]=t,s(i),a.forEach(n=>n(e,t,i))},setAll(e){f(),Object.assign(i,e),s(i),a.forEach(e=>e(null,null,i))},mutate(e){f(),Object.assign(i,e),s(i),a.forEach(e=>e(null,null,i))},subscribe(e){return a.add(e),()=>a.delete(e)},reset(){f(),Object.assign(i,e),s(i),a.forEach(e=>e(null,null,i))},undo(){if(l.length===0)return;u.push(JSON.parse(JSON.stringify(i)));let e=l.pop();Object.assign(i,e),s(i),a.forEach(e=>e(`_undo`,null,i))},redo(){if(u.length===0)return;l.push(JSON.parse(JSON.stringify(i)));let e=u.pop();Object.assign(i,e),s(i),a.forEach(e=>e(`_redo`,null,i))},canUndo(){return l.length>0},canRedo(){return u.length>0},pauseHistory(){d=!0},resumeHistory(){d=!1},saveTemplate(e){try{let n=JSON.parse(localStorage.getItem(t)||`{}`),{avatar:r,...a}=i;return n[e]=a,localStorage.setItem(t,JSON.stringify(n)),!0}catch{return!1}},deleteTemplate(e){try{let n=JSON.parse(localStorage.getItem(t)||`{}`);return delete n[e],localStorage.setItem(t,JSON.stringify(n)),!0}catch{return!1}},loadTemplate(e){try{let n=JSON.parse(localStorage.getItem(t)||`{}`)[e];return n?(this.mutate(n),!0):!1}catch{return!1}},listTemplates(){try{return Object.keys(JSON.parse(localStorage.getItem(t)||`{}`))}catch{return[]}},getSidebarOpen(){return localStorage.getItem(n)!==`false`},setSidebarOpen(e){localStorage.setItem(n,String(e))},getShareUrl(){try{let{avatar:e,...t}=i,n=JSON.stringify(t),r=new TextEncoder().encode(n),a=String.fromCharCode(...r),o=btoa(a),s=new URL(window.location.href.split(`?`)[0].split(`#`)[0]);return s.searchParams.set(`state`,o),s.toString()}catch{return null}}}}({_version:r,theme:`whatsapp`,viewMode:`mobile`,author:`Maya`,handle:`@maya_99`,username:`Maya`,roleColor:`#e81224`,timestamp:`7:18 PM`,statusBarTime:`09:41`,statusText:`online`,imessageMode:`imessage`,statusBarBattery:100,statusBarSignal:4,statusBarWifi:!0,isGroup:!1,message:`Hey, are you coming online tonight?`,avatar:null,bgGradient:`from-slate-900 to-indigo-950`,padding:48,mockupTheme:`light`,waMode:`sent`,locale:`en`,fontFamily:`system-ui`,_toolbarPos:`right`,chatBg:null,chatBgGradient:``,messages:[{id:1,text:`Hey, are you coming online tonight?`,type:`sent`,time:`7:18 PM`,status:`read`},{id:2,text:`Yeah, give me 5!`,type:`received`,time:`7:20 PM`,status:`read`},{id:3,text:`Sure, take your time 🐨`,type:`sent`,time:`7:21 PM`,status:`delivered`}]}),u=window.__LOCALE__||{};function d(e){return e.split(`.`).reduce((e,t)=>e?.[t],u)??e}function f(){let e=window.location.pathname.match(/^\/([a-z]{2})\//);return e?e[1]:`en`}function p(e){return typeof e==`string`?e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`):``}var m=500,h=.8;function g(e){return new Promise((t,n)=>{let r=new FileReader;r.onerror=()=>n(Error(`File read failed`)),r.onload=e=>{let r=new Image;r.onerror=()=>n(Error(`Image decode failed`)),r.onload=()=>{let{width:e,height:i}=r;if(e>m||i>m){let t=Math.min(m/e,m/i);e=Math.round(e*t),i=Math.round(i*t)}let a=document.createElement(`canvas`);a.width=e,a.height=i;let o=a.getContext(`2d`);o?(o.imageSmoothingEnabled=!0,o.imageSmoothingQuality=`high`,o.drawImage(r,0,0,e,i),a.toBlob(e=>{e?t(URL.createObjectURL(e)):n(Error(`WebP encoding failed`))},`image/webp`,h)):n(Error(`Canvas 2D not supported`))},r.src=e.target.result},r.readAsDataURL(e)})}function _(e){let t=document.getElementById(e);t instanceof HTMLImageElement&&(t.src=``)}var v=`koalasnap_tutorial_completed`,y=[{target:`app-library`,key:`tutorial.step1`},{target:`settings-panel`,key:`tutorial.step2`},{target:`canvas-area`,key:`tutorial.step3`},{target:`bottom-bar`,key:`tutorial.step4`},{target:`btn-topbar-export`,key:`tutorial.step5`}],b=0,x=!1,S=null;function C(){return x}function w(){x&&T(),b=0,x=!0;let e=function(){let e=document.getElementById(`tutorial-overlay`);return e||(e=document.createElement(`div`),e.id=`tutorial-overlay`,e.className=`fixed inset-0 bg-black/60 z-40 hidden`,document.body.appendChild(e)),e}();e.classList.remove(`hidden`),e.style.pointerEvents=`auto`,E(0),document.addEventListener(`keydown`,ee)}function ee(e){e.key===`Escape`&&T()}function T(){x=!1,S&&=(clearTimeout(S),null),ne(b);let e=document.getElementById(`tutorial-overlay`);e&&(e.classList.add(`hidden`),e.style.pointerEvents=``),localStorage.setItem(v,`true`),document.removeEventListener(`keydown`,ee)}function te(){x&&(ne(b),E(b))}function E(e){S&&=(clearTimeout(S),null);let t=y[e];if(!t)return;let n=document.getElementById(t.target);if(!n)return;n.classList.add(`tutorial-highlight`),n.style.zIndex=`50`,getComputedStyle(n).position===`static`&&(n.style.position=`relative`),n.scrollIntoView({behavior:`smooth`,block:`center`});let r=n.getBoundingClientRect();S=setTimeout(()=>{re(e,r),S=null},400)}function ne(e){S&&=(clearTimeout(S),null);let t=y[e];if(!t)return;let n=document.getElementById(t.target);n&&(n.classList.remove(`tutorial-highlight`),n.style.zIndex=``,n.style.position=``);let r=document.getElementById(`tutorial-tooltip`);r&&r.remove()}function re(e,t){let n=document.getElementById(`tutorial-tooltip`);n&&n.remove();let r=y.length,i=e===0,a=e===r-1,o=document.createElement(`div`);o.id=`tutorial-tooltip`,o.className=`fixed z-50 w-[320px] rounded-2xl border border-white/[10%] bg-[#1a1714]/95 backdrop-blur-2xl p-4 shadow-2xl shadow-black/50 opacity-0 transition-opacity duration-200`,o.innerHTML=`
    <p class="text-sm text-zinc-200 leading-relaxed mb-4">${d(function(e){return y[e]?.key||``}(e))}</p>
    <div class="flex items-center justify-between">
      <span class="text-xs text-zinc-500">${e+1} ${d(`tutorial.of`)} ${r}</span>
      <div class="flex items-center gap-2">
        ${i?``:`<button id="tut-prev" class="px-3 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-all">${d(`tutorial.back`)}</button>`}
        <button id="tut-next" class="px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#f97316] hover:bg-[#ea580c] active:scale-[0.97] transition-all">${d(a?`tutorial.done`:`tutorial.next`)}</button>
      </div>
    </div>
    <button id="tut-skip" class="mt-2 text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors">${d(`tutorial.skip`)}</button>
  `,document.body.appendChild(o),ie(o,t),requestAnimationFrame(()=>{o.classList.remove(`opacity-0`)}),ae(e)}function ie(e,t){let n=e.offsetWidth||320,r=e.offsetHeight||160,i=window.innerWidth-n-16,a=window.innerHeight-r-16,o=t.left+t.width/2,s=Math.max(16,Math.min(o-n/2,i)),c=t.bottom+12;c+r>window.innerHeight-16&&(c=t.top-r-12),c<16&&(c=16,s=Math.min(t.right+12,i),s=Math.max(16,s)),s=Math.max(16,Math.min(s,i)),c=Math.max(16,Math.min(c,a)),e.style.left=`${s}px`,e.style.top=`${c}px`}function ae(e){let t=document.getElementById(`tut-next`);t&&(t.onclick=()=>e===y.length-1?T():(ne(b),++b>=y.length?T():E(b),void 0));let n=document.getElementById(`tut-prev`);n&&(n.onclick=()=>(ne(b),b=Math.max(0,b-1),E(b),void 0));let r=document.getElementById(`tut-skip`);r&&(r.onclick=()=>T())}var oe=`?`,D=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,se=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,O=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,k=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,ce=`<svg width="32" height="32" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,le=`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`;function A(e,t){return e?`<img id="mockup-avatar" src="${e}" class="w-full h-full rounded-full object-cover" />`:`<div id="mockup-avatar" class="w-full h-full rounded-full bg-gradient-to-br ${t?`from-zinc-600 to-zinc-800`:`from-sky-400 to-indigo-500`} flex items-center justify-center text-white text-sm font-bold">${oe}</div>`}function ue(e,t){let n=t?`#18181b`:`#ffffff`,r=t?`text-zinc-100`:`text-zinc-900`,i=t?`text-zinc-400`:`text-zinc-500`,a=t?`text-zinc-300`:`text-zinc-800`,o=t?`border-zinc-700`:`border-zinc-200`;return`
    <div id="mockup-card" class="rounded-2xl shadow-2xl shadow-black/20 mx-auto overflow-hidden ring-1 ring-white/[6%] p-3" style="width:400px; height:520px;font-family:${e.fontFamily};background:var(--chat-bg, ${n})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
      <div class="flex items-start gap-3">
        <div class="w-11 h-11 rounded-full shrink-0 overflow-hidden">
          ${A(e.avatar,t)}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1">
            <span id="mockup-author" class="text-[15px] font-bold ${r} leading-tight truncate">${p(e.author)}</span>
            <span class="text-[13px] ${i}">@${p(e.handle)}</span>
            <span class="text-[13px] ${i}">· 1h</span>
          </div>
        </div>
      </div>
      <p id="mockup-message" class="mt-2 text-[15px] ${a} leading-relaxed whitespace-pre-wrap break-words">${p(e.message)}</p>
      <div class="mt-2 h-48 rounded-xl ${t?`bg-zinc-800`:`bg-zinc-100`} flex items-center justify-center ${i} text-sm">📷</div>
      <div class="flex items-center justify-between mt-2 pt-2 ${o} border-t text-sm ${i}">
        <div class="flex items-center gap-5">
          <span class="flex items-center gap-1">${O} <span id="mockup-replies">1</span></span>
          <span class="flex items-center gap-1">${se} <span id="mockup-retweets">3</span></span>
          <span class="flex items-center gap-1">${D} <span id="mockup-likes">12</span></span>
        </div>
        <span>${k}</span>
      </div>
    </div>
  `}function de(e,t){let n=t?`#000000`:`#ffffff`,r=t?`text-white`:`text-zinc-900`,i=t?`text-zinc-400`:`text-zinc-500`;return`
    <div id="mockup-card" class="rounded-2xl shadow-2xl shadow-black/20 mx-auto overflow-hidden ring-1 ring-white/[6%]" style="width:400px; height:600px;font-family:${e.fontFamily};background:var(--chat-bg, ${n})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
      <div class="flex items-center gap-3 px-3 py-2.5">
        <div class="w-8 h-8 rounded-full shrink-0 overflow-hidden">
          ${A(e.avatar,t)}
        </div>
        <div class="flex-1 min-w-0">
          <span id="mockup-author" class="text-[13px] font-semibold ${r} leading-tight truncate">${p(e.author)}</span>
        </div>
        <span class="${i}">${le}</span>
      </div>
      <div class="w-full h-72 ${t?`bg-zinc-800`:`bg-zinc-100`} flex items-center justify-center ${i} text-sm">📷</div>
      <div class="px-3 pt-2 pb-3">
        <div class="flex items-center gap-3 text-xl ${r}">
          <span>${D}</span>
          <span>${O}</span>
          <span class="ml-auto">${k}</span>
        </div>
        <p class="mt-1 text-[13px] font-semibold ${r}"><span id="mockup-likes">142</span> likes</p>
        <p class="mt-1 text-[13px] ${r}"><span class="font-semibold">${p(e.author)}</span> <span id="mockup-message" class="${r}">${p(e.message)}</span></p>
        <p class="mt-1 text-[13px] ${i}">View all 3 comments</p>
        <p class="mt-0.5 text-[11px] ${i} uppercase tracking-wider">1 hour ago</p>
      </div>
    </div>
  `}function et(e,t){let n=t?`#1a1a2e`:`#f0f2f5`,r=t?`#1c1c2e`:`#007aff`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:${t?`#121212`:`#ffffff`};background:${t?`#121212`:`#ffffff`}">
        <div class="flex items-center justify-between px-6 h-[44px] shrink-0 text-white" style="background:${r}">
          <span class="text-[14px] font-semibold tracking-tight" style="font-family:-apple-system,system-ui,sans-serif">09:41</span>
          <div class="flex items-center gap-1.5">
            <span class="text-[11px]"><svg width="16" height="12" viewBox="0 0 18 12" fill="none"><rect x="1" y="8" width="2" height="3" rx="0.4" fill="currentColor"/><rect x="5" y="5" width="2" height="6" rx="0.4" fill="currentColor"/><rect x="9" y="2.5" width="2" height="8.5" rx="0.4" fill="currentColor"/><rect x="13" y="0.5" width="2" height="10.5" rx="0.4" fill="currentColor"/></svg></span>
            <span class="text-[11px]"><svg width="16" height="12" viewBox="0 0 18 12" fill="none"><path d="M9 11.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-3.3-3.3a4.5 4.5 0 0 1 6.6 0l-1.1 1.1a3 3 0 0 0-4.4 0L5.7 8.2zM2.9 5.1a8 8 0 0 1 12.2 0l-1.1 1.1a6.5 6.5 0 0 0-10 0L2.9 5.1z" fill="currentColor"/></svg></span>
            <span class="text-[11px]"><svg width="24" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2" width="19.5" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="3.5" width="2" height="5" rx="0.75" fill="currentColor"/></svg></span>
          </div>
        </div>
        <div class="flex items-center gap-2 px-3 py-1.5 shrink-0 text-white" style="background:${r}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          <span id="mockup-author" class="text-[15px] font-medium">${p(e.author)}</span>
        </div>
        <div class="flex-1 p-3 overflow-y-auto flex flex-col gap-3" style="background:var(--chat-bg, ${n})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
          <div class="flex justify-end">
            <div class="max-w-[75%] rounded-2xl px-3.5 py-2" style="background:#007aff">
              <p id="mockup-message" class="text-white text-[15px]/[1.4] whitespace-pre-wrap break-words">${p(e.message)}</p>
              <div class="flex items-center justify-end gap-1 mt-0.5">
                <span class="text-[11px] text-[#ffffffcc]">${p(e.timestamp)}</span>
                <svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#53bdeb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#53bdeb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></svg>
              </div>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t?`#1a1a2e`:`#f0f2f5`}">
          <div class="flex-1 rounded-2xl px-4 py-2 text-[15px] bg-white text-zinc-400">Aa</div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#007aff" stroke-width="2.5" stroke-linecap="round"><polygon points="22 2 11 13 22 2"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </div>
      </div>
    </div>
  `}function tt(e,t){let n=`text-white`,r=t?`#111111`:`#161616`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col relative" style="border-color:#111;background:var(--chat-bg, ${r})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
        <div class="absolute inset-0 ${t?`bg-zinc-900`:`bg-zinc-800`} flex items-center justify-center text-6xl">🎵</div>
        <div class="absolute inset-0" style="background:linear-gradient(transparent 60%, rgba(0,0,0,0.7))"></div>
        <div class="relative z-10 flex flex-col h-full">
          <div class="flex items-center justify-between px-5 pt-12 pb-2">
            <span class="text-white text-[10px] font-semibold tracking-wider uppercase">Following</span>
            <span class="text-white text-[10px] font-semibold tracking-wider uppercase border-b-2 border-white pb-0.5">For You</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <div class="flex-1"></div>
          <div class="relative z-10 px-4 pb-4">
            <div class="flex items-start gap-3">
              <div class="flex-1 min-w-0">
                <p class="text-[14px] font-bold ${n}"><span id="mockup-author">${p(e.author)}</span> <span class="font-normal text-zinc-300">@${p(e.handle)}</span></p>
                <p id="mockup-message" class="mt-1 text-[13px] ${n} leading-relaxed whitespace-pre-wrap">${p(e.message)}</p>
              </div>
              <div class="flex flex-col items-center gap-3 shrink-0">
                <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-white/50">
                  ${A(e.avatar,!1)}
                </div>
                <div class="flex flex-col items-center gap-4 text-white text-xs">
                  <div class="flex flex-col items-center gap-0.5">${D}<span id="mockup-likes" class="text-[10px]">12.4k</span></div>
                  <div class="flex flex-col items-center gap-0.5">${O}<span id="mockup-replies" class="text-[10px]">241</span></div>
                  <div class="flex flex-col items-center gap-0.5">${k}<span class="text-[10px]">Share</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function j(e){let t=e.mockupTheme===`dark`,n=e.theme||`twitter`;if(e.viewMode===`desktop`)switch(n){case`instagram`:return it(e,t);case`messenger`:return ot(e,t);case`tiktok`:return at(e,t);default:return rt(e,t)}switch(n){case`instagram`:return de(e,t);case`messenger`:return et(e,t);case`tiktok`:return tt(e,t);default:return ue(e,t)}}function M(e){if(e.viewMode===`desktop`){nt(e);return}let t=e.theme||`twitter`;N(`mockup-author`,t=>{t&&(t.textContent=e.author)}),N(`mockup-message`,t=>{t&&(t.textContent=e.message)}),N(`mockup-likes`,e=>{e&&(e.textContent=`142`)}),N(`mockup-replies`,e=>{e&&(e.textContent=`1`)}),N(`mockup-retweets`,e=>{e&&(e.textContent=`3`)}),t===`messenger`?N(`mockup-avatar`,t=>{t&&st(t,e,!1)}):N(`mockup-avatar`,t=>{t&&st(t,e,e.mockupTheme===`dark`)})}function nt(e){let t=e.mockupTheme===`dark`;N(`mockup-author`,t=>{t&&(t.textContent=e.author)}),N(`mockup-author-header`,t=>{t&&(t.textContent=e.author)}),N(`mockup-message`,t=>{t&&(t.textContent=e.message)}),N(`mockup-message-preview`,t=>{t&&(t.textContent=e.message)}),document.querySelectorAll(`#mockup-avatar`).forEach(n=>{st(n,e,t)})}function rt(e,t){let n=t?`#000000`:`#ffffff`,r=t?`#000000`:`#ffffff`,i=t?`text-zinc-100`:`text-zinc-900`,a=`text-zinc-500`,o=t?`border-zinc-800`:`border-zinc-200`,s=A(e.avatar,t);return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1100px; height:750px; font-family:${e.fontFamily}; border-color:${t?`#2f3336`:`#eff3f4`}; background:${n};">
      <div class="w-[250px] shrink-0 border-r flex flex-col justify-between p-4" style="border-color:${t?`#2f3336`:`#eff3f4`}; background:${r};">
        <div class="flex flex-col gap-6">
          <div class="px-2 cursor-pointer text-white">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </div>
          <div class="flex flex-col gap-1 text-left">
            <div class="flex items-center gap-4 px-3 py-2.5 rounded-full hover:bg-white/10 font-bold text-lg cursor-pointer ${i}">
              <span>🏠</span> <span>Home</span>
            </div>
            <div class="flex items-center gap-4 px-3 py-2.5 rounded-full hover:bg-white/10 font-medium text-lg cursor-pointer ${a}">
              <span>🔍</span> <span>Explore</span>
            </div>
            <div class="flex items-center gap-4 px-3 py-2.5 rounded-full hover:bg-white/10 font-medium text-lg cursor-pointer ${a}">
              <span>🔔</span> <span>Notifications</span>
            </div>
            <div class="flex items-center gap-4 px-3 py-2.5 rounded-full hover:bg-white/10 font-medium text-lg cursor-pointer ${a}">
              <span>✉️</span> <span>Messages</span>
            </div>
            <div class="flex items-center gap-4 px-3 py-2.5 rounded-full hover:bg-white/10 font-medium text-lg cursor-pointer ${a}">
              <span>👤</span> <span>Profile</span>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-3 p-2 rounded-full hover:bg-white/10 cursor-pointer text-left">
          <div class="w-10 h-10 rounded-full overflow-hidden shrink-0">
            ${s}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-bold text-sm truncate ${i}">${p(e.author)}</div>
            <div class="text-xs truncate ${a}">@${p(e.handle)}</div>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col min-w-0 text-left">
        <div class="h-14 shrink-0 flex items-center px-4 border-b font-bold text-lg select-none" style="border-color:${t?`#2f3336`:`#eff3f4`}; background:${n}; color:${t?`#fff`:`#000`};">
          Post
        </div>
        <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full overflow-hidden shrink-0">
              ${s}
            </div>
            <div>
              <div id="mockup-author" class="font-bold text-[16px] leading-tight ${i}">${p(e.author)}</div>
              <div class="text-[14px] ${a}">@${p(e.handle)}</div>
            </div>
          </div>
          <div id="mockup-message" class="text-[20px]/[1.4] whitespace-pre-wrap break-words ${i}">${p(e.message)}</div>
          <div class="w-full h-[320px] rounded-xl ${t?`bg-zinc-800`:`bg-zinc-100`} flex items-center justify-center ${a} text-sm" style="${e.chatBg?`background-image:url(${e.chatBg});background-size:cover;background-position:center;`:``}">
            ${e.chatBg?``:`📷`}
          </div>
          <div class="text-[14.5px] py-1 border-y ${o} ${a} select-none">
            7:18 PM · Jun 10, 2026 · <span class="font-semibold ${i}">142.5K</span> Views
          </div>
          <div class="flex gap-6 py-1 border-b ${o} text-[14px] ${a} select-none">
            <span><strong class="font-semibold ${i}">3</strong> Reposts</span>
            <span><strong class="font-semibold ${i}">12</strong> Likes</span>
            <span><strong class="font-semibold ${i}">1</strong> Bookmark</span>
          </div>
          <div class="flex items-center justify-around py-1 border-b ${o} ${a} select-none">
            <span class="cursor-pointer hover:text-sky-500">${O}</span>
            <span class="cursor-pointer hover:text-emerald-500">${se}</span>
            <span class="cursor-pointer hover:text-rose-500">${D}</span>
            <span class="cursor-pointer hover:text-sky-500">${k}</span>
          </div>
        </div>
      </div>
      <div class="w-[350px] shrink-0 border-l p-4 flex flex-col gap-4 text-left" style="border-color:${t?`#2f3336`:`#eff3f4`}; background:${r};">
        <div class="flex items-center gap-3 px-4 py-2.5 rounded-full text-sm" style="background:${t?`#202327`:`#eff3f4`}; color:${a};">
          <span>🔍</span> <span>Search X</span>
        </div>
        <div class="rounded-2xl p-4 flex flex-col gap-3" style="background:${t?`#16181c`:`#f7f9f9`};">
          <h3 class="font-bold text-lg ${i}">What's happening</h3>
          <div class="flex flex-col gap-0.5">
            <span class="text-xs ${a}">Technology · Trending</span>
            <span class="font-bold text-sm ${i}">KoalaSnap v3.0</span>
            <span class="text-xs ${a}">10.2K posts</span>
          </div>
        </div>
      </div>
    </div>
  `}function it(e,t){let n=t?`#000000`:`#ffffff`,r=t?`text-white`:`text-zinc-900`,i=A(e.avatar,t);return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:900px; height:600px; font-family:${e.fontFamily}; border-color:${t?`#262626`:`#dbdbdb`}; background:${n};">
      <div class="flex-1 h-full flex items-center justify-center shrink-0" style="background:${t?`#050505`:`#fafafa`}; border-right:1px solid ${t?`#262626`:`#dbdbdb`};">
        <div class="w-full h-full flex items-center justify-center" style="${e.chatBg?`background-image:url(${e.chatBg});background-size:cover;background-position:center;`:``}">
          ${e.chatBg?``:`<span class="text-3xl text-zinc-500">📷 Photo</span>`}
        </div>
      </div>
      <div class="w-[360px] shrink-0 flex flex-col h-full text-left" style="background:${n};">
        <div class="flex items-center gap-3 px-4 py-3 border-b shrink-0" style="border-color:${t?`#262626`:`#dbdbdb`};">
          <div class="w-8 h-8 rounded-full overflow-hidden shrink-0">
            ${i}
          </div>
          <div class="flex-1 min-w-0">
            <span id="mockup-author" class="text-[14px] font-semibold truncate ${r}">${p(e.author)}</span>
          </div>
          <span class="text-xs font-semibold text-[#0095f6] cursor-pointer hover:text-white select-none">Follow</span>
        </div>
        <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-full overflow-hidden shrink-0">
              ${i}
            </div>
            <div>
              <span class="text-[14px] font-semibold mr-1.5 ${r}">${p(e.author)}</span>
              <span id="mockup-message" class="text-[14px] whitespace-pre-wrap break-words ${r}">${p(e.message)}</span>
            </div>
          </div>
          <div class="flex items-start gap-3 opacity-60">
            <div class="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-white text-xs font-bold shrink-0">U</div>
            <div>
              <span class="text-[14px] font-semibold mr-1.5 ${r}">user_99</span>
              <span class="text-[14px] ${r}">This looks incredible! 🐨🚀</span>
            </div>
          </div>
        </div>
        <div class="px-4 py-3 border-t shrink-0 flex flex-col gap-2" style="border-color:${t?`#262626`:`#dbdbdb`};">
          <div class="flex items-center justify-between text-xl ${r} select-none">
            <div class="flex items-center gap-4">
              <span class="cursor-pointer">${D}</span>
              <span class="cursor-pointer">${O}</span>
              <span class="cursor-pointer">${k}</span>
            </div>
            <span class="cursor-pointer">🔖</span>
          </div>
          <div id="mockup-likes" class="text-[14px] font-semibold ${r}">142 likes</div>
          <div class="text-[10px] uppercase tracking-wider text-zinc-500">1 hour ago</div>
        </div>
        <div class="px-4 py-3 border-t shrink-0 flex items-center gap-3" style="border-color:${t?`#262626`:`#dbdbdb`};">
          <span class="text-lg">😊</span>
          <div class="flex-1 text-[14px] opacity-40">Add a comment...</div>
          <span class="text-xs font-semibold text-[#0095f6] opacity-50 cursor-pointer select-none">Post</span>
        </div>
      </div>
    </div>
  `}function at(e,t){let n=t?`#121212`:`#ffffff`,r=t?`#121212`:`#ffffff`,i=t?`text-zinc-100`:`text-zinc-900`,a=`text-zinc-500`,o=t?`border-zinc-800`:`border-zinc-200`,s=A(e.avatar,t);return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1100px; height:750px; font-family:${e.fontFamily}; border-color:${t?`#2f2f2f`:`#e3e3e3`}; background:${n};">
      <div class="w-[240px] shrink-0 border-r flex flex-col p-4 gap-6 text-left" style="border-color:${t?`#2f2f2f`:`#e3e3e3`}; background:${r};">
        <div class="flex items-center gap-1.5 px-2 select-none cursor-pointer">
          <span class="text-xl">🎵</span> <span class="font-black text-xl tracking-tighter ${i}">TikTok</span>
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5 font-bold text-lg cursor-pointer text-[#fe2c55]">
            <span>🏠</span> <span>For You</span>
          </div>
          <div class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5 font-semibold text-lg cursor-pointer ${i}">
            <span>👥</span> <span>Following</span>
          </div>
          <div class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5 font-semibold text-lg cursor-pointer ${i}">
            <span>👀</span> <span>Friends</span>
          </div>
          <div class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5 font-semibold text-lg cursor-pointer ${i}">
            <span>👤</span> <span>Profile</span>
          </div>
        </div>
      </div>
      <div class="flex-1 flex items-center justify-center shrink-0" style="background:#000000; position:relative;">
        <div class="w-full h-full flex items-center justify-center" style="${e.chatBg?`background-image:url(${e.chatBg});background-size:cover;background-position:center;`:``}">
          ${e.chatBg?``:`<span class="text-4xl text-white opacity-40">${ce}</span>`}
        </div>
      </div>
      <div class="w-[360px] shrink-0 flex flex-col h-full text-left" style="background:${n}; border-left:1px solid ${t?`#2f2f2f`:`#e3e3e3`};">
        <div class="p-4 border-b flex flex-col gap-3 shrink-0" style="border-color:${t?`#2f2f2f`:`#e3e3e3`};">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full overflow-hidden shrink-0">
              ${s}
            </div>
            <div class="flex-1 min-w-0">
              <span id="mockup-author" class="font-bold text-[15px] truncate block ${i}">${p(e.author)}</span>
              <span class="text-[13px] truncate block ${a}">@${p(e.handle)}</span>
            </div>
            <button class="bg-[#fe2c55] text-white px-4 py-1.5 rounded font-semibold text-xs hover:bg-[#ef234c] transition-all select-none">Follow</button>
          </div>
          <div id="mockup-message" class="text-[14.5px] leading-relaxed whitespace-pre-wrap break-words ${i}">${p(e.message)}</div>
          <div class="text-xs ${a}">🎵 original sound - ${p(e.author)}</div>
        </div>
        <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div class="flex items-center justify-around py-2 border-b ${o} select-none">
            <div class="flex flex-col items-center gap-0.5">
              <div class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer text-white">${D}</div>
              <span id="mockup-likes" class="text-xs ${a}">12.4k</span>
            </div>
            <div class="flex flex-col items-center gap-0.5">
              <div class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer text-white">${O}</div>
              <span id="mockup-replies" class="text-xs ${a}">241</span>
            </div>
            <div class="flex flex-col items-center gap-0.5">
              <div class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer text-white">${k}</div>
              <span class="text-xs ${a}">Share</span>
            </div>
          </div>
          <div class="flex-1 flex flex-col gap-3">
            <h4 class="text-xs font-bold uppercase tracking-wider ${a}">Comments</h4>
            <div class="flex items-start gap-3 opacity-60">
              <div class="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-white text-xs font-bold shrink-0">U</div>
              <div>
                <span class="text-xs font-semibold mr-1.5 ${i}">user_one</span>
                <p class="text-[13px] ${i}">Awesome video! 🐨🐨</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function ot(e,t){let n=t?`#181818`:`#ffffff`,r=t?`#1c1c1e`:`#ffffff`,i=t?`#2e2e2e`:`#f0f2f5`,a=t?`rgba(255,255,255,0.08)`:`rgba(0,0,0,0.08)`,o=t?`#aebac1`:`#65676b`,s=t?`#ffffff`:`#050505`,c=A(e.avatar,t);return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${a}; background:${n}; color:${s};">
      <div class="w-[320px] flex flex-col shrink-0 border-r" style="border-color:${a}; background:${n};">
        <div class="h-[60px] shrink-0 flex items-center justify-between px-4 text-left" style="background:${r};">
          <span class="text-xl font-bold ${s}">Chats</span>
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center cursor-pointer select-none">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
          </div>
        </div>
        <div class="p-2 shrink-0">
          <div class="flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs" style="background:${t?`#2e2e2e`:`#f0f2f5`}; color:${o};">
            <span>🔍</span> <span class="opacity-70">Search Messenger</span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto flex flex-col text-left">
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none" style="background:${i};">
            <div class="w-11 h-11 rounded-full overflow-hidden shrink-0">
              ${c}
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span id="mockup-author" class="font-semibold text-[15px] truncate" style="color:${s};">${p(e.author)}</span>
                <span class="text-[12px] shrink-0" style="color:${o};">${p(e.timestamp)}</span>
              </div>
              <div class="flex items-center gap-1 mt-0.5">
                <span id="mockup-message-preview" class="text-[13px] truncate flex-1" style="color:${o};">${p(e.message)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col min-w-0 text-left">
        <div class="h-[60px] shrink-0 flex items-center justify-between px-4 border-b" style="border-color:${a}; background:${r};">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-full overflow-hidden shrink-0">
              ${c}
            </div>
            <div class="min-w-0">
              <div id="mockup-author-header" class="font-bold text-[15.5px] truncate" style="color:${s};">${p(e.author)}</div>
              <div class="text-[12px] truncate" style="color:${o};">Active 1m ago</div>
            </div>
          </div>
          <div class="flex items-center gap-5" style="color:#0084ff;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </div>
        </div>
        <div id="messenger-chat-container" class="flex-1 p-6 overflow-y-auto flex flex-col justify-end" style="background:var(--chat-bg, ${t?`#1a1a2e`:`#f0f2f5`}); ${e.chatBg?`background-image:url(${e.chatBg});background-size:cover`:``}">
          <div class="flex justify-end">
            <div class="max-w-[70%] rounded-2xl px-4 py-2" style="background:#0084ff;">
              <p id="mockup-message" class="text-white text-[15px]/[1.4] whitespace-pre-wrap break-words">${p(e.message)}</p>
              <div class="flex items-center justify-end gap-1 mt-0.5">
                <span class="text-[11px] text-[#ffffffcc]">${p(e.timestamp)}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="h-[60px] shrink-0 flex items-center gap-3 px-4 py-2 border-t" style="border-color:${a}; background:${r};">
          <div class="flex-1 rounded-full px-4 py-2.5 text-[15px] bg-[#f0f2f5] text-zinc-400" style="background:${t?`#2e2e2e`:`#f0f2f5`}; color:${t?`#ffffff`:`#000000`};">
            <span class="opacity-50">Aa</span>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0084ff" stroke-width="2.5" stroke-linecap="round"><polygon points="22 2 11 13 22 2"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </div>
      </div>
    </div>
  `}function st(e,t,n){if(t.avatar){let n=document.createElement(`img`);n.id=`mockup-avatar`,n.src=t.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,e.replaceWith(n)}else{let t=document.createElement(`div`);t.id=`mockup-avatar`,t.className=`w-full h-full rounded-full bg-gradient-to-br ${n?`from-zinc-600 to-zinc-800`:`from-sky-400 to-indigo-500`} flex items-center justify-center text-white text-sm font-bold`,t.textContent=oe,e.replaceWith(t)}}function N(e,t){let n=document.getElementById(e);n&&t(n)}var P=`<svg width="20" height="20" viewBox="0 0 24 24" fill="#949ba4"><path d="M5 9h14M5 15h14M11 3L9 21M15 3l-2 18"/></svg>`,ct=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#949ba4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/></svg>`,lt=`<svg width="16" height="16" viewBox="0 0 24 24" fill="#949ba4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,ut=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#949ba4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,dt=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b5bac1" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,en=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b5bac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,tn={guildsBg:`#e3e5e8`,sidebarBg:`#f2f3f5`,chatBg:`#ffffff`,inputBg:`#ebedef`,sidebarText:`#4e5058`,chatText:`#2e3035`,inputText:`#2e3035`,userAreaBg:`#ebedef`,userTagText:`#313338`,placeholder:`#5c5e66`,divider:`#e3e5e8`,borderCol:`rgba(0,0,0,0.06)`,dotPattern:`none`},nn={guildsBg:`#1e1f22`,sidebarBg:`#2b2d31`,chatBg:`#313338`,inputBg:`#383a40`,sidebarText:`#949ba4`,chatText:`#dbdee1`,inputText:`#dbdee1`,userAreaBg:`#232428`,userTagText:`#f2f3f5`,placeholder:`#949ba4`,divider:`#3f4147`,borderCol:`rgba(255,255,255,0.04)`,dotPattern:`url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='2' fill='white' opacity='0.02'/%3E%3Ccircle cx='100' cy='60' r='1.5' fill='white' opacity='0.015'/%3E%3Ccircle cx='170' cy='30' r='1' fill='white' opacity='0.02'/%3E%3Ccircle cx='50' cy='120' r='1.5' fill='white' opacity='0.015'/%3E%3Ccircle cx='150' cy='150' r='2' fill='white' opacity='0.02'/%3E%3C/svg%3E")`};function rn(e,t){let n=e.mockupTheme===`dark`,r=n?`#949ba4`:`#5c5e66`,i=n?`#ffffff`:`#313338`,a=e.avatar?`<img id="discord-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="discord-avatar" class="w-full h-full rounded-full bg-[#5865F2] flex items-center justify-center text-white text-[11px] font-bold">?</div>`,o=e.avatar?`<img src="${e.avatar}" class="w-full h-full rounded-[15px] object-cover" />`:`<div class="w-full h-full rounded-[15px] bg-[#5865F2] flex items-center justify-center text-white font-bold text-sm">KS</div>`;return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${t.borderCol}; background:${t.chatBg};">
      <div class="w-[72px] shrink-0 flex flex-col items-center py-3 gap-2" style="background:${t.guildsBg};">
        <div class="w-12 h-12 rounded-[24px] bg-[#5865F2] hover:rounded-[16px] transition-all flex items-center justify-center text-white cursor-pointer select-none">
          <svg width="28" height="20" viewBox="0 0 28 20" fill="currentColor">
            <path d="M23.02 2.24c-1.72-.77-3.56-1.34-5.48-1.68-.24.4-.5.87-.68 1.34a20.5 20.5 0 0 0-5.72 0 12.3 12.3 0 0 0-.7-1.34C8.5 1 6.68 1.57 4.96 2.4 1.5 7.4.56 12.28 1.02 17.1c2.3 1.65 4.5 2.65 6.7 3.3.52-.7 1-1.47 1.4-2.3-1.45-.53-2.82-1.2-4.1-2 .16-.1.32-.23.47-.35 4.3 2 9 2 13.3 0 .15.12.3.24.46.35-1.28.8-2.65 1.48-4.1 2 .4.8.88 1.57 1.4 2.3 2.2-.66 4.4-1.65 6.7-3.3.56-5.63-.38-10.45-3.84-14.86zM9.7 13c-1.3 0-2.37-1.16-2.37-2.6S8.4 7.8 9.7 7.8c1.3 0 2.37 1.16 2.37 2.6S11 13 9.7 13zm8.6 0c-1.3 0-2.37-1.16-2.37-2.6s1.07-2.6 2.37-2.6 2.37 1.16 2.37 2.6-1.06 2.6-2.37 2.6z"/>
          </svg>
        </div>
        <div class="w-8 h-[2px] rounded bg-white/10 my-1"></div>
        <div class="w-12 h-12 rounded-[16px] overflow-hidden cursor-pointer select-none ring-2 ring-[#5865F2]">
          ${o}
        </div>
        <div class="w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all bg-white/5 hover:bg-[#23a55a] flex items-center justify-center text-white font-bold cursor-pointer select-none text-sm">A</div>
        <div class="w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all bg-white/5 hover:bg-[#f43f5e] flex items-center justify-center text-white font-bold cursor-pointer select-none text-sm">B</div>
        <div class="w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all bg-white/5 hover:bg-[#eab308] flex items-center justify-center text-white font-bold cursor-pointer select-none text-sm">+</div>
      </div>
      <div class="w-[240px] shrink-0 flex flex-col" style="background:${t.sidebarBg};">
        <div class="h-12 border-b flex items-center justify-between px-4 font-semibold select-none cursor-pointer" style="border-color:${t.borderCol}; color:${i};">
          <span class="truncate">KoalaSnap Server</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div class="flex-1 overflow-y-auto px-2 py-3 flex flex-col gap-0.5">
          <div class="flex items-center justify-between px-2 py-1 text-[12px] font-bold uppercase tracking-wider mb-1" style="color:${r};">
            <span>Text Channels</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
          <div class="flex items-center gap-1.5 px-2 py-1.5 rounded font-medium text-[15px] select-none cursor-pointer text-white bg-white/10">
            ${P}
            <span class="truncate">general</span>
          </div>
          <div class="flex items-center gap-1.5 px-2 py-1.5 rounded font-medium text-[15px] select-none cursor-pointer hover:bg-white/5" style="color:${r};">
            ${P}
            <span class="truncate">announcements</span>
          </div>
          <div class="flex items-center gap-1.5 px-2 py-1.5 rounded font-medium text-[15px] select-none cursor-pointer hover:bg-white/5" style="color:${r};">
            ${P}
            <span class="truncate">feedback</span>
          </div>
          <div class="flex items-center gap-1.5 px-2 py-1.5 rounded font-medium text-[15px] select-none cursor-pointer hover:bg-white/5 mt-4" style="color:${r};">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>
            <span class="truncate">Voice Chat</span>
          </div>
        </div>
        <div class="h-[52px] px-2 flex items-center justify-between shrink-0" style="background:${t.userAreaBg};">
          <div class="flex items-center gap-2 min-w-0 flex-1">
            <div class="w-8 h-8 rounded-full overflow-hidden shrink-0 relative">
              ${a}
              <div class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#232428] bg-[#23a55a]"></div>
            </div>
            <div class="min-w-0 flex flex-col justify-center">
              <span class="text-xs font-semibold truncate" style="color:${t.userTagText};">${p(e.username)}</span>
              <span class="text-[10px] truncate" style="color:${r};">online</span>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0" style="color:${r};">
            <button class="p-1 rounded hover:bg-white/5"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.42 2.72 6.2 6 6.6V21h2v-3.4c3.28-.4 6-3.18 6-6.6h-1.7z"/></svg></button>
            <button class="p-1 rounded hover:bg-white/5"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.25z"/></svg></button>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col min-w-0">
        <div class="h-12 border-b flex items-center justify-between px-4 shrink-0" style="border-color:${t.borderCol}; background:${t.chatBg};">
          <div class="flex items-center gap-2 min-w-0">
            ${P}
            <span class="font-bold text-[15.5px] truncate" style="color:${i};">general</span>
          </div>
          <div class="flex items-center gap-4.5" style="color:${r};">
            ${ct}
            ${lt}
            <div class="relative flex items-center rounded bg-black/20 px-2 py-0.5 text-xs">
              <input type="text" placeholder="Search" class="bg-transparent outline-0 w-24 text-white" />
              ${ut}
            </div>
          </div>
        </div>
        <div class="flex-1 p-4 overflow-y-auto" style="background:${t.chatBg}${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:`;background-image:${t.dotPattern}`}">
          <div id="discord-chat-container" class="flex flex-col gap-4">
            <div class="mb-4">
              <div class="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white mb-2">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 9h14M5 15h14M11 3L9 21M15 3l-2 18"/></svg>
              </div>
              <h2 class="text-2xl font-bold text-white leading-tight">Welcome to #general!</h2>
              <p class="text-[14px]" style="color:${r};">This is the start of the #general channel.</p>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full overflow-hidden shrink-0 mt-0.5">
                ${a}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-baseline gap-2">
                  <span id="discord-username" class="font-medium text-[16px] leading-tight truncate max-w-[280px]" style="color: ${e.roleColor}">${p(e.username)}</span>
                  <span id="discord-timestamp" class="text-xs leading-tight shrink-0" style="color:${r};">${p(e.timestamp)}</span>
                </div>
                <div id="discord-message" class="text-[16px]/[1.4] mt-0.5 whitespace-pre-wrap break-words" style="color:${t.chatText};">${p(e.message)}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="shrink-0 px-4 py-3" style="background:${t.chatBg};">
          <div class="flex items-center gap-3 rounded-lg px-4 py-2.5" style="background:${t.inputBg};">
            <span>${dt}</span>
            <span class="flex-1 text-[15px]" style="color:${t.placeholder};">Message #general</span>
            <span>${en}</span>
          </div>
        </div>
      </div>
      <div class="w-[240px] shrink-0 border-l flex flex-col p-4 gap-4" style="border-color:${t.borderCol}; background:${t.sidebarBg};">
        <div>
          <h3 class="text-[12px] font-bold uppercase tracking-wider mb-2" style="color:${r};">Online — 1</h3>
          <div class="flex items-center gap-2.5 py-1.5 cursor-pointer">
            <div class="w-8 h-8 rounded-full overflow-hidden relative">
              ${a}
              <div class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#2b2d31] bg-[#23a55a]"></div>
            </div>
            <span class="text-[14.5px] font-medium truncate" style="color:${e.roleColor}">${p(e.username)}</span>
          </div>
        </div>
        <div>
          <h3 class="text-[12px] font-bold uppercase tracking-wider mb-2" style="color:${r};">Offline — 2</h3>
          <div class="flex items-center gap-2.5 py-1.5 opacity-40">
            <div class="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-white text-xs">K</div>
            <span class="text-[14.5px] font-medium truncate" style="color:${r};">KoalaBot</span>
          </div>
          <div class="flex items-center gap-2.5 py-1.5 opacity-40">
            <div class="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-white text-xs">M</div>
            <span class="text-[14.5px] font-medium truncate" style="color:${r};">MemberOne</span>
          </div>
        </div>
      </div>
    </div>
  `}function an(e){F(`discord-username`,t=>{t.textContent=e.username,t.style.color=e.roleColor}),F(`discord-timestamp`,t=>{t.textContent=e.timestamp}),F(`discord-message`,t=>{t.textContent=e.message}),document.querySelectorAll(`#discord-avatar`).forEach(t=>{if(e.avatar){let n=document.createElement(`img`);n.id=`discord-avatar`,n.src=e.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let e=document.createElement(`div`);e.id=`discord-avatar`,e.className=`w-full h-full rounded-full bg-[#5865F2] flex items-center justify-center text-white text-[11px] font-bold`,e.textContent=`?`,t.replaceWith(e)}})}function F(e,t){let n=document.getElementById(e);n&&t(n)}var on=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e9edef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,sn=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,cn=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,ln=`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><path d="M9 11.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-3.3-3.3a4.5 4.5 0 0 1 6.6 0l-1.1 1.1a3 3 0 0 0-4.4 0L5.7 8.2zM2.9 5.1a8 8 0 0 1 12.2 0l-1.1 1.1a6.5 6.5 0 0 0-10 0L2.9 5.1z" fill="currentColor"/></svg>`,un=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,dn=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,er=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,tr=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#53bdeb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#53bdeb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></svg>`,nr=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#8696a0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></svg>`,rr=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ir=`<svg width="8" height="8" viewBox="0 0 8 8" fill="#53bdeb"><circle cx="4" cy="4" r="4"/></svg>`,ar=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" stroke-dasharray="10 4 6 4"/></svg>`,or=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,sr=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,cr=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,lr=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,ur=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,dr={barBg:`#008069`,chatBg:`#efeae2`,sentBg:`#d9fdd3`,recvBg:`#ffffff`,sentText:`#111b21`,recvText:`#111b21`,timeText:`#667781`,inputBg:`#f0f2f5`,fieldBg:`#ffffff`,fieldText:`#111b21`,placeholder:`#8696a0`},ei={barBg:`#202c33`,chatBg:`#0b141a`,sentBg:`#005c4b`,recvBg:`#202c33`,sentText:`#e9edef`,recvText:`#e9edef`,timeText:`#ffffff8c`,inputBg:`#202c33`,fieldBg:`#2a3942`,fieldText:`#e9edef`,placeholder:`#8696a0`};function I(e){return e.mockupTheme===`light`?dr:ei}function ti(e,t){let n=e.mockupTheme===`dark`,r=n?`#111b21`:`#ffffff`,i=n?`#202c33`:`#f0f2f5`,a=n?`#2a3942`:`#f0f2f5`,o=n?`rgba(255,255,255,0.08)`:`rgba(0,0,0,0.08)`,s=n?`#8696a0`:`#667781`,c=n?`#e9edef`:`#111b21`,l=e.messages[e.messages.length-1]||{text:``,time:``},u=l.text||(l.image?`📷 Photo`:``),d=l.time||``,f=``;l.type===`sent`&&(l.status===`read`?f=tr:l.status===`delivered`?f=nr:l.status===`sent`&&(f=rr));let m=e.avatar?`<img src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`,h=e.avatar?`<img id="wa-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="wa-avatar" class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`,g=e.chatBg?`url(${e.chatBg})`:e.mockupTheme===`light`?`url(/whatsapp-bg-light.png)`:`linear-gradient(rgba(11, 20, 26, 0.94), rgba(11, 20, 26, 0.94)), url(/whatsapp-bg-dark.png)`,_=e.chatBg?`cover`:`360px`,v=e.chatBg?`no-repeat`:`repeat`;return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${o}; background:${r}; color:${c};">
      <div class="w-[320px] flex flex-col shrink-0 border-r" style="border-color:${o}; background:${r};">
        <div class="h-[59px] shrink-0 flex items-center justify-between px-4" style="background:${i};">
          <div class="w-10 h-10 rounded-full overflow-hidden">
            ${m}
          </div>
          <div class="flex items-center gap-4.5" style="color:${s};">
            ${ar}
            ${or}
            ${sr}
          </div>
        </div>
        <div class="p-2 shrink-0 border-b flex items-center" style="border-color:${o}; background:${r};">
          <div class="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs" style="background:${n?`#202c33`:`#f0f2f5`}; color:${s};">
            <span>${ur}</span>
            <span class="flex-1 text-left opacity-70">Search or start new chat</span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto flex flex-col">
          <div class="flex gap-3 px-3 py-3 cursor-pointer select-none" style="background:${a};">
            <div class="w-12 h-12 rounded-full overflow-hidden shrink-0">
              ${h}
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span id="wa-contact-name" class="font-medium text-[15.5px] truncate" style="color:${c};">${p(e.username)}</span>
                <span id="wa-chat-time" class="text-[11.5px] shrink-0" style="color:${s};">${p(d)}</span>
              </div>
              <div class="flex items-center gap-1 mt-0.5">
                ${f?`<span class="inline-flex">${f}</span>`:``}
                <span id="wa-chat-last-message" class="text-[13px] truncate flex-1" style="color:${s};">${p(u)}</span>
              </div>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-3 border-t cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity" style="border-color:${o};">
            <div class="w-12 h-12 rounded-full bg-zinc-600 flex items-center justify-center shrink-0 text-white font-semibold">W</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-medium text-[15.5px]" style="color:${c};">Work Group</span>
                <span class="text-[11.5px]" style="color:${s};">16:45</span>
              </div>
              <span class="text-[13px] truncate" style="color:${s};">John: Let's schedule a meeting</span>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-3 border-t cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity" style="border-color:${o};">
            <div class="w-12 h-12 rounded-full bg-zinc-600 flex items-center justify-center shrink-0 text-white font-semibold">M</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-medium text-[15.5px]" style="color:${c};">Mom</span>
                <span class="text-[11.5px]" style="color:${s};">Yesterday</span>
              </div>
              <span class="text-[13px] truncate" style="color:${s};">Love you! ❤️</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col min-w-0">
        <div class="h-[59px] shrink-0 flex items-center justify-between px-4 border-l" style="background:${i}; border-color:${o};">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-full overflow-hidden shrink-0">
              ${h}
            </div>
            <div class="min-w-0">
              <div id="wa-contact-name-header" class="font-medium text-[15.5px] truncate" style="color:${c};">${p(e.username)}</div>
              <div id="wa-status-text" class="text-[12px] truncate" style="color:${s};">${p(e.statusText||`online`)}</div>
            </div>
          </div>
          <div class="flex items-center gap-5" style="color:${s};">
            ${ur}
            ${sr}
          </div>
        </div>
        <div id="wa-chat-container" class="flex-1 p-6 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg});background-image:${g};background-size:${_};background-repeat:${v}">
          <div id="wa-messages" class="flex flex-col gap-0.5 relative max-w-[800px] mx-auto">
            ${e.messages.map((n,r)=>L(n,r,e,t)).join(``)}
          </div>
        </div>
        <div class="h-[62px] shrink-0 flex items-center gap-3 px-4 py-2 border-l" style="background:${i}; border-color:${o}; color:${s};">
          <div class="flex items-center gap-4">
            ${cr}
            ${lr}
          </div>
          <div class="flex-1 rounded-lg px-4 py-2.5 text-[14.5px] flex items-center" style="background:${t.fieldBg}; color:${n?`#e9edef`:`#111b21`};">
            <span class="opacity-50">Type a message</span>
          </div>
          <div>
            ${er}
          </div>
        </div>
      </div>
    </div>
  `}function ni(e,t){var n;let r=e.statusBarWifi===!1?``:`<span class="text-[11px]">${ln}</span>`,i=(n=e.statusBarSignal||4,`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><rect x="1" y="8" width="2" height="3" rx="0.4" fill="currentColor" opacity="${n>=1?`1`:`0.3`}"/><rect x="5" y="5" width="2" height="6" rx="0.4" fill="currentColor" opacity="${n>=2?`1`:`0.3`}"/><rect x="9" y="2.5" width="2" height="8.5" rx="0.4" fill="currentColor" opacity="${n>=3?`1`:`0.3`}"/><rect x="13" y="0.5" width="2" height="10.5" rx="0.4" fill="currentColor" opacity="${n>=4?`1`:`0.3`}"/></svg>`),a=function(e){return`<svg width="24" height="12" viewBox="0 0 26 12" fill="none" class="opacity-90"><rect x="0.5" y="0.5" width="22" height="11" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2" width="${Math.max(1,Math.min(19.5,e/100*19.5))}" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="3.5" width="2" height="5" rx="0.75" fill="currentColor"/></svg>`}(e.statusBarBattery===void 0?100:e.statusBarBattery);return`
    <div id="wa-statusbar" class="flex items-center justify-between px-6 h-[44px] shrink-0 text-white" style="background:${t.barBg}">
      <span id="wa-statusbar-time" class="text-[14px] font-semibold tracking-tight" style="font-family:-apple-system,system-ui,sans-serif">${p(e.statusBarTime||`09:41`)}</span>
      <div class="flex items-center gap-1.5">
        <span class="text-[11px]">${i}</span>
        ${r}
        <span class="text-[11px]">${a}</span>
      </div>
    </div>
  `}function L(e,t,n,r){let i=e.type===`sent`,a=t>0?n.messages[t-1]:null,o=!a||a.type!==e.type,s=i?r.sentBg:r.recvBg,c=i?r.sentText:r.recvText,l=i?`justify-end`:`justify-start`,u=e.status||`read`,d=``,f=`rounded-[7.5px]`,m=`pl-[9px] pr-[9px] py-[6px]`,h=o?`mt-2.5`:`mt-[2px]`,g=[`#007acc`,`#00bfa5`,`#ff9f00`,`#d32f2f`,`#7b1fa2`,`#388e3c`],_=g[(e.senderName||``).split(``).reduce((e,t)=>e+t.charCodeAt(0),0)%g.length],v=n.isGroup&&!i&&o&&e.senderName?`
    <div class="text-[11.5px] font-semibold mb-0.5 leading-tight select-none" style="color:${_}">
      ${p(e.senderName)}
    </div>
  `:``;o&&(i?(f=`rounded-[7.5px] rounded-tr-none`,m=`pl-[9px] pr-[12px] py-[6px]`,d=`<span class="absolute top-0 -right-[8px] w-[8px] h-[13px]" style="color:${s}">
        <svg viewBox="0 0 8 13" width="8" height="13">
          <path fill="currentColor" d="M6.467 3.568L0 12.193V1h5.188c1.77 0 2.338 1.156 1.279 2.568z"/>
        </svg>
      </span>`):(f=`rounded-[7.5px] rounded-tl-none`,m=`pl-[12px] pr-[9px] py-[6px]`,d=`<span class="absolute top-0 -left-[8px] w-[8px] h-[13px]" style="color:${s}">
        <svg viewBox="0 0 8 13" width="8" height="13">
          <path fill="currentColor" d="M1.533 3.568L8 12.193V1H2.812C1.042 1 .474 2.156 1.533 3.568z"/>
        </svg>
      </span>`));let y=e.reactions?.[0]?`
    <div class="absolute -bottom-[8px] right-[12px] flex items-center justify-center bg-white dark:bg-[#202c33] border border-[#e9edef] dark:border-[#3b4a54] rounded-full px-1.5 py-[2px] shadow-[0_1.5px_2px_rgba(0,0,0,0.15)] select-none z-10 scale-[0.88] origin-bottom-right">
      <span class="text-[11px] leading-none">${e.reactions[0]}</span>
    </div>
  `:``;e.reactions?.[0]&&(m+=` pb-[11px]`);let b=e.image?`<img src="${e.image}" class="w-full max-w-[280px] rounded-lg mb-1 object-cover shadow-[inset_0_0_1px_rgba(0,0,0,0.15)]" style="max-height: 200px" />`:``,x=``;i&&(u===`read`?x=tr:u===`delivered`?x=nr:u===`sent`&&(x=rr));let S=u===`unread`,C=S?`font-semibold`:``,w=S?`<span class="inline-flex ml-1 -mb-0.5">${ir}</span>`:``;return`
    <div class="flex ${l} ${h} relative">
      <div class="relative max-w-[85%]">
        <div class="${f} ${m} shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]" style="background:${s}">
          ${v}
          ${b}
          ${e.text?`<p class="text-[14.2px]/[1.4] whitespace-pre-wrap break-words ${C}" style="color:${c}">${p(e.text)}</p>`:``}
          <div class="flex items-center justify-end gap-1 mt-0.5 select-none">
            <span class="text-[10px] leading-none" style="color:${r.timeText}">${p(e.time)}</span>
            ${x?`<span class="inline-flex -mb-0.5">${x}</span>`:``}
            ${w}
          </div>
        </div>
        ${d}
        ${y}
      </div>
    </div>
  `}function ri(e){let t=I(e);R(`wa-contact-name`,t=>{t.textContent=e.username}),R(`wa-contact-name-header`,t=>{t.textContent=e.username}),R(`wa-status-text`,t=>{t.textContent=e.statusText||`online`});let n=e.messages[e.messages.length-1]||{text:``,time:``},r=n.text||(n.image?`📷 Photo`:``);R(`wa-chat-time`,e=>{e.textContent=n.time||``});let i=``;n.type===`sent`&&(n.status===`read`?i=tr:n.status===`delivered`?i=nr:n.status===`sent`&&(i=rr)),R(`wa-chat-last-message`,e=>{e.innerHTML=`${i?`<span class="inline-flex mr-1">${i}</span>`:``}${p(r)}`}),document.querySelectorAll(`#wa-avatar`).forEach(t=>{if(e.avatar){let n=document.createElement(`img`);n.id=`wa-avatar`,n.src=e.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let e=document.createElement(`div`);e.id=`wa-avatar`,e.className=`w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center`,e.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,t.replaceWith(e)}});let a=document.getElementById(`wa-messages`);a&&(a.innerHTML=e.messages.map((n,r)=>L(n,r,e,t)).join(``));let o=document.getElementById(`wa-chat-container`);if(o){let n=e.chatBg?`url(${e.chatBg})`:e.mockupTheme===`light`?`url(/whatsapp-bg-light.png)`:`linear-gradient(rgba(11, 20, 26, 0.94), rgba(11, 20, 26, 0.94)), url(/whatsapp-bg-dark.png)`,r=e.chatBg?`cover`:`360px`,i=e.chatBg?`no-repeat`:`repeat`;o.style.background=`var(--chat-bg, ${t.chatBg})`,o.style.backgroundImage=n,o.style.backgroundSize=r,o.style.backgroundRepeat=i}}function R(e,t){let n=document.getElementById(e);n&&t(n)}var ii=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e9edef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,ai=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e9edef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,oi=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,si=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,ci=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,li=`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><path d="M9 11.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-3.3-3.3a4.5 4.5 0 0 1 6.6 0l-1.1 1.1a3 3 0 0 0-4.4 0L5.7 8.2zM2.9 5.1a8 8 0 0 1 12.2 0l-1.1 1.1a6.5 6.5 0 0 0-10 0L2.9 5.1z" fill="currentColor"/></svg>`,ui=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#ffffffd0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#ffffffd0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/></svg>`,di=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#ffffffd0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ea={barBg:`#4e8ad4`,chatBg:`#eef2f6`,sentBg:`#8774e1`,recvBg:`#ffffff`,sentText:`#ffffff`,recvText:`#000000`,timeText:`#00000080`,sentTimeText:`#ffffffb3`,inputBg:`#ffffff`,fieldBg:`#eef2f6`,dotPattern:`url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='2' fill='black' opacity='0.04'/%3E%3Ccircle cx='100' cy='60' r='1.5' fill='black' opacity='0.03'/%3E%3Ccircle cx='170' cy='30' r='1' fill='black' opacity='0.04'/%3E%3Ccircle cx='50' cy='120' r='1.5' fill='black' opacity='0.03'/%3E%3Ccircle cx='150' cy='150' r='2' fill='black' opacity='0.04'/%3E%3Ccircle cx='80' cy='180' r='1' fill='black' opacity='0.03'/%3E%3Ccircle cx='20' cy='170' r='1.5' fill='black' opacity='0.03'/%3E%3C/svg%3E")`},ta={barBg:`#2f6ea5`,chatBg:`#0f0f0f`,sentBg:`#8774e1`,recvBg:`#181818`,sentText:`#ffffff`,recvText:`#ffffff`,timeText:`#ffffff8c`,sentTimeText:`#ffffffb3`,inputBg:`#1c1c1e`,fieldBg:`#2a2a2e`,dotPattern:`url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='2' fill='white' opacity='0.04'/%3E%3Ccircle cx='100' cy='60' r='1.5' fill='white' opacity='0.03'/%3E%3Ccircle cx='170' cy='30' r='1' fill='white' opacity='0.04'/%3E%3Ccircle cx='50' cy='120' r='1.5' fill='white' opacity='0.03'/%3E%3Ccircle cx='150' cy='150' r='2' fill='white' opacity='0.04'/%3E%3Ccircle cx='80' cy='180' r='1' fill='white' opacity='0.03'/%3E%3Ccircle cx='20' cy='170' r='1.5' fill='white' opacity='0.03'/%3E%3C/svg%3E")`};function z(e){return e.mockupTheme===`light`?ea:ta}function na(e,t){let n=e.mockupTheme===`dark`,r=n?`#181818`:`#ffffff`,i=n?`#212121`:`#ffffff`,a=n?`#2c2c2c`:`#f1f5f9`,o=n?`rgba(255,255,255,0.08)`:`rgba(0,0,0,0.08)`,s=n?`#aaaaaa`:`#707579`,c=n?`#ffffff`:`#000000`,l=e.messages[e.messages.length-1]||{text:``,time:``},u=l.text||(l.image?`📷 Photo`:``),d=l.time||``,f=``;l.type===`sent`&&(l.status===`read`||l.status===`delivered`?f=ui:l.status===`sent`&&(f=di));let m=e.avatar?`<img id="tg-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="tg-avatar" class="w-full h-full rounded-full bg-[#527da3] flex items-center justify-center text-white text-[13px] font-bold">${p(e.username.slice(0,2))}</div>`;return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${o}; background:${r}; color:${c};">
      <div class="w-[320px] flex flex-col shrink-0 border-r" style="border-color:${o}; background:${r};">
        <div class="p-3 shrink-0 flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-zinc-600 flex items-center justify-center cursor-pointer select-none">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </div>
          <div class="flex-1 flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs" style="background:${n?`#212121`:`#f1f5f9`}; color:${s};">
            <span>${ai}</span>
            <span class="opacity-70">Search</span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto flex flex-col">
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none" style="background:${a};">
            <div class="w-11 h-11 rounded-full overflow-hidden shrink-0">
              ${m}
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span id="tg-contact-name" class="font-medium text-[15px] truncate" style="color:${c};">${p(e.username)}</span>
                <span id="tg-chat-time" class="text-[12px] shrink-0" style="color:${s};">${p(d)}</span>
              </div>
              <div class="flex items-center gap-1 mt-0.5">
                ${f?`<span class="inline-flex">${f}</span>`:``}
                <span id="tg-chat-last-message" class="text-[13px] truncate flex-1" style="color:${s};">${p(u)}</span>
              </div>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-full bg-[#4e8ad4] flex items-center justify-center shrink-0 text-white font-semibold text-[13px]">W</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-medium text-[15px]" style="color:${c};">Work channel</span>
                <span class="text-[12px]" style="color:${s};">16:45</span>
              </div>
              <span class="text-[13px] truncate" style="color:${s};">Announcement post...</span>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 text-white font-semibold text-[13px]">M</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-medium text-[15px]" style="color:${c};">Mom</span>
                <span class="text-[12px]" style="color:${s};">Yesterday</span>
              </div>
              <span class="text-[13px] truncate" style="color:${s};">Take care!</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col min-w-0">
        <div class="h-[56px] shrink-0 flex items-center justify-between px-5 border-l" style="background:${i}; border-color:${o};">
          <div class="min-w-0">
            <div id="tg-contact-name-header" class="font-medium text-[15.5px] truncate" style="color:${c};">${p(e.username)}</div>
            <div id="tg-status-text" class="text-[12px] truncate" style="color:${s};">${p(e.statusText||`online`)}</div>
          </div>
          <div class="flex items-center gap-5" style="color:${s};">
            ${ai}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </div>
        </div>
        <div id="tg-chat-container" class="flex-1 p-6 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:`;background-image:${t.dotPattern}`}">
          <div id="tg-messages" class="flex flex-col gap-0.5 max-w-[720px] mx-auto">
            ${e.messages.map((n,r)=>ia(n,r,e,t)).join(``)}
          </div>
        </div>
        <div class="p-3 shrink-0 flex items-center gap-3 border-l" style="background:${i}; border-color:${o}; text-align: left;">
          <span style="color:${s};">${oi}</span>
          <div class="flex-1 rounded-xl px-4 py-2.5 text-[14.5px] flex items-center" style="background:${n?`#1c1c1e`:`#f1f5f9`}; color:${n?`#ffffff`:`#000000`};">
            <span class="opacity-50">Write a message...</span>
          </div>
          <span style="color:${s};">${si}</span>
          <span style="color:${s};">${ci}</span>
        </div>
      </div>
    </div>
  `}function ra(e,t){var n;let r=e.statusBarWifi===!1?``:`<span class="text-[11px]">${li}</span>`,i=(n=e.statusBarSignal||4,`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><rect x="1" y="8" width="2" height="3" rx="0.4" fill="currentColor" opacity="${n>=1?`1`:`0.3`}"/><rect x="5" y="5" width="2" height="6" rx="0.4" fill="currentColor" opacity="${n>=2?`1`:`0.3`}"/><rect x="9" y="2.5" width="2" height="8.5" rx="0.4" fill="currentColor" opacity="${n>=3?`1`:`0.3`}"/><rect x="13" y="0.5" width="2" height="10.5" rx="0.4" fill="currentColor" opacity="${n>=4?`1`:`0.3`}"/></svg>`),a=function(e){return`<svg width="24" height="12" viewBox="0 0 26 12" fill="none" class="opacity-90"><rect x="0.5" y="0.5" width="22" height="11" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2" width="${Math.max(1,Math.min(19.5,e/100*19.5))}" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="3.5" width="2" height="5" rx="0.75" fill="currentColor"/></svg>`}(e.statusBarBattery===void 0?100:e.statusBarBattery);return`
    <div id="tg-statusbar" class="flex items-center justify-between px-6 h-[44px] shrink-0" style="background:${t.barBg};color:#e9edef">
      <span id="tg-statusbar-time" class="text-[14px] font-semibold tracking-tight" style="font-family:-apple-system,system-ui,sans-serif">${p(e.statusBarTime||`09:41`)}</span>
      <div class="flex items-center gap-1.5">
        <span class="text-[11px]">${i}</span>
        ${r}
        <span class="text-[11px]">${a}</span>
      </div>
    </div>
  `}function ia(e,t,n,r){let i=e.type===`sent`,a=t<n.messages.length-1?n.messages[t+1]:null,o=t>0?n.messages[t-1]:null,s=!o||o.type!==e.type,c=!a||a.type!==e.type,l=i?r.sentBg:r.recvBg,u=i?r.sentText:r.recvText,d=i?r.sentTimeText:r.timeText,f=i?`justify-end`:`justify-start`,m=e.status||`read`,h=``,g=`rounded-[12px]`,_=`px-3.5 py-1.5`,v=s?`mt-2.5`:`mt-[2px]`,y=[`#2cb3c9`,`#57d363`,`#ffa500`,`#f44336`,`#9c27b0`,`#4caf50`],b=y[(e.senderName||``).split(``).reduce((e,t)=>e+t.charCodeAt(0),0)%y.length],x=n.isGroup&&!i&&s&&e.senderName?`
    <div class="text-[12px] font-semibold mb-0.5 leading-tight select-none" style="color:${b}">
      ${p(e.senderName)}
    </div>
  `:``;c&&(i?(g=`rounded-[12px] rounded-br-none`,h=`<div class="absolute -right-[7px] bottom-[5px] w-0 h-0 border-l-[8px] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" style="border-left-color:${l}"></div>`):(g=`rounded-[12px] rounded-bl-none`,h=`<div class="absolute -left-[7px] bottom-[5px] w-0 h-0 border-r-[8px] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" style="border-right-color:${l}"></div>`));let S=e.reactions?.[0]?`
    <div class="absolute -bottom-[8px] right-[10px] flex items-center justify-center bg-[#efefef] dark:bg-[#181818] border border-black/10 dark:border-white/10 rounded-full px-1.5 py-[2px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] select-none z-10 scale-[0.88] origin-bottom-right">
      <span class="text-[11px] leading-none">${e.reactions[0]}</span>
    </div>
  `:``;e.reactions?.[0]&&(_+=` pb-[10px]`);let C=e.image?`<img src="${e.image}" class="w-full max-w-[280px] rounded-lg mb-1 object-cover shadow-[inset_0_0_1px_rgba(0,0,0,0.15)]" style="max-height: 200px" />`:``,w=``;return i&&(m===`read`||m===`delivered`?w=ui:m===`sent`&&(w=di)),`
    <div class="flex ${f} ${v} relative">
      <div class="relative max-w-[80%]">
        <div class="${g} ${_} shadow-[0_1px_1px_rgba(0,0,0,0.1)]" style="background:${l}">
          ${x}
          ${C}
          ${e.text?`<p class="text-[14.5px]/[1.4] whitespace-pre-wrap break-words" style="color:${u}">${p(e.text)}</p>`:``}
          <div class="flex items-center justify-end gap-1 mt-0.5 select-none">
            <span class="text-[10px] leading-none" style="color:${d}">${p(e.time)}</span>
            ${w?`<span class="inline-flex -mb-0.5">${w}</span>`:``}
          </div>
        </div>
        ${h}
        ${S}
      </div>
    </div>
  `}function aa(e){let t=z(e);B(`tg-contact-name`,t=>{t.textContent=e.username}),B(`tg-contact-name-header`,t=>{t.textContent=e.username}),B(`tg-status-text`,t=>{t.textContent=e.statusText||`online`});let n=e.messages[e.messages.length-1]||{text:``,time:``},r=n.text||(n.image?`📷 Photo`:``);B(`tg-chat-time`,e=>{e.textContent=n.time||``});let i=``;n.type===`sent`&&(n.status===`read`||n.status===`delivered`?i=ui:n.status===`sent`&&(i=di)),B(`tg-chat-last-message`,e=>{e.innerHTML=`${i?`<span class="inline-flex mr-1">${i}</span>`:``}${p(r)}`}),document.querySelectorAll(`#tg-avatar`).forEach(t=>{if(e.avatar){let n=document.createElement(`img`);n.id=`tg-avatar`,n.src=e.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let n=document.createElement(`div`);n.id=`tg-avatar`,n.className=`w-full h-full rounded-full bg-[#527da3] flex items-center justify-center text-white text-[13px] font-bold`,n.textContent=e.username.slice(0,2),t.replaceWith(n)}});let a=document.getElementById(`tg-messages`);a&&(a.innerHTML=e.messages.map((n,r)=>ia(n,r,e,t)).join(``));let o=document.getElementById(`tg-chat-container`);o&&(o.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(o.style.backgroundImage=`url(${e.chatBg})`,o.style.backgroundSize=`cover`):(o.style.backgroundImage=t.dotPattern,o.style.backgroundSize=``))}function B(e,t){let n=document.getElementById(e);n&&t(n)}var oa=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e9edef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,sa=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,ca=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#aebac1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,la=`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><path d="M9 11.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-3.3-3.3a4.5 4.5 0 0 1 6.6 0l-1.1 1.1a3 3 0 0 0-4.4 0L5.7 8.2zM2.9 5.1a8 8 0 0 1 12.2 0l-1.1 1.1a6.5 6.5 0 0 0-10 0L2.9 5.1z" fill="currentColor"/></svg>`,ua=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,da=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,eo=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,to=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#ffffffd0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#ffffffd0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/></svg>`,no=`<svg width="14" height="14" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#ffffffb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ro={barBg:`#3b82f6`,chatBg:`#f0f2f5`,sentBg:`#3b82f6`,recvBg:`#ffffff`,sentText:`#ffffff`,recvText:`#111b21`,timeText:`#00000080`,sentTimeText:`#ffffffb3`,inputBg:`#f0f2f5`,fieldBg:`#ffffff`,fieldText:`#111b21`,placeholder:`#8696a0`},io={barBg:`#1e1f22`,chatBg:`#101214`,sentBg:`#3b82f6`,recvBg:`#2b2d30`,sentText:`#ffffff`,recvText:`#e9edef`,timeText:`#ffffff8c`,sentTimeText:`#ffffffb3`,inputBg:`#1e1f22`,fieldBg:`#2b2d30`,fieldText:`#e9edef`,placeholder:`#8696a0`};function V(e){return e.mockupTheme===`light`?ro:io}function ao(e,t){let n=e.mockupTheme===`dark`,r=n?`#1e1e21`:`#ffffff`,i=n?`#2e2f33`:`#f8f9fa`,a=n?`#3d3e42`:`#f0f2f5`,o=n?`rgba(255,255,255,0.08)`:`rgba(0,0,0,0.08)`,s=n?`#9e9ea2`:`#5c636a`,c=n?`#f8f9fa`:`#1a1a1a`,l=e.messages[e.messages.length-1]||{text:``,time:``},u=l.text||(l.image?`📷 Photo`:``),d=l.time||``,f=e.avatar?`<img id="sg-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="sg-avatar" class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center text-white text-[13px] font-bold">${p(e.username.slice(0,2))}</div>`;return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${o}; background:${r}; color:${c};">
      <!-- Sidebar -->
      <div class="w-[300px] flex flex-col shrink-0 border-r" style="border-color:${o}; background:${r};">
        <div class="p-3 shrink-0 flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-zinc-600 flex items-center justify-center cursor-pointer select-none">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </div>
          <div class="flex-1 flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs" style="background:${n?`#2e2f33`:`#f0f2f5`}; color:${s};">
            <span class="opacity-70">Search</span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto flex flex-col">
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none" style="background:${a};">
            <div class="w-11 h-11 rounded-full overflow-hidden shrink-0">
              ${f}
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span id="sg-contact-name" class="font-medium text-[15px] truncate" style="color:${c};">${p(e.username)}</span>
                <span id="sg-chat-time" class="text-[12px] shrink-0" style="color:${s};">${p(d)}</span>
              </div>
              <div class="flex items-center gap-1 mt-0.5">
                <span id="sg-chat-last-message" class="text-[13px] truncate flex-1" style="color:${s};">${p(u)}</span>
              </div>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center shrink-0 text-white font-semibold text-[13px]">J</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-medium text-[15px]" style="color:${c};">Julia</span>
                <span class="text-[12px]" style="color:${s};">12:30</span>
              </div>
              <span class="text-[13px] truncate" style="color:${s};">See you later!</span>
            </div>
          </div>
        </div>
      </div>
      <!-- Chat Pane -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Header -->
        <div class="h-[56px] shrink-0 flex items-center justify-between px-5 border-l" style="background:${i}; border-color:${o};">
          <div class="min-w-0">
            <div id="sg-contact-name-header" class="font-medium text-[15.5px] truncate" style="color:${c};">${p(e.username)}</div>
            <div id="sg-status-text" class="text-[12px] truncate" style="color:${s};">${p(e.statusText||`online`)}</div>
          </div>
          <div class="flex items-center gap-5" style="color:${s};">
            ${sa}
            ${ca}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </div>
        </div>
        <!-- Messages -->
        <div id="sg-chat-container" class="flex-1 p-6 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
          <div id="sg-messages" class="flex flex-col gap-0.5 max-w-[720px] mx-auto">
            ${e.messages.map((n,r)=>H(n,r,e,t)).join(``)}
          </div>
        </div>
        <!-- Input Footer -->
        <div class="p-3 shrink-0 flex items-center gap-3 border-l" style="background:${i}; border-color:${o}; text-align: left;">
          <span style="color:${s};">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </span>
          <div class="flex-1 rounded-xl px-4 py-2.5 text-[14.5px] flex items-center" style="background:${t.fieldBg}; color:${t.fieldText};">
            <span class="opacity-50">New Message</span>
          </div>
          <span style="color:${s};">${ua}</span>
          <span style="color:${s};">${eo}</span>
        </div>
      </div>
    </div>
  `}function oo(e,t){var n;let r=e.statusBarWifi===!1?``:`<span class="text-[11px]">${la}</span>`,i=(n=e.statusBarSignal||4,`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><rect x="1" y="8" width="2" height="3" rx="0.4" fill="currentColor" opacity="${n>=1?`1`:`0.3`}"/><rect x="5" y="5" width="2" height="6" rx="0.4" fill="currentColor" opacity="${n>=2?`1`:`0.3`}"/><rect x="9" y="2.5" width="2" height="8.5" rx="0.4" fill="currentColor" opacity="${n>=3?`1`:`0.3`}"/><rect x="13" y="0.5" width="2" height="10.5" rx="0.4" fill="currentColor" opacity="${n>=4?`1`:`0.3`}"/></svg>`),a=function(e){return`<svg width="24" height="12" viewBox="0 0 26 12" fill="none" class="opacity-90"><rect x="0.5" y="0.5" width="22" height="11" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2" width="${Math.max(1,Math.min(19.5,e/100*19.5))}" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="3.5" width="2" height="5" rx="0.75" fill="currentColor"/></svg>`}(e.statusBarBattery===void 0?100:e.statusBarBattery);return`
    <div id="sg-statusbar" class="flex items-center justify-between px-6 h-[44px] shrink-0 text-white" style="background:${t.barBg}">
      <span id="sg-statusbar-time" class="text-[14px] font-semibold tracking-tight" style="font-family:-apple-system,system-ui,sans-serif">${p(e.statusBarTime||`09:41`)}</span>
      <div class="flex items-center gap-1.5">
        <span class="text-[11px]">${i}</span>
        ${r}
        <span class="text-[11px]">${a}</span>
      </div>
    </div>
  `}function H(e,t,n,r){let i=e.type===`sent`,a=t>0?n.messages[t-1]:null,o=t<n.messages.length-1?n.messages[t+1]:null,s=!a||a.type!==e.type,c=!o||o.type!==e.type,l=i?r.sentBg:r.recvBg,u=i?r.sentText:r.recvText,d=i?r.sentTimeText:r.timeText,f=i?`justify-end`:`justify-start`,m=e.status||`read`,h=`rounded-[16px]`,g=s?`mt-2.5`:`mt-[2px]`;h=i?s&&c?`rounded-[16px] rounded-br-[4px]`:s?`rounded-[16px] rounded-tr-[16px] rounded-br-[4px]`:c?`rounded-[16px] rounded-br-[4px]`:`rounded-[16px] rounded-tr-[16px] rounded-br-[4px]`:s&&c?`rounded-[16px] rounded-bl-[4px]`:s?`rounded-[16px] rounded-tl-[16px] rounded-bl-[4px]`:c?`rounded-[16px] rounded-bl-[4px]`:`rounded-[16px] rounded-tl-[16px] rounded-bl-[4px]`;let _=[`#10b981`,`#f59e0b`,`#ef4444`,`#8b5cf6`,`#ec4899`,`#3b82f6`],v=_[(e.senderName||``).split(``).reduce((e,t)=>e+t.charCodeAt(0),0)%_.length],y=n.isGroup&&!i&&s&&e.senderName?`
    <div class="text-[12px] font-semibold mb-0.5 leading-tight select-none" style="color:${v}">
      ${p(e.senderName)}
    </div>
  `:``,b=e.reactions?.[0]?`
    <div class="absolute -bottom-[8px] right-[10px] flex items-center justify-center bg-white dark:bg-[#2b2d30] border border-[#e9edef] dark:border-[#3b4a54] rounded-full px-1.5 py-[2px] shadow-[0_1.5px_2px_rgba(0,0,0,0.15)] select-none z-10 scale-[0.88] origin-bottom-right">
      <span class="text-[11px] leading-none">${e.reactions[0]}</span>
    </div>
  `:``,x=`px-3.5 py-1.5`;e.reactions?.[0]&&(x=`px-3.5 pt-1.5 pb-[10px]`);let S=e.image?`<img src="${e.image}" class="w-full max-w-[280px] rounded-lg mb-1 object-cover shadow-[inset_0_0_1px_rgba(0,0,0,0.15)]" style="max-height: 200px" />`:``,C=``;return i&&(m===`read`||m===`delivered`?C=to:m===`sent`&&(C=no)),`
    <div class="flex ${f} ${g} relative">
      <div class="relative max-w-[80%]">
        <div class="${h} ${x} shadow-[0_1px_1px_rgba(0,0,0,0.08)]" style="background:${l}">
          ${y}
          ${S}
          ${e.text?`<p class="text-[14.5px]/[1.4] whitespace-pre-wrap break-words" style="color:${u}">${p(e.text)}</p>`:``}
          <div class="flex items-center justify-end gap-1 mt-0.5 select-none">
            <span class="text-[10px] leading-none" style="color:${d}">${p(e.time)}</span>
            ${C?`<span class="inline-flex -mb-0.5">${C}</span>`:``}
          </div>
        </div>
        ${b}
      </div>
    </div>
  `}function so(e){let t=V(e);U(`sg-contact-name`,t=>{t.textContent=e.username}),U(`sg-contact-name-header`,t=>{t.textContent=e.username}),U(`sg-status-text`,t=>{t.textContent=e.statusText||`online`});let n=e.messages[e.messages.length-1]||{text:``,time:``},r=n.text||(n.image?`📷 Photo`:``);U(`sg-chat-time`,e=>{e.textContent=n.time||``}),U(`sg-chat-last-message`,e=>{e.textContent=r}),document.querySelectorAll(`#sg-avatar`).forEach(t=>{if(e.avatar){let n=document.createElement(`img`);n.id=`sg-avatar`,n.src=e.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let n=document.createElement(`div`);n.id=`sg-avatar`,n.className=`w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center text-white text-[13px] font-bold`,n.textContent=e.username.slice(0,2),t.replaceWith(n)}});let i=document.getElementById(`sg-messages`);i&&(i.innerHTML=e.messages.map((n,r)=>H(n,r,e,t)).join(``));let a=document.getElementById(`sg-chat-container`);a&&(a.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(a.style.backgroundImage=`url(${e.chatBg})`,a.style.backgroundSize=`cover`):a.style.backgroundImage=``)}function U(e,t){let n=document.getElementById(e);n&&t(n)}var co=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,lo=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,uo=`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><path d="M9 11.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-3.3-3.3a4.5 4.5 0 0 1 6.6 0l-1.1 1.1a3 3 0 0 0-4.4 0L5.7 8.2zM2.9 5.1a8 8 0 0 1 12.2 0l-1.1 1.1a6.5 6.5 0 0 0-10 0L2.9 5.1z" fill="currentColor"/></svg>`,es={barBg:`#f8f8f8`,chatBg:`#ffffff`,sentBg:`#007aff`,recvBg:`#e5e5ea`,sentText:`#ffffff`,recvText:`#000000`,timeText:`#8e8e93`,inputBg:`#f8f8f8`,fieldBg:`#e5e5ea`,fieldText:`#000000`,statusColor:`#000000`,navColor:`#007aff`},ts={barBg:`#1c1c1e`,chatBg:`#000000`,sentBg:`#0a84ff`,recvBg:`#262629`,sentText:`#ffffff`,recvText:`#ffffff`,timeText:`#8e8e93`,inputBg:`#1c1c1e`,fieldBg:`#2c2c2e`,fieldText:`#ffffff`,statusColor:`#ffffff`,navColor:`#ffffff`};function W(e){let t=e.imessageMode===`sms`,n=e.mockupTheme===`light`?{...es}:{...ts};return t&&(n.sentBg=e.mockupTheme===`light`?`#34c759`:`#30d158`,n.navColor=e.mockupTheme===`light`?`#34c759`:`#ffffff`),n}function ns(e,t){let n=e.mockupTheme===`dark`,r=n?`#1e1e22`:`#f5f5f7`,i=n?`#262629`:`#ffffff`,a=n?`rgba(255,255,255,0.08)`:`rgba(0,0,0,0.08)`,o=`#8e8e93`,s=n?`#ffffff`:`#000000`,c=e.messages[e.messages.length-1]||{text:``,time:``},l=c.text||(c.image?`📷 Photo`:``),u=c.time||``,d=e.avatar?`<img id="im-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="im-avatar" class="w-full h-full rounded-full bg-[#8e8e93] flex items-center justify-center text-white text-[13px] font-bold">${p(e.username.slice(0,2))}</div>`;return`
    <div id="mockup-card" class="mx-auto flex rounded-xl overflow-hidden shadow-2xl border" style="width:1000px; height:700px; font-family:${e.fontFamily}; border-color:${a}; background:${t.chatBg}; color:${s};">
      <!-- Sidebar -->
      <div class="w-[300px] flex flex-col shrink-0 border-r" style="border-color:${a}; background:${r};">
        <div class="p-3 shrink-0 flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold" style="color:${o};">Messages</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </div>
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style="background:${n?`#2c2c2e`:`#e3e3e7`}; color:${o};">
            <span class="opacity-70">Search</span>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto flex flex-col">
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none" style="background:#007aff; color:#ffffff;">
            <div class="w-11 h-11 rounded-full overflow-hidden shrink-0">
              ${d}
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span id="im-contact-name" class="font-semibold text-[15px] truncate">${p(e.username)}</span>
                <span id="im-chat-time" class="text-[12px] shrink-0 opacity-80">${p(u)}</span>
              </div>
              <div class="flex items-center gap-1 mt-0.5">
                <span id="im-chat-last-message" class="text-[13px] truncate flex-1 opacity-90">${p(l)}</span>
              </div>
            </div>
          </div>
          <div class="flex gap-3 px-3 py-2.5 cursor-pointer select-none opacity-40 hover:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-full bg-[#34c759] flex items-center justify-center shrink-0 text-white font-semibold text-[13px]">J</div>
            <div class="flex-1 min-w-0 flex flex-col justify-center">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-[15px]" style="color:${s};">Julia</span>
                <span class="text-[12px]" style="color:${o};">12:30</span>
              </div>
              <span class="text-[13px] truncate" style="color:${o};">Let's meet tomorrow!</span>
            </div>
          </div>
        </div>
      </div>
      <!-- Chat Pane -->
      <div class="flex-1 flex flex-col min-w-0" style="background:${t.chatBg};">
        <!-- Header -->
        <div class="h-[56px] shrink-0 flex items-center justify-between px-5 border-b" style="background:${i}; border-color:${a};">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-full overflow-hidden shrink-0">
              ${d}
            </div>
            <span id="im-contact-name-header" class="font-semibold text-[15px] truncate" style="color:${s};">${p(e.username)}</span>
          </div>
          <span class="text-xs font-semibold px-3 py-1 rounded bg-white/10 hover:bg-white/15 cursor-pointer select-none" style="color:${t.sentBg};">Details</span>
        </div>
        <!-- Messages -->
        <div id="im-chat-container" class="flex-1 p-6 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
          <div id="im-messages" class="flex flex-col gap-0.5 max-w-[720px] mx-auto">
            ${e.messages.map((n,r)=>G(n,r,e,t)).join(``)}
          </div>
        </div>
        <!-- Input Footer -->
        <div class="p-3 shrink-0 flex items-center gap-3 border-t" style="background:${i}; border-color:${a}; text-align: left;">
          <div class="w-7 h-7 rounded-full bg-[#007aff] flex items-center justify-center text-white text-[12px] font-bold cursor-pointer select-none shrink-0">A</div>
          <div class="flex-1 rounded-full px-4 py-2 text-[14.5px] flex items-center" style="background:${t.fieldBg}; color:${t.fieldText};">
            <span class="opacity-50">${e.imessageMode===`sms`?`Text Message`:`iMessage`}</span>
          </div>
          <svg width="24" height="24" viewBox="0 0 24 24" style="fill:${t.sentBg};" class="shrink-0"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </div>
      </div>
    </div>
  `}function rs(e,t){var n;let r=e.statusBarWifi===!1?``:`<span class="text-[11px]">${uo}</span>`,i=(n=e.statusBarSignal||4,`<svg width="16" height="12" viewBox="0 0 18 12" fill="none"><rect x="1" y="8" width="2" height="3" rx="0.4" fill="currentColor" opacity="${n>=1?`1`:`0.3`}"/><rect x="5" y="5" width="2" height="6" rx="0.4" fill="currentColor" opacity="${n>=2?`1`:`0.3`}"/><rect x="9" y="2.5" width="2" height="8.5" rx="0.4" fill="currentColor" opacity="${n>=3?`1`:`0.3`}"/><rect x="13" y="0.5" width="2" height="10.5" rx="0.4" fill="currentColor" opacity="${n>=4?`1`:`0.3`}"/></svg>`),a=function(e){return`<svg width="24" height="12" viewBox="0 0 26 12" fill="none" class="opacity-90"><rect x="0.5" y="0.5" width="22" height="11" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2" width="${Math.max(1,Math.min(19.5,e/100*19.5))}" height="8" rx="1.5" fill="currentColor"/><rect x="24" y="3.5" width="2" height="5" rx="0.75" fill="currentColor"/></svg>`}(e.statusBarBattery===void 0?100:e.statusBarBattery);return`
    <div id="im-statusbar" class="flex items-center justify-between px-7 h-[44px] shrink-0" style="background:${t.barBg};color:${t.statusColor}">
      <div class="w-[72px]"></div>
      <span id="im-statusbar-time" class="text-[14px] font-semibold tracking-tight" style="font-family:-apple-system,system-ui,sans-serif">${p(e.statusBarTime||`09:41`)}</span>
      <div class="flex items-center gap-1.5 w-[72px] justify-end">
        <span class="text-[11px]">${i}</span>
        ${r}
        <span class="text-[11px]">${a}</span>
      </div>
    </div>
  `}function is(e,t){return`
    <div id="im-navbar" class="flex items-center gap-1 px-2 py-1.5 shrink-0 border-b border-black/[5%] relative z-10" style="background:${t.barBg};color:${t.navColor}">
      <span class="shrink-0 px-1">${co}</span>
      <div class="w-[34px] h-[34px] rounded-full overflow-hidden shrink-0 ml-1">
        ${e.avatar?`<img id="im-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="im-avatar" class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center"><svg width="16" height="16" viewBox="0 0 24 24" fill="#8e8e93"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`}
      </div>
      <div class="flex-1 min-w-0">
        <div id="im-contact-name" class="text-[15px] font-semibold leading-tight truncate ml-2" style="color:${t.statusColor}">${p(e.username)}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0 px-1">
        <span style="color:${t.navColor}">${lo}</span>
      </div>
    </div>
  `}function G(e,t,n,r){let i=e.type===`sent`,a=t>0?n.messages[t-1]:null,o=t<n.messages.length-1?n.messages[t+1]:null,s=!a||a.type!==e.type,c=!o||o.type!==e.type,l=i?r.sentBg:r.recvBg,u=i?r.sentText:r.recvText,d=i?`justify-end`:`justify-start`,f=``,m=`rounded-[18px]`,h=s?`mt-2.5`:`mt-[2px]`;c&&(i?(m=`rounded-[18px] rounded-br-[4px]`,f=`<span class="absolute bottom-0 -right-[5px] w-[10px] h-[15px]" style="color:${l}">
        <svg viewBox="0 0 10 15" width="10" height="15" fill="none">
          <path fill="currentColor" d="M0 15h10V0C10 6 7 11 0 15z"/>
        </svg>
      </span>`):(m=`rounded-[18px] rounded-bl-[4px]`,f=`<span class="absolute bottom-0 -left-[5px] w-[10px] h-[15px]" style="color:${l}">
        <svg viewBox="0 0 10 15" width="10" height="15" fill="none">
          <path fill="currentColor" d="M10 15H0V0C0 6 3 11 10 15z"/>
        </svg>
      </span>`));let g=``;c&&i&&e.time?g=`
      <div class="text-[10px] text-right text-zinc-400 mt-1 select-none pr-1.5">
        ${p(e.time)}
      </div>
    `:c&&!i&&e.time&&(g=`
      <div class="text-[10px] text-left text-zinc-400 mt-1 select-none pl-1.5">
        ${p(e.time)}
      </div>
    `);let _=n.isGroup&&!i&&s&&e.senderName?`
    <div class="text-[10px] text-zinc-400 dark:text-zinc-500 mb-0.5 leading-tight select-none pl-2.5">
      ${p(e.senderName)}
    </div>
  `:``,v=e.reactions?.[0]?`
    <div class="absolute -top-[10px] ${i?`-left-[6px]`:`-right-[6px]`} flex items-center justify-center bg-[#e5e5ea] dark:bg-[#2c2c2e] border border-black/10 dark:border-white/10 rounded-full px-1.5 py-[2px] shadow-[0_1.5px_2px_rgba(0,0,0,0.15)] select-none z-10 scale-[0.88] ${i?`origin-top-left`:`origin-top-right`}">
      <span class="text-[11px] leading-none">${e.reactions[0]}</span>
    </div>
  `:``;e.reactions?.[0]&&(h=s?`mt-4`:`mt-3.5`);let y=e.image?`<img src="${e.image}" class="w-full max-w-[280px] rounded-lg mb-1 object-cover shadow-[inset_0_0_1px_rgba(0,0,0,0.15)]" style="max-height: 200px" />`:``;return`
    <div class="flex flex-col ${d} ${h}">
      ${_}
      <div class="relative max-w-[75%]">
        ${v}
        <div class="${m} px-3.5 py-2" style="background:${l}">
          ${y}
          ${e.text?`<p class="text-[15.5px]/[1.35] whitespace-pre-wrap break-words" style="color:${u}">${p(e.text)}</p>`:``}
        </div>
        ${f}
      </div>
      ${g}
    </div>
  `}function as(e,t){let n=e.imessageMode===`sms`?`Text Message`:`iMessage`;return`
    <div id="im-inputbar" class="flex items-center gap-2 px-3 py-2 shrink-0 border-t border-black/[5%]" style="background:${t.inputBg}">
      <div class="flex-1 rounded-2xl px-4 py-2 text-[15px] leading-none" style="background:${t.fieldBg};color:${t.fieldText}">${n}</div>
      <svg width="24" height="24" viewBox="0 0 24 24" style="fill:${t.sentBg}"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
    </div>
  `}function os(e){let t=W(e);K(`im-contact-name`,t=>{t.textContent=e.username}),K(`im-contact-name-header`,t=>{t.textContent=e.username});let n=e.messages[e.messages.length-1]||{text:``,time:``},r=n.text||(n.image?`📷 Photo`:``);K(`im-chat-time`,e=>{e.textContent=n.time||``}),K(`im-chat-last-message`,e=>{e.textContent=r}),document.querySelectorAll(`#im-avatar`).forEach(t=>{if(e.avatar){let n=document.createElement(`img`);n.id=`im-avatar`,n.src=e.avatar,n.className=`w-full h-full rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let n=document.createElement(`div`);n.id=`im-avatar`,n.className=`w-full h-full rounded-full bg-[#8e8e93] flex items-center justify-center text-white text-[13px] font-bold`,n.textContent=e.username.slice(0,2),t.replaceWith(n)}});let i=document.getElementById(`im-messages`);i&&(i.innerHTML=e.messages.map((n,r)=>G(n,r,e,t)).join(``));let a=document.getElementById(`im-chat-container`);a&&(a.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(a.style.backgroundImage=`url(${e.chatBg})`,a.style.backgroundSize=`cover`):a.style.backgroundImage=``)}function K(e,t){let n=document.getElementById(e);n&&t(n)}var q={koala:`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="12" rx="8" ry="7.5"/><circle cx="7" cy="5" r="4"/><circle cx="17" cy="5" r="4"/><circle cx="9" cy="11" r="1.2" fill="#0d0a07"/><circle cx="15" cy="11" r="1.2" fill="#0d0a07"/><ellipse cx="12" cy="16" rx="2.5" ry="1.2"/></svg>`,sun:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,moon:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,search:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,download:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,spinner:`<svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10"/></svg>`,check:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,chevronDown:`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,github:`<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`,sidebarToggle:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>`,undo:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`,redo:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,clipboard:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,link:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,folder:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,zoomIn:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,zoomOut:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,dockRight:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,dockBottom:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,mobile:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,desktop:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`},ss={"from-slate-900 to-indigo-950":[`#050508`,`#121020`],"from-sky-400 to-indigo-600":[`#38bdf8`,`#4f46e5`],"from-rose-400 to-orange-600":[`#fb7185`,`#ea580c`],"from-emerald-400 to-cyan-600":[`#34d399`,`#0891b2`],"from-amber-400 to-red-600":[`#fbbf24`,`#dc2626`],"from-violet-400 to-fuchsia-600":[`#a78bfa`,`#c026d3`],"from-zinc-800 to-zinc-950":[`#27272a`,`#09090b`]},cs=[{label:`Default`,value:``,colors:null},{label:`Warm`,value:`#efeae2`,colors:null},{label:`Cool`,value:`#eef2f6`,colors:null},{label:`Dark`,value:`#0b141a`,colors:null},{label:`Deep`,value:`#101214`,colors:null},{label:`Rose`,value:`linear-gradient(135deg,#fce4ec,#f8bbd0)`,colors:null},{label:`Sky`,value:`linear-gradient(135deg,#e3f2fd,#bbdefb)`,colors:null},{label:`Mint`,value:`linear-gradient(135deg,#e8f5e9,#c8e6c9)`,colors:null},{label:`Lavender`,value:`linear-gradient(135deg,#f3e5f5,#e1bee7)`,colors:null}],ls=[{id:`whatsapp`,theme:`whatsapp`,name:`WhatsApp`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`},{id:`telegram`,theme:`telegram`,name:`Telegram`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0m4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635"/></svg>`},{id:`signal`,theme:`signal`,name:`Signal`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0q-.934 0-1.83.139l.17 1.111a11 11 0 0 1 3.32 0l.172-1.111A12 12 0 0 0 12 0M9.152.34A12 12 0 0 0 5.77 1.742l.584.961a10.8 10.8 0 0 1 3.066-1.27zm5.696 0l-.268 1.094a10.8 10.8 0 0 1 3.066 1.27l.584-.962A12 12 0 0 0 14.848.34M12 2.25a9.75 9.75 0 0 0-8.539 14.459c.074.134.1.292.064.441l-1.013 4.338 4.338-1.013a.62.62 0 0 1 .441.064A9.7 9.7 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25m-7.092.068a12 12 0 0 0-2.59 2.59l.909.664a11 11 0 0 1 2.345-2.345zm14.184 0l-.664.909a11 11 0 0 1 2.345 2.345l.909-.664a12 12 0 0 0-2.59-2.59M1.742 5.77A12 12 0 0 0 .34 9.152l1.094.268a10.8 10.8 0 0 1 1.269-3.066zm20.516 0l-.961.584a10.8 10.8 0 0 1 1.27 3.066l1.093-.268a12 12 0 0 0-1.402-3.383M.138 10.168A12 12 0 0 0 0 12q0 .934.139 1.83l1.111-.17A11 11 0 0 1 1.125 12q0-.848.125-1.66zm23.723.002l-1.111.17q.125.812.125 1.66c0 .848-.042 1.12-.125 1.66l1.111.172a12.1 12.1 0 0 0 0-3.662M1.434 14.58l-1.094.268a12 12 0 0 0 .96 2.591l-.265 1.14 1.096.255.36-1.539-.188-.365a10.8 10.8 0 0 1-.87-2.35m21.133 0a10.8 10.8 0 0 1-1.27 3.067l.962.584a12 12 0 0 0 1.402-3.383zm-1.793 3.848a11 11 0 0 1-2.345 2.345l.664.909a12 12 0 0 0 2.59-2.59zm-19.959 1.1L.357 21.48a1.8 1.8 0 0 0 2.162 2.161l1.954-.455-.256-1.095-1.953.455a.675.675 0 0 1-.81-.81l.454-1.954zm16.832 1.769a10.8 10.8 0 0 1-3.066 1.27l.268 1.093a12 12 0 0 0 3.382-1.402zm-10.94.213l-1.54.36.256 1.095 1.139-.266c.814.415 1.683.74 2.591.961l.268-1.094a10.8 10.8 0 0 1-2.35-.869zm3.634 1.24l-.172 1.111a12.1 12.1 0 0 0 3.662 0l-.17-1.111q-.812.125-1.66.125a11 11 0 0 1-1.66-.125"/></svg>`},{id:`messenger`,theme:`messenger`,name:`Messenger`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13"/></svg>`},{id:`imessage`,theme:`imessage`,name:`iMessage`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.285 0A5.273 5.273 0 0 0 0 5.285v13.43A5.273 5.273 0 0 0 5.285 24h13.43A5.273 5.273 0 0 0 24 18.715V5.285A5.273 5.273 0 0 0 18.715 0ZM12 4.154a8.809 7.337 0 0 1 8.809 7.338A8.809 7.337 0 0 1 12 18.828a8.809 7.337 0 0 1-2.492-.303A8.656 7.337 0 0 1 5.93 19.93a9.929 7.337 0 0 0 1.54-2.155 8.809 7.337 0 0 1-4.279-6.283A8.809 7.337 0 0 1 12 4.154"/></svg>`},{id:`instagram`,theme:`instagram`,name:`Instagram`,tag:`social`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>`},{id:`twitter`,theme:`twitter`,name:`X`,tag:`social`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`},{id:`tiktok`,theme:`tiktok`,name:`TikTok`,tag:`social`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07"/></svg>`},{id:`discord`,theme:`discord`,name:`Discord`,tag:`chat`,svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189"/></svg>`}],us=`modulepreload`,ds=function(e){return`/`+e},ec={},tc={},nc=function(e){return e.pathname.endsWith(`.css`)},rc=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ic=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ds(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=nc(i);return rc(ec,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?tc[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:us,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete tc[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(tc[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ac={"social-post":{render:j,sync:M},messenger:{render:j,sync:M},instagram:{render:j,sync:M},twitter:{render:j,sync:M},tiktok:{render:j,sync:M},discord:{render:function(e){let t=e.mockupTheme===`light`?tn:nn;if(e.viewMode===`desktop`)return rn(e,t);let n=e.avatar?`<img id="discord-avatar" src="${e.avatar}" class="w-10 h-10 rounded-full object-cover" />`:`<div id="discord-avatar" class="w-10 h-10 rounded-full bg-[#5865F2] flex items-center justify-center text-white text-xs font-bold">?</div>`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:#1e1f22;background:#1e1f22">
        <div class="flex items-center gap-0 h-12 shrink-0 px-4" style="background:${t.sidebarBg}">
          <div class="flex items-center gap-2 flex-1 min-w-0">
            ${P}
            <span class="text-white text-[15px] font-semibold leading-tight truncate">general</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${ct}
            <span>${lt}</span>
          </div>
        </div>
        <div class="flex-1 flex flex-col overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:`;background-image:${t.dotPattern}`}">
          <div class="p-4">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full overflow-hidden shrink-0 mt-0.5">
                ${n}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-baseline gap-2">
                  <span id="discord-username"
                    class="font-medium text-[16px] leading-tight truncate max-w-[280px]"
                    style="color: ${e.roleColor}">${p(e.username)}</span>
                  <span id="discord-timestamp" class="text-[#949ba4] text-xs leading-tight shrink-0">${p(e.timestamp)}</span>
                </div>
                <div id="discord-message"
                  class="text-[#dbdee1] text-[16px]/[1.4] mt-0.5 whitespace-pre-wrap break-words">${p(e.message)}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="shrink-0 px-4 py-3" style="background:var(--chat-bg, ${t.chatBg})">
          <div class="flex items-center gap-2 rounded-lg px-4 py-2.5" style="background:${t.inputBg}">
            <span>${dt}</span>
            <span class="flex-1 text-[15px]" style="color:${t.placeholder}">Message #general</span>
            <span>${en}</span>
          </div>
        </div>
      </div>
    </div>
  `},sync:function(e){if(e.viewMode===`desktop`){an(e);return}F(`discord-username`,t=>{t.textContent=e.username,t.style.color=e.roleColor}),F(`discord-timestamp`,t=>{t.textContent=e.timestamp}),F(`discord-message`,t=>{t.textContent=e.message});let t=document.getElementById(`discord-avatar`);if(t){if(e.avatar){let n=document.createElement(`img`);n.id=`discord-avatar`,n.src=e.avatar,n.className=`w-10 h-10 rounded-full object-cover`,n.alt=``,t.replaceWith(n)}else{let e=document.createElement(`div`);e.id=`discord-avatar`,e.className=`w-10 h-10 rounded-full bg-[#5865F2] flex items-center justify-center text-white text-xs font-bold`,e.textContent=`?`,t.replaceWith(e)}}}},whatsapp:{render:function(e){let t=I(e);if(e.viewMode===`desktop`)return ti(e,t);let n=e.mockupTheme===`light`?`#ffffff`:`#121212`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:${n};background:${n}">
        ${ni(e,t)}
        ${function(e,t){return`
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.barBg}">
      <span class="shrink-0">${on}</span>
      <div class="w-9 h-9 rounded-full overflow-hidden shrink-0">
        ${e.avatar?`<img id="wa-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="wa-avatar" class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`}
      </div>
      <div class="flex-1 min-w-0">
        <div id="wa-contact-name" class="text-white text-[15px] font-medium leading-tight truncate">${p(e.username)}</div>
        <div id="wa-status-text" class="text-[#aebac1] text-[11px] leading-tight">${p(e.statusText||`online`)}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        ${sn}
        ${cn}
      </div>
    </div>
  `}(e,t)}
        ${function(e,t){let n=e.chatBg?`url(${e.chatBg})`:e.mockupTheme===`light`?`url(/whatsapp-bg-light.png)`:`linear-gradient(rgba(11, 20, 26, 0.94), rgba(11, 20, 26, 0.94)), url(/whatsapp-bg-dark.png)`,r=e.chatBg?`cover`:`360px`,i=e.chatBg?`no-repeat`:`repeat`;return`
    <div id="wa-chat-container" class="flex-1 p-4 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg});background-image:${n};background-size:${r};background-repeat:${i}">
      <div id="wa-messages" class="flex flex-col gap-0.5 relative">
        ${e.messages.map((n,r)=>L(n,r,e,t)).join(``)}
      </div>
    </div>
  `}(e,t)}
        
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.inputBg}">
      <span>${un}</span>
      <div class="flex-1 rounded-xl px-4 py-1.5 text-[15px]" style="background:${t.fieldBg};color:${t.placeholder}">Message</div>
      <span>${dn}</span>
      <span>${er}</span>
    </div>
  
      </div>
    </div>
  `},sync:function(e){if(e.viewMode===`desktop`){ri(e);return}let t=I(e),n=document.getElementById(`wa-statusbar`);n&&(n.outerHTML=ni(e,t)),R(`wa-contact-name`,t=>{t.textContent=e.username}),R(`wa-status-text`,t=>{t.textContent=e.statusText||`online`}),R(`wa-statusbar-time`,t=>{t.textContent=e.statusBarTime||`09:41`});let r=document.getElementById(`wa-avatar`);if(r){if(e.avatar){let t=document.createElement(`img`);t.id=`wa-avatar`,t.src=e.avatar,t.className=`w-full h-full rounded-full object-cover`,t.alt=``,r.replaceWith(t)}else{let e=document.createElement(`div`);e.id=`wa-avatar`,e.className=`w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center`,e.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,r.replaceWith(e)}}let i=document.getElementById(`wa-messages`);if(i){let t=I(e);i.innerHTML=e.messages.map((n,r)=>L(n,r,e,t)).join(``)}let a=document.getElementById(`wa-chat-container`);if(a){let t=I(e),n=e.chatBg?`url(${e.chatBg})`:e.mockupTheme===`light`?`url(/whatsapp-bg-light.png)`:`linear-gradient(rgba(11, 20, 26, 0.94), rgba(11, 20, 26, 0.94)), url(/whatsapp-bg-dark.png)`,r=e.chatBg?`cover`:`360px`,i=e.chatBg?`no-repeat`:`repeat`;a.style.background=`var(--chat-bg, ${t.chatBg})`,a.style.backgroundImage=n,a.style.backgroundSize=r,a.style.backgroundRepeat=i}}},telegram:{render:function(e){let t=z(e);if(e.viewMode===`desktop`)return na(e,t);let n=e.mockupTheme===`light`?`#ffffff`:`#121212`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:${n};background:${n}">
        ${ra(e,t)}
        ${function(e,t){return`
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.barBg}">
      <span class="shrink-0">${ii}</span>
      <div class="w-9 h-9 rounded-full overflow-hidden shrink-0">
        ${e.avatar?`<img id="tg-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="tg-avatar" class="w-full h-full rounded-full bg-[#527da3] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="#e9edef"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`}
      </div>
      <div class="flex-1 min-w-0">
        <div id="tg-contact-name" class="text-white text-[15px] font-medium leading-tight truncate">${p(e.username)}</div>
        <div id="tg-status-text" class="text-[#ffffffcc] text-[11px] leading-tight">${p(e.statusText||`online`)}</div>
      </div>
      <div class="shrink-0">${ai}</div>
    </div>
  `}(e,t)}
        ${function(e,t){return`
    <div id="tg-chat-container" class="flex-1 p-4 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:`;background-image:${t.dotPattern}`}">
      <div id="tg-messages" class="flex flex-col gap-0.5">
        ${e.messages.map((n,r)=>ia(n,r,e,t)).join(``)}
      </div>
    </div>
  `}(e,t)}
        
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.inputBg}">
      <span>${oi}</span>
      <span>${si}</span>
      <div class="flex-1 rounded-xl px-4 py-1.5 text-[15px]" style="background:${t.fieldBg};color:${t.timeText}">Message</div>
      <span>${ci}</span>
    </div>
  
      </div>
    </div>
  `},sync:function(e){if(e.viewMode===`desktop`){aa(e);return}let t=z(e),n=document.getElementById(`tg-statusbar`);n&&(n.outerHTML=ra(e,t)),B(`tg-contact-name`,t=>{t.textContent=e.username}),B(`tg-status-text`,t=>{t.textContent=e.statusText||`online`}),B(`tg-statusbar-time`,t=>{t.textContent=e.statusBarTime||`09:41`});let r=document.getElementById(`tg-avatar`);if(r){if(e.avatar){let t=document.createElement(`img`);t.id=`tg-avatar`,t.src=e.avatar,t.className=`w-full h-full rounded-full object-cover`,t.alt=``,r.replaceWith(t)}else{let e=document.createElement(`div`);e.id=`tg-avatar`,e.className=`w-full h-full rounded-full bg-[#527da3] flex items-center justify-center`,e.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="#e9edef"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,r.replaceWith(e)}}let i=document.getElementById(`tg-messages`);if(i){let t=z(e);i.innerHTML=e.messages.map((n,r)=>ia(n,r,e,t)).join(``)}let a=document.getElementById(`tg-chat-container`);if(a){let t=z(e);a.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(a.style.backgroundImage=`url(${e.chatBg})`,a.style.backgroundSize=`cover`):(a.style.backgroundImage=t.dotPattern,a.style.backgroundSize=``)}}},signal:{render:function(e){let t=V(e);if(e.viewMode===`desktop`)return ao(e,t);let n=e.mockupTheme===`light`?`#ffffff`:`#121212`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:${n};background:${n}">
        ${oo(e,t)}
        ${function(e,t){return`
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.barBg}">
      <span class="shrink-0">${oa}</span>
      <div class="w-9 h-9 rounded-full overflow-hidden shrink-0">
        ${e.avatar?`<img id="sg-avatar" src="${e.avatar}" class="w-full h-full rounded-full object-cover" />`:`<div id="sg-avatar" class="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>`}
      </div>
      <div class="flex-1 min-w-0">
        <div id="sg-contact-name" class="text-white text-[15px] font-medium leading-tight truncate">${p(e.username)}</div>
        <div id="sg-status-text" class="text-[#ffffffcc] text-[11px] leading-tight">${p(e.statusText||`online`)}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        ${sa}
        ${ca}
      </div>
    </div>
  `}(e,t)}
        ${function(e,t){return`
    <div id="sg-chat-container" class="flex-1 p-4 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
      <div id="sg-messages" class="flex flex-col gap-0.5">
        ${e.messages.map((n,r)=>H(n,r,e,t)).join(``)}
      </div>
    </div>
  `}(e,t)}
        
    <div class="flex items-center gap-2 px-3 py-2 shrink-0" style="background:${t.inputBg}">
      <span>${ua}</span>
              <div class="flex-1 rounded-xl px-4 py-1.5 text-[15px]" style="background:${t.fieldBg};color:${t.placeholder}">Message</div>
              <span>${da}</span>
              <span>${eo}</span>
            </div>
          
      </div>
    </div>
  `},sync:function(e){if(e.viewMode===`desktop`){so(e);return}let t=V(e),n=document.getElementById(`sg-statusbar`);n&&(n.outerHTML=oo(e,t)),U(`sg-contact-name`,t=>{t.textContent=e.username}),U(`sg-status-text`,t=>{t.textContent=e.statusText||`online`});let r=document.getElementById(`sg-avatar`);if(r){if(e.avatar){let t=document.createElement(`img`);t.id=`sg-avatar`,t.src=e.avatar,t.className=`w-full h-full rounded-full object-cover`,t.alt=``,r.replaceWith(t)}else{let e=document.createElement(`div`);e.id=`sg-avatar`,e.className=`w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center`,e.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="#8696a0"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,r.replaceWith(e)}}let i=document.getElementById(`sg-messages`);if(i){let t=V(e);i.innerHTML=e.messages.map((n,r)=>H(n,r,e,t)).join(``)}let a=document.getElementById(`sg-chat-container`);a&&(a.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(a.style.backgroundImage=`url(${e.chatBg})`,a.style.backgroundSize=`cover`):a.style.backgroundImage=``)}},imessage:{render:function(e){let t=W(e);if(e.viewMode===`desktop`)return ns(e,t);let n=e.mockupTheme===`light`?`#e5e5ea`:`#1c1c1e`;return`
    <div id="mockup-card" class="mx-auto" style="width:390px; height:844px;font-family:${e.fontFamily};">
      <div class="w-full h-full overflow-hidden rounded-[2.5rem] border-8 flex flex-col" style="border-color:${n};background:${n}">
        ${rs(e,t)}
        ${is(e,t)}
        ${function(e,t){return`
    <div id="im-chat-container" class="flex-1 p-3 overflow-y-auto" style="background:var(--chat-bg, ${t.chatBg})${e.chatBg?`;background-image:url(${e.chatBg});background-size:cover`:``}">
      <div id="im-messages" class="flex flex-col gap-0.5">
        ${e.messages.map((n,r)=>G(n,r,e,t)).join(``)}
      </div>
    </div>
  `}(e,t)}
        ${as(e,t)}
      </div>
    </div>
  `},sync:function(e){if(e.viewMode===`desktop`){os(e);return}let t=W(e),n=document.getElementById(`im-statusbar`);n&&(n.outerHTML=rs(e,t));let r=document.getElementById(`im-navbar`);r&&(r.outerHTML=is(e,t));let i=document.getElementById(`im-inputbar`);i&&(i.outerHTML=as(e,t)),K(`im-contact-name`,t=>{t.textContent=e.username});let a=document.getElementById(`im-avatar`);if(a){if(e.avatar){let t=document.createElement(`img`);t.id=`im-avatar`,t.src=e.avatar,t.className=`w-full h-full rounded-full object-cover`,t.alt=``,a.replaceWith(t)}else{let e=document.createElement(`div`);e.id=`im-avatar`,e.className=`w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center`,e.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="#8e8e93"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,a.replaceWith(e)}}let o=document.getElementById(`im-messages`);if(o){let t=W(e);o.innerHTML=e.messages.map((n,r)=>G(n,r,e,t)).join(``)}let s=document.getElementById(`im-chat-container`);s&&(s.style.background=`var(--chat-bg, ${t.chatBg})`,e.chatBg?(s.style.backgroundImage=`url(${e.chatBg})`,s.style.backgroundSize=`cover`):s.style.backgroundImage=``)}}},J=l.get(`theme`),oc=!1,sc=!1;function cc(){return{"social-post":d(`sidebar.socialPost`),messenger:d(`sidebar.socialPost`),instagram:d(`sidebar.socialPost`),twitter:d(`sidebar.socialPost`),tiktok:d(`sidebar.socialPost`),discord:d(`sidebar.discord`),whatsapp:`WhatsApp`,telegram:`Telegram`,signal:`Signal`,imessage:`iMessage`}[J]||J}var lc=f(),uc={de:`Deutsch`,en:`English`,es:`Español`};function dc(e){return e===`de`?`🇩🇪`:e===`en`?`🇬🇧`:e===`es`?`🇪🇸`:``}function el(e){return l.getSidebarOpen(),`
    <header class="h-14 shrink-0 flex items-center justify-between px-5 border-b border-white/[5%] bg-[#0d0a07]/80 backdrop-blur-xl relative z-50">
      <div class="flex items-center gap-3">
        <div class="text-zinc-100">${q.koala}</div>
        <span class="text-sm font-bold tracking-tight hidden sm:inline">${d(`app.name`)}</span>
        <button id="btn-sidebar-toggle" aria-label="${d(`topbar.toggleSidebar`)}"
          class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all ml-2">
          ${q.sidebarToggle}
        </button>
      </div>
      <div class="flex items-center gap-1.5">
        <button id="btn-undo" aria-label="${d(`topbar.undo`)}"
          class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all disabled:opacity-30 disabled:pointer-events-none"
          ${l.canUndo()?``:`disabled`}>
          ${q.undo}
        </button>
        <button id="btn-redo" aria-label="${d(`topbar.redo`)}"
          class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all disabled:opacity-30 disabled:pointer-events-none"
          ${l.canRedo()?``:`disabled`}>
          ${q.redo}
        </button>
        <div class="relative flex" id="export-dropdown-container">
          <button id="btn-topbar-export" aria-label="${d(`topbar.export`)}"
            class="flex items-center gap-1.5 bg-[#f97316] pl-3 pr-1.5 h-7 text-xs font-semibold text-white hover:bg-[#ea580c] active:scale-[0.97] transition-all disabled:opacity-60 disabled:pointer-events-none rounded-l-full">
            <span id="btn-export-icon">${q.download}</span>
            <span id="btn-export-label">${d(`topbar.export`)}</span>
          </button>
          <button id="btn-export-chevron" aria-label="${d(`topbar.more`)}"
            class="flex items-center bg-[#f97316] pl-1.5 pr-2.5 h-7 text-white hover:bg-[#ea580c] active:scale-[0.97] transition-all rounded-r-full border-l border-orange-500/30">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div id="export-dropdown" class="absolute right-0 top-full mt-1 z-50 hidden min-w-[200px] rounded-xl border border-white/10 bg-[#1a1714]/95 backdrop-blur-2xl py-1 shadow-2xl shadow-black/50">
            <button data-export-action="png" class="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-all text-left">
              ${q.download} <span>${d(`topbar.exportPng`)}</span>
            </button>
            <button data-export-action="clipboard" class="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-all text-left">
              ${q.clipboard} <span>${d(`topbar.exportClipboard`)}</span>
            </button>
            <button data-export-action="share" class="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-all text-left">
              ${q.link} <span>${d(`topbar.exportShare`)}</span>
            </button>
          </div>
        </div>
        <button id="btn-start-tour" aria-label="${d(`tutorial.restart`)}"
          class="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 hover:border-white/20 transition-all mr-1">${d(`tutorial.restart`)}</button>
        <a href="https://github.com/Shik3i/KoalaSnap" target="_blank" rel="noopener noreferrer"
          class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all"
          aria-label="GitHub">
          ${q.github}
        </a>
        <div class="relative flex" id="lang-switcher">
          <button id="lang-btn"
            class="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-2.5 py-1.5 text-xs
                   text-zinc-400 hover:text-zinc-200 hover:border-white/20 outline-0 transition-all cursor-pointer">
            <span class="font-flags text-sm shrink-0 leading-none">${dc(lc)}</span>
            <span class="text-[10px] font-semibold leading-none">${lc.toUpperCase()}</span>
            <span class="text-zinc-500">${q.chevronDown}</span>
          </button>
          <div id="lang-dropdown" class="hidden absolute right-0 top-full mt-1.5 z-50 min-w-[130px] rounded-xl border border-white/10 bg-[#1a1714]/95 backdrop-blur-2xl py-1 shadow-2xl shadow-black/50">
            ${[`de`,`en`,`es`].map(e=>`
              <button data-lang="${e}"
                class="flex items-center gap-2 w-full px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-white/5 transition-all text-left">
                <span class="font-flags text-sm shrink-0 leading-none">${dc(e)}</span>
                ${uc[e]}
              </button>
            `).join(``)}
          </div>
        </div>
      </div>
    </header>
  `}function tl(e){let t=l.getSidebarOpen(),n=f()===`de`?`/de`:``;return`
    <aside id="sidebar" class="shrink-0 h-full overflow-y-auto flex flex-col gap-4 transition-all duration-300 bg-[#0d0a07] border-white/[6%] z-40 fixed left-0 top-14 bottom-0 border-r md:relative md:top-0 md:translate-x-0
      ${t?`w-[340px] p-4 opacity-100 translate-x-0`:`w-[340px] p-4 -translate-x-full md:w-0 md:p-0 md:border-r-0 md:opacity-0 md:overflow-hidden md:gap-0`}">
      <div id="app-library" class="rounded-2xl border border-white/[6%] bg-[#1a1714] p-4 flex flex-col gap-3">
        <div class="flex items-center justify-between cursor-pointer select-none" id="app-library-toggle">
          <span class="text-xs font-semibold text-zinc-300 tracking-wide">${d(`sidebar.appLibrary`)}</span>
          <div class="flex items-center gap-2">
            <span class="text-[10px] text-zinc-600">${ls.length} ${d(`sidebar.apps`)}</span>
            <span id="app-library-chevron" class="text-zinc-500 transition-transform">${q.chevronDown}</span>
          </div>
        </div>
        <div id="app-library-body">
          <div class="relative mb-2">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">${q.search}</span>
            <input type="text" placeholder="${d(`sidebar.search`)}"
              class="w-full rounded-xl border border-white/[6%] bg-white/[4%] pl-9 pr-3 py-2 text-xs text-zinc-300 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
          </div>
          <div class="flex flex-col gap-1.5">
            ${ls.map(e=>{let t=e.theme===J;return`
                <button data-app="${e.id}" aria-label="${e.id}"
                  class="flex items-center gap-3 rounded-xl border p-2.5 transition-all text-left
                    ${t?`border-white/15 bg-white/[8%]`:`border-white/[4%] bg-white/[3%] hover:bg-white/[7%] hover:border-white/[8%]`}">
                <div class="w-7 h-7 rounded-lg bg-white/[8%] flex items-center justify-center shrink-0 text-zinc-300">${e.svg}</div>
                  <span class="flex-1 text-xs font-medium text-white">${e.name}</span>
                  <span class="text-[9px] text-zinc-600 uppercase tracking-wider">${e.tag===`chat`?d(`canvas.chat`):d(`canvas.social`)}</span>
                </button>
              `}).join(``)}
          </div>
        </div>
      </div>

      <div id="settings-panel" class="rounded-2xl border border-white/[6%] bg-[#1a1714] p-4 flex flex-col gap-3">
        <div class="flex items-center justify-between cursor-pointer select-none" id="settings-toggle">
          <span id="settings-toggle-title" class="text-xs font-semibold text-zinc-300 tracking-wide">${d(`sidebar.settings`)} · <span class="text-zinc-500 font-normal normal-case">${cc()}</span></span>
          <span id="settings-chevron" class="text-zinc-500 transition-transform" style="transform: rotate(180deg)">${q.chevronDown}</span>
        </div>
        <div id="settings-body" class="flex flex-col gap-4" style="display: none;">
          ${rl(e)}
        </div>
      </div>

      ${nl()}

      <div class="flex items-center gap-4 mt-auto pt-4 border-t border-white/[6%]">
        <a href="https://koalastuff.net/legal" class="text-[10px] text-zinc-600 hover:text-zinc-200 transition-colors">${d(`bottom.imprint`)}</a>
        <a href="${n}/privacy" class="text-[10px] text-zinc-600 hover:text-zinc-200 transition-colors">${d(`bottom.privacy`)}</a>
      </div>
    </aside>
  `}function nl(){let e=l.listTemplates();return`
    <div id="templates-section" class="rounded-2xl border border-white/[6%] bg-[#1a1714] p-4 flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold text-zinc-300 tracking-wide">${d(`templates.title`)}</span>
        <span class="text-[10px] text-zinc-600">${e.length}</span>
      </div>
      <div class="flex items-center gap-2">
        <input id="input-template-name" type="text" placeholder="${d(`templates.namePlaceholder`)}"
          class="flex-1 rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-xs text-zinc-300 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
        <button id="btn-template-save"
          class="rounded-xl bg-[#f97316] px-3 py-2 text-xs font-semibold text-white hover:bg-[#ea580c] transition-all shrink-0">${d(`templates.save`)}</button>
      </div>
      <div id="template-list" class="flex flex-col gap-1 max-h-[140px] overflow-y-auto">
        ${e.length===0?`<span class="text-[10px] text-zinc-600 text-center py-2">${d(`templates.empty`)}</span>`:e.map(e=>`
            <div class="flex items-center gap-1 group" data-tmpl-name="${e}">
              <span class="flex-1 text-xs text-zinc-400 truncate">${e}</span>
              <button data-tmpl-action="load" class="hidden group-hover:inline-flex px-2 py-0.5 rounded-lg text-[10px] text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all">${d(`templates.load`)}</button>
              <button data-tmpl-action="delete" class="hidden group-hover:inline-flex px-2 py-0.5 rounded-lg text-[10px] text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all">${d(`templates.delete`)}</button>
            </div>
          `).join(``)}
      </div>
    </div>
  `}function rl(e){let t=[`whatsapp`,`telegram`,`signal`,`imessage`].includes(J),n=``;return n=J===`discord`?`
      <label class="flex flex-col gap-1.5">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.username`)}</span>
        <input id="input-username" type="text" value="${e.username}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.roleColor`)}</span>
        <div class="flex items-center gap-3">
          <input id="input-rolecolor" type="color" value="${e.roleColor}"
            class="w-9 h-9 rounded-xl border border-white/[6%] bg-white/[4%] p-0.5 cursor-pointer" />
          <span class="text-xs text-zinc-500 font-mono">${e.roleColor}</span>
        </div>
      </label>
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.timestamp`)}</span>
        <input id="input-timestamp" type="text" value="${e.timestamp}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>`:t?`
      <label class="flex flex-col gap-1.5">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.username`)}</span>
        <input id="input-username" type="text" value="${e.username}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.statusText`)}</span>
        <input id="input-statusText" type="text" value="${e.statusText||`online`}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.statusBarTime`)}</span>
        <input id="input-statusBarTime" type="text" value="${e.statusBarTime||`09:41`}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>
      
      ${J===`imessage`?`
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">iMessage Type</span>
        <select id="input-imessageMode" class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 outline-0 focus:border-zinc-600 transition-colors">
          <option value="imessage" ${e.imessageMode===`imessage`?`selected`:``}>iMessage (Blue)</option>
          <option value="sms" ${e.imessageMode===`sms`?`selected`:``}>SMS (Green)</option>
        </select>
      </label>`:``}

      <div class="mt-4 pt-4 border-t border-white/[6%] space-y-4">
        <label class="flex flex-col gap-1.5">
          <span class="text-[10px] uppercase tracking-wider text-zinc-500">Battery Level (${e.statusBarBattery||100}%)</span>
          <input id="input-statusBarBattery" type="range" min="0" max="100" value="${e.statusBarBattery||100}" class="accent-zinc-400 h-1 cursor-pointer" />
        </label>
        <label class="flex flex-col gap-1.5">
          <span class="text-[10px] uppercase tracking-wider text-zinc-500">Signal Strength (${e.statusBarSignal||4} Bars)</span>
          <input id="input-statusBarSignal" type="range" min="1" max="4" value="${e.statusBarSignal||4}" class="accent-zinc-400 h-1 cursor-pointer" />
        </label>
        <label class="flex items-center justify-between mt-2">
          <span class="text-xs text-zinc-300">Show WiFi</span>
          <input id="input-statusBarWifi" type="checkbox" ${e.statusBarWifi===!1?``:`checked`} class="w-4 h-4 rounded border-white/[10%] bg-white/[5%]" />
        </label>
        <label class="flex items-center justify-between mt-2">
          <span class="text-xs text-zinc-300">Group Chat Mode</span>
          <input id="input-isGroup" type="checkbox" ${e.isGroup?`checked`:``} class="w-4 h-4 rounded border-white/[10%] bg-white/[5%]" />
        </label>
      </div>

      <div class="flex flex-col gap-2 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.message`)}</span>
        <div id="wa-message-list" class="flex flex-col gap-2">
          ${e.messages.map((e,t)=>al(e,t)).join(``)}
        </div>
        <button id="btn-add-message"
          class="w-full rounded-xl border border-dashed border-white/[8%] py-2 text-xs text-zinc-500 hover:text-zinc-300 hover:border-white/20 transition-all">+ ${d(`sidebar.addMessage`)}</button>
      </div>`:`
      <label class="flex flex-col gap-1.5">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.author`)}</span>
        <input id="input-author" type="text" value="${e.author}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.handle`)}</span>
        <input id="input-handle" type="text" value="${e.handle}"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors" />
      </label>`,`
    <div id="settings-fields">
      ${n}

      ${!t&&J!==`discord`?`
      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.message`)}</span>
        <textarea id="input-message" rows="3"
          class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors resize-none">${e.message}</textarea>
      </label>`:``}

      <label class="flex flex-col gap-1.5 mt-4">
        <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.avatar`)}</span>
        <input id="input-avatar" type="file" accept="image/*"
          class="text-xs text-zinc-500 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-zinc-200 file:font-medium hover:file:bg-white/15 transition-colors" />
      </label>
    </div>
    <div class="mt-4 pt-4 border-t border-white/[6%] space-y-4">
      ${ol(e)}
    </div>
  `}var il=[{id:`read`,title:`Read`,svg:`<svg width="13" height="13" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#53bdeb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#53bdeb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></svg>`},{id:`delivered`,title:`Delivered`,svg:`<svg width="13" height="13" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5L9.5 9L16 1" stroke="#8696a0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></svg>`},{id:`sent`,title:`Sent`,svg:`<svg width="13" height="13" viewBox="0 0 16 11" fill="none"><path d="M1 5.5L4.5 9L11 1" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`},{id:`unread`,title:`Unread`,svg:`<svg width="8" height="8" viewBox="0 0 8 8" fill="#53bdeb"><circle cx="4" cy="4" r="4"/></svg>`}];function al(e,t){let n=l.getState(),r=e.type===`sent`,i=r?`bg-white text-zinc-900`:`bg-white/[4%] text-zinc-500 hover:text-zinc-300`,a=r?`bg-white/[4%] text-zinc-500 hover:text-zinc-300`:`bg-white text-zinc-900`,o=e.status||`read`,s=n.isGroup&&!r?`
    <input type="text" data-msg-idx="${t}" data-msg-field="senderName" value="${p(e.senderName||``)}"
      class="w-full rounded-lg border border-white/[6%] bg-white/[4%] px-2.5 py-1.5 text-xs text-zinc-200 outline-0 focus:border-zinc-600 transition-colors mt-1.5" placeholder="Sender Name" />
  `:``,c=e.reactions?.[0]||``,u=`
    <div class="flex gap-1 items-center mt-1.5 select-none">
      <span class="text-[9px] text-zinc-500 uppercase tracking-wider">React:</span>
      <div class="flex flex-wrap gap-0.5">
        ${[`👍`,`❤️`,`😂`,`😮`,`😢`,`🙏`].map(e=>`
          <button data-msg-idx="${t}" data-msg-reaction="${e}"
            class="w-5.5 h-5.5 flex items-center justify-center rounded-md text-xs transition-all ${c===e?`bg-white/20 ring-1 ring-white/30 text-white`:`text-zinc-500 hover:text-zinc-200 hover:bg-white/5`}">${e}</button>
        `).join(``)}
      </div>
      ${c?`
        <button data-msg-idx="${t}" data-msg-reaction-clear="true"
          class="text-[9px] text-red-400 hover:text-red-300 ml-1 px-1 rounded hover:bg-red-500/10 transition-all">Clear</button>
      `:``}
    </div>
  `,f=`
    <div class="flex items-center justify-between mt-2 pt-2 border-t border-white/[4%]">
      <span class="text-[9px] text-zinc-500 uppercase tracking-wider">Image Bubble:</span>
      <div class="flex items-center gap-2">
        ${e.image?`
          <span class="text-[10px] text-emerald-400 font-medium">Image attached</span>
          <button data-msg-idx="${t}" data-msg-image-clear="true"
            class="text-[9px] text-red-400 hover:text-red-300 px-1.5 py-0.5 rounded bg-red-500/10 hover:bg-red-500/20 transition-all">Remove</button>
        `:`
          <input type="file" accept="image/*" data-msg-idx="${t}" data-msg-field="imageUpload" class="hidden" id="msg-img-upload-${t}" />
          <label for="msg-img-upload-${t}" class="text-[9.5px] text-zinc-300 hover:text-zinc-100 bg-white/5 border border-white/10 px-2 py-1 rounded-lg cursor-pointer transition-all">Upload Photo</label>
        `}
      </div>
    </div>
  `;return`
    <div draggable="true" data-msg-idx="${t}"
      class="rounded-xl border border-white/[6%] bg-white/[3%] p-2.5 flex flex-col gap-1 cursor-grab active:cursor-grabbing">
      <textarea data-msg-idx="${t}" rows="2"
        class="w-full rounded-lg border border-white/[6%] bg-white/[4%] px-2.5 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-600 outline-0 focus:border-zinc-600 transition-colors resize-none" placeholder="${d(`sidebar.messagePlaceholder`)}">${p(e.text)}</textarea>
      ${s}
      ${u}
      ${f}
      <div class="flex items-center gap-1.5 mt-1.5">
        <button data-msg-idx="${t}" data-msg-type="sent"
          class="flex-1 py-1 rounded-lg text-[10px] font-medium transition-all ${i}">${d(`sidebar.sent`)}</button>
        <button data-msg-idx="${t}" data-msg-type="received"
          class="flex-1 py-1 rounded-lg text-[10px] font-medium transition-all ${a}">${d(`sidebar.received`)}</button>
        ${r?`
        <div class="flex gap-0.5 ml-1">
          ${il.map(e=>`
            <button data-msg-idx="${t}" data-msg-status="${e.id}"
              class="p-1 rounded-md transition-all ${o===e.id?`bg-white/15 ring-1 ring-white/20`:`text-zinc-600 hover:text-zinc-300 hover:bg-white/5`}"
              title="${e.title}">${e.svg}</button>
          `).join(``)}
        </div>
        `:``}
        <input type="text" data-msg-idx="${t}" data-msg-field="time" value="${p(e.time)}"
          class="w-14 rounded-lg border border-white/[6%] bg-white/[4%] px-2 py-1 text-[10px] text-zinc-200 text-center outline-0 focus:border-zinc-600 transition-colors" placeholder="${d(`sidebar.timePlaceholder`)}" />
        <button data-msg-idx="${t}" data-msg-action="delete"
          class="p-1 rounded-lg text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-all" title="${d(`sidebar.deleteMessage`)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    </div>
  `}function ol(e){return`
    <label class="flex flex-col gap-1.5">
      <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.padding`)}</span>
      <div class="flex items-center gap-3">
        <input id="input-padding" type="range" min="16" max="96" value="${e.padding}"
          class="flex-1 accent-zinc-400 h-1 cursor-pointer" />
        <span id="padding-value" class="text-xs text-zinc-500 w-8 text-right">${e.padding}</span>
      </div>
    </label>
    <label class="flex flex-col gap-1.5">
      <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.background`)}</span>
      <div class="flex flex-wrap gap-1.5">
        ${cs.map(t=>`
          <button data-chat-bg="${t.value}" aria-label="${t.label}"
            class="w-7 h-7 rounded-lg ring-1 ring-white/[8%] hover:ring-white/30 transition-all
              ${e.chatBgGradient===t.value?`ring-2 ring-white scale-110`:``}"
            style="background:${t.value||cs[1].value}"></button>
        `).join(``)}
      </div>
    </label>
    <label class="flex flex-col gap-1.5 mt-4">
      <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.font`)}</span>
      <select id="input-font"
        class="rounded-xl border border-white/[6%] bg-white/[4%] px-3 py-2 text-sm text-zinc-200 outline-0 focus:border-zinc-600 transition-colors">
        <option value="system-ui" ${e.fontFamily===`system-ui`?`selected`:``}>System UI</option>
        <option value="Inter" ${e.fontFamily===`Inter`?`selected`:``}>Inter</option>
      </select>
    </label>
    <label class="flex flex-col gap-1.5 mt-4">
      <span class="text-[10px] uppercase tracking-wider text-zinc-500">${d(`sidebar.labels.uploadBg`)}</span>
      <input id="input-chatbg" type="file" accept="image/*"
        class="text-xs text-zinc-500 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-zinc-200 file:font-medium hover:file:bg-white/15 transition-colors" />
    </label>
  `}function sl(e,t,n){let r=t===`right`?q.dockBottom:q.dockRight,i=(e.viewMode||`mobile`)===`desktop`?q.mobile:q.desktop;return`
    <div id="bottom-bar" class="absolute z-20 transition-all duration-300
                flex items-center gap-1 rounded-2xl bg-white/[6%] backdrop-blur-2xl
                border border-white/[8%] px-2 py-1.5 shadow-2xl shadow-black/30
                ${t===`right`?`right-4 top-1/2 -translate-y-1/2 flex-col`:`bottom-8 left-1/2 -translate-x-1/2 flex-row`}">
      <button id="btn-toolbar-pos" aria-label="Toggle toolbar position"
        class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/10 transition-all" title="Toolbar position">
        ${r}
      </button>
      <span class="w-px h-4 bg-white/[6%] mx-1 ${t===`right`?`hidden`:``}"></span>
      <span class="h-px w-4 bg-white/[6%] my-1 ${t===`right`?``:`hidden`}"></span>
      <button id="btn-view-mode" aria-label="Toggle view mode" class="rounded-full p-2 text-zinc-400 hover:text-zinc-200 hover:bg-white/10 transition-all" title="Toggle Desktop/Mobile View">
        ${i}
      </button>
      <span class="w-px h-4 bg-white/[6%] mx-1 ${t===`right`?`hidden`:``}"></span>
      <span class="h-px w-4 bg-white/[6%] my-1 ${t===`right`?``:`hidden`}"></span>
      <button id="btn-mockup-theme" aria-label="${d(`bottom.toggleTheme`)}" class="rounded-full p-2 text-zinc-400 hover:text-zinc-200 hover:bg-white/10 transition-all" title="${d(`bottom.toggleTheme`)}">
        ${e.mockupTheme===`light`?q.sun:q.moon}
      </button>
      <span class="w-px h-4 bg-white/[6%] mx-1 ${t===`right`?`hidden`:``}"></span>
      <span class="h-px w-4 bg-white/[6%] my-1 ${t===`right`?``:`hidden`}"></span>
      <button id="btn-zoom-out" aria-label="${d(`bottom.zoomOut`)}" class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/10 transition-all" title="${d(`bottom.zoomOut`)}">
        ${q.zoomOut}
      </button>
      <input id="zoom-slider" type="range" min="-50" max="100" value="${n}"
        class="w-20 h-1 accent-[#f97316] cursor-pointer ${t===`right`?`hidden`:``}" />
      <button id="btn-zoom-in" aria-label="${d(`bottom.zoomIn`)}" class="rounded-full p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/10 transition-all" title="${d(`bottom.zoomIn`)}">
        ${q.zoomIn}
      </button>
      <span id="zoom-label" class="text-[10px] text-zinc-500 w-8 text-center ${t===`right`?`hidden`:``}">${n>0?`+`:``}${n}%</span>
    </div>
  `}function cl(e){let t=document.getElementById(`bottom-bar`);if(!t)return;t.classList.remove(`right-4`,`top-1/2`,`-translate-y-1/2`,`flex-col`,`bottom-8`,`left-1/2`,`-translate-x-1/2`,`flex-row`),e===`right`?t.classList.add(`right-4`,`top-1/2`,`-translate-y-1/2`,`flex-col`):t.classList.add(`bottom-8`,`left-1/2`,`-translate-x-1/2`,`flex-row`);let n=document.getElementById(`btn-toolbar-pos`);n&&(n.innerHTML=e===`right`?q.dockBottom:q.dockRight);let r=e===`right`;document.getElementById(`zoom-slider`)?.classList.toggle(`hidden`,r),document.getElementById(`zoom-label`)?.classList.toggle(`hidden`,r),t.querySelectorAll(`.mx-1`).forEach(e=>e.classList.toggle(`hidden`,r)),t.querySelectorAll(`.my-1`).forEach(e=>e.classList.toggle(`hidden`,!r))}function ll(){let e=document.getElementById(`app`);if(!e)return;let t=l.getState(),n=l.getSidebarOpen();e.innerHTML=`
    ${el(t)}
    <div id="main-area" class="flex-1 flex overflow-hidden relative">
      <div id="sidebar-overlay" class="${n&&window.innerWidth<768?`block`:`hidden`} fixed inset-0 z-30 bg-black/40"></div>
      ${tl(t)}
      <button id="btn-sidebar-open"
        class="${n?`hidden`:``} absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-5 h-20 bg-[#1a1714] hover:bg-[#25211e] border border-white/10 border-l-0 rounded-r-lg transition-all cursor-pointer group">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-zinc-400 group-hover:text-zinc-200 transition-colors"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <main id="canvas" class="flex-1 relative overflow-hidden bg-[#050508]">
        <!-- Ambient animated blobs -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
          <div class="absolute -top-[30%] -left-[20%] w-[70%] h-[70%] rounded-full bg-indigo-950/20 blur-[120px] animate-blob-1"></div>
          <div class="absolute -bottom-[30%] -right-[20%] w-[70%] h-[70%] rounded-full bg-purple-950/15 blur-[120px] animate-blob-2"></div>
        </div>
        <div id="canvas-area" class="absolute inset-0 overflow-hidden z-10">
          <div id="mockup" class="absolute top-1/2 left-1/2 origin-center"></div>
        </div>
        ${function(e){let t=l.get(`_zoom`)||0;return sl(e,l.get(`_toolbarPos`)||`right`,t)}(t)}
      </main>
    </div>
  `,eu(),X(),ou(),rd(l.get(`_zoom`)||0)}function ul(){let e=document.getElementById(`btn-undo`),t=document.getElementById(`btn-redo`);e&&(e.disabled=!l.canUndo()),t&&(t.disabled=!l.canRedo())}function dl(e){let t=document.getElementById(`settings-toggle-title`);t&&(t.innerHTML=`${d(`sidebar.settings`)} · <span class="text-zinc-500 font-normal normal-case">${cc()}</span>`);let n=document.getElementById(`settings-body`);n&&(n.innerHTML=rl(e),tu())}function eu(){$(`btn-topbar-export`,`click`,()=>cu()),$(`btn-export-chevron`,`click`,lu),$(`btn-sidebar-toggle`,`click`,ed),$(`btn-sidebar-open`,`click`,ed),$(`sidebar-overlay`,`click`,ed),$(`btn-undo`,`click`,()=>l.undo()),$(`btn-redo`,`click`,()=>l.redo()),$(`btn-mockup-theme`,`click`,()=>{let e=l.get(`mockupTheme`)===`light`?`dark`:`light`;l.set(`mockupTheme`,e)}),$(`btn-view-mode`,`click`,()=>{let e=l.get(`viewMode`)===`desktop`?`mobile`:`desktop`;l.set(`viewMode`,e)}),$(`lang-btn`,`click`,e=>{e.stopPropagation(),document.getElementById(`lang-dropdown`).classList.toggle(`hidden`)}),document.addEventListener(`click`,()=>{let e=document.getElementById(`lang-dropdown`);e&&!e.classList.contains(`hidden`)&&e.classList.add(`hidden`)}),document.querySelectorAll(`[data-lang]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.lang;window.location.href=t===`en`?`/`:`/${t}/`})}),$(`btn-start-tour`,`click`,()=>w()),$(`btn-template-save`,`click`,ad),$(`zoom-slider`,`input`,nd),$(`btn-zoom-in`,`click`,()=>td(10)),$(`btn-zoom-out`,`click`,()=>td(-10)),$(`btn-toolbar-pos`,`click`,()=>{let e=l.get(`_toolbarPos`)===`right`?`bottom`:`right`;l.set(`_toolbarPos`,e)}),document.querySelectorAll(`[data-chat-bg]`).forEach(e=>{e.addEventListener(`click`,()=>l.set(`chatBgGradient`,e.dataset.chatBg))}),document.querySelectorAll(`[data-app]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=ls.find(t=>t.id===e.dataset.app);t&&l.set(`theme`,t.theme)})}),document.querySelectorAll(`[data-export-action]`).forEach(e=>{e.addEventListener(`click`,t=>{let n=e.dataset.exportAction;(function(){let e=document.getElementById(`export-dropdown`);e&&e.classList.add(`hidden`)})(),n===`png`?cu():n===`clipboard`?uu():n===`share`&&du()})}),document.querySelectorAll(`[data-tmpl-action]`).forEach(e=>{e.addEventListener(`click`,t=>{let n=e.dataset.tmplAction,r=e.closest(`[data-tmpl-name]`)?.dataset.tmplName;r&&(n===`load`?l.loadTemplate(r):n===`delete`&&(l.deleteTemplate(r),id()))})});let e=document.getElementById(`app-library-toggle`);e&&e.addEventListener(`click`,()=>{let e=document.getElementById(`app-library-body`),t=document.getElementById(`app-library-chevron`);if(!e)return;let n=e.style.display===`none`;if(e.style.display=n?``:`none`,t&&(t.style.transform=n?`rotate(0deg)`:`rotate(180deg)`),!n){let e=document.getElementById(`settings-body`),t=document.getElementById(`settings-chevron`);e&&e.style.display===`none`&&(e.style.display=``,t&&(t.style.transform=`rotate(0deg)`))}});let t=document.getElementById(`settings-toggle`);t&&t.addEventListener(`click`,()=>{let e=document.getElementById(`settings-body`),t=document.getElementById(`settings-chevron`);if(!e)return;let n=e.style.display===`none`;e.style.display=n?``:`none`,t&&(t.style.transform=n?`rotate(0deg)`:`rotate(180deg)`)}),document.addEventListener(`keydown`,e=>{let t=e.metaKey||e.ctrlKey;t&&e.key===`z`&&!e.shiftKey&&(e.preventDefault(),l.undo()),t&&e.key===`z`&&e.shiftKey&&(e.preventDefault(),l.redo()),t&&e.key===`e`&&(e.preventDefault(),cu())});let n=document.getElementById(`canvas`);n&&n.addEventListener(`wheel`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),td(e.deltaY>0?-5:5))},{passive:!1}),tu()}function tu(){$(`input-padding`,`input`,e=>{l.set(`padding`,Number(e.target.value));let t=document.getElementById(`padding-value`);t&&(t.textContent=e.target.value)}),$(`input-font`,`change`,e=>l.set(`fontFamily`,e.target.value)),$(`input-chatbg`,`change`,async e=>{let t=e.target.files?.[0];if(t&&t.type.startsWith(`image/`)&&!(t.size>5242880))try{let e=await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)});l.set(`chatBg`,e)}catch{}}),$(`input-message`,`input`,e=>l.set(`message`,e.target.value)),$(`input-avatar`,`change`,async e=>{let t=e.target.files?.[0];if(t&&t.type.startsWith(`image/`)&&!(t.size>5242880))try{let e=l.get(`avatar`),n=await g(t);e&&e.startsWith(`blob:`)&&URL.revokeObjectURL(e),l.set(`avatar`,n)}catch{l.set(`avatar`,null)}}),[`messenger`,`instagram`,`twitter`,`tiktok`,`social-post`].includes(J)?($(`input-author`,`input`,e=>l.set(`author`,e.target.value)),$(`input-handle`,`input`,e=>l.set(`handle`,e.target.value))):J===`discord`?($(`input-username`,`input`,e=>l.set(`username`,e.target.value)),$(`input-rolecolor`,`input`,e=>l.set(`roleColor`,e.target.value)),$(`input-timestamp`,`input`,e=>l.set(`timestamp`,e.target.value))):[`whatsapp`,`telegram`,`signal`,`imessage`].includes(J)&&($(`input-username`,`input`,e=>l.set(`username`,e.target.value)),$(`input-statusText`,`input`,e=>l.set(`statusText`,e.target.value)),$(`input-statusBarTime`,`input`,e=>l.set(`statusBarTime`,e.target.value)),$(`input-imessageMode`,`change`,e=>l.set(`imessageMode`,e.target.value)),$(`input-statusBarBattery`,`input`,e=>{l.set(`statusBarBattery`,Number(e.target.value)),X()}),$(`input-statusBarSignal`,`input`,e=>{l.set(`statusBarSignal`,Number(e.target.value)),X()}),$(`input-statusBarWifi`,`change`,e=>l.set(`statusBarWifi`,e.target.checked)),$(`input-isGroup`,`change`,e=>{l.set(`isGroup`,e.target.checked),ll()}),nu())}function nu(){let e=document.getElementById(`btn-add-message`);e&&(e.onclick=()=>{let e=[...l.get(`messages`)];e.push({id:Date.now(),text:``,type:l.get(`waMode`)||`sent`,time:``}),l.set(`messages`,e),Y(l.getState())});let t=document.getElementById(`wa-message-list`);if(!t)return;t.addEventListener(`input`,e=>{let t=e.target,n=parseInt(t.dataset.msgIdx);if(!isNaN(n)){if(t.tagName===`TEXTAREA`){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],text:t.value}),l.set(`messages`,e)}else if(t.dataset.msgField===`time`){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],time:t.value}),l.set(`messages`,e)}else if(t.dataset.msgField===`senderName`){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],senderName:t.value}),l.set(`messages`,e)}}}),t.addEventListener(`change`,async e=>{let t=e.target;if(t.dataset.msgField===`imageUpload`){let e=parseInt(t.dataset.msgIdx);if(isNaN(e))return;let n=t.files?.[0];if(!n)return;try{let t=await new Promise((e,t)=>{let r=new FileReader;r.onload=()=>e(r.result),r.onerror=t,r.readAsDataURL(n)}),r=[...l.get(`messages`)];r[e]&&(r[e]={...r[e],image:t}),l.set(`messages`,r),Y(l.getState())}catch{}}}),t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-msg-type], [data-msg-status], [data-msg-action], [data-msg-reaction], [data-msg-reaction-clear], [data-msg-image-clear]`);if(!t)return;let n=parseInt(t.dataset.msgIdx);if(!isNaN(n)){if(t.dataset.msgType){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],type:t.dataset.msgType}),l.set(`messages`,e),Y(l.getState())}else if(t.dataset.msgStatus){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],status:t.dataset.msgStatus}),l.set(`messages`,e),Y(l.getState())}else if(t.dataset.msgReaction){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],reactions:[t.dataset.msgReaction]}),l.set(`messages`,e),Y(l.getState())}else if(t.dataset.msgReactionClear){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],reactions:[]}),l.set(`messages`,e),Y(l.getState())}else if(t.dataset.msgImageClear){let e=[...l.get(`messages`)];e[n]&&(e[n]={...e[n],image:null}),l.set(`messages`,e),Y(l.getState())}else if(t.dataset.msgAction===`delete`){let e=l.get(`messages`).filter((e,t)=>t!==n);l.set(`messages`,e),Y(l.getState())}}});let n=null;t.addEventListener(`dragstart`,e=>{let t=e.target.closest(`[draggable]`);t&&(n=parseInt(t.dataset.msgIdx),t.style.opacity=`0.4`)}),t.addEventListener(`dragend`,e=>{let t=e.target.closest(`[draggable]`);t&&(t.style.opacity=``),n=null}),t.addEventListener(`dragover`,e=>{e.preventDefault();let t=e.target.closest(`[draggable]`);t&&(t.style.borderColor=`rgba(255,255,255,0.3)`)}),t.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[draggable]`);t&&(t.style.borderColor=``)}),t.addEventListener(`drop`,e=>{e.preventDefault();let t=e.target.closest(`[draggable]`);if(!t)return;t.style.borderColor=``;let r=parseInt(t.dataset.msgIdx);if(n===null||n===r)return;let i=[...l.get(`messages`)],[a]=i.splice(n,1);i.splice(r,0,a),l.set(`messages`,i),Y(l.getState())})}function Y(e){let t=document.getElementById(`wa-message-list`);t&&(t.innerHTML=e.messages.map((e,t)=>al(e,t)).join(``))}function X(){let e=ac[J];if(!e)return;let t=l.getState(),n=document.getElementById(`mockup`);n&&(n.innerHTML=e.render(t)),iu(t),requestAnimationFrame(Z)}function ru(e){document.querySelectorAll(`[data-app]`).forEach(t=>{let n=ls.find(e=>e.id===t.dataset.app);t.className=`flex items-center gap-3 rounded-xl border p-2.5 transition-all text-left ${n&&n.theme===e?`border-white/15 bg-white/[8%]`:`border-white/[4%] bg-white/[3%] hover:bg-white/[7%] hover:border-white/[8%]`}`})}function iu(e){let t=document.getElementById(`canvas`);if(t){let n=ss[e.bgGradient]||[`#0f172a`,`#1e1b4b`],r=`linear-gradient(135deg, ${n[0]}, ${n[1]})`;t.style.background=`radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), ${r}`,t.style.backgroundSize=`40px 40px, 100% 100%`}e.chatBgGradient?document.documentElement.style.setProperty(`--chat-bg`,e.chatBgGradient):document.documentElement.style.removeProperty(`--chat-bg`);let n=document.getElementById(`mockup-card`);n&&(e.chatBgGradient?n.style.setProperty(`--chat-bg`,e.chatBgGradient):n.style.removeProperty(`--chat-bg`))}var au=null;function ou(){au&&au.disconnect();let e=document.getElementById(`canvas`);e&&(au=new ResizeObserver(()=>{Z()})).observe(e)}function Z(){if(sc)return;let e=document.getElementById(`canvas`),t=document.getElementById(`mockup`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=document.getElementById(`mockup-card`),i=390,a=844;r&&(i=parseInt(r.style.width)||r.offsetWidth||390,a=parseInt(r.style.height)||r.offsetHeight||844);let o=Math.min(n.width/i,n.height/a)*.8*(1+(l.get(`_zoom`)||0)/100);t.style.transform=`translate(-50%, -50%) scale(${o})`}window.addEventListener(`resize`,Z);async function su(e){let t=e.querySelectorAll(`img`),n=[];for(let e of t)if(e.src&&e.src.startsWith(`blob:`)){n.push({img:e,src:e.src});try{e.src=await new Promise((t,n)=>{let r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=r.naturalWidth,e.height=r.naturalHeight;let i=e.getContext(`2d`);i?(i.drawImage(r,0,0),t(e.toDataURL(`image/png`))):n(Error(`Canvas 2D not supported`))},r.onerror=n,r.src=e.src})}catch{e.src=`data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`}}return()=>{n.forEach(({img:e,src:t})=>{e.src=t})}}async function cu(){let e=document.getElementById(`btn-topbar-export`),t=document.getElementById(`btn-export-icon`),n=document.getElementById(`btn-export-label`);if(!e||e.disabled)return;sc=!0,e.disabled=!0,t&&(t.innerHTML=q.spinner),n&&(n.textContent=d(`topbar.rendering`));let r=document.getElementById(`mockup-card`);if(!r){s();return}let i=r.style.transform,a=r.style.transformOrigin,o;r.style.transform=``,r.style.transformOrigin=``,await new Promise(e=>requestAnimationFrame(e));try{o=await su(r);let{toPng:c}=await ic(async()=>{let{toPng:e}=await import(`./es-WodVhSbW.js`);return{toPng:e}},[]),l=await c(r,{pixelRatio:2});r.style.transform=i,r.style.transformOrigin=a;let u=new Date,f=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,`0`)}-${String(u.getDate()).padStart(2,`0`)}_${String(u.getHours()).padStart(2,`0`)}-${String(u.getMinutes()).padStart(2,`0`)}-${String(u.getSeconds()).padStart(2,`0`)}`,p=`koalasnap-${J}-${f}.png`,m=document.createElement(`a`);m.download=p,m.href=l,m.click(),t&&(t.innerHTML=q.check),n&&(n.textContent=d(`topbar.exported`)),e.classList.remove(`bg-[#f97316]`,`hover:bg-[#ea580c]`),e.classList.add(`bg-emerald-500`,`hover:bg-emerald-600`),setTimeout(s,2e3)}catch(o){r.style.transform=i,r.style.transformOrigin=a,console.error(`Export failed:`,o?.message||o,o?.stack||``),t&&(t.innerHTML=q.download),n&&(n.textContent=d(`topbar.exportFailed`)),e.disabled=!1,setTimeout(()=>{n&&(n.textContent=d(`topbar.export`)),t&&(t.innerHTML=q.download)},2e3)}finally{o&&o()}function s(){sc=!1,e.disabled=!1,e.classList.remove(`bg-emerald-500`,`hover:bg-emerald-600`),e.classList.add(`bg-[#f97316]`,`hover:bg-[#ea580c]`),t&&(t.innerHTML=q.download),n&&(n.textContent=d(`topbar.export`))}}function lu(){let e=document.getElementById(`export-dropdown`);if(!e)return;let t=!e.classList.contains(`hidden`);e.classList.toggle(`hidden`,t)}async function uu(){let e=document.getElementById(`mockup-card`);if(!e)return;let t=document.getElementById(`btn-topbar-export`),n=document.getElementById(`btn-export-icon`),r=document.getElementById(`btn-export-label`);t&&(t.disabled=!0),n&&(n.innerHTML=q.spinner),r&&(r.textContent=d(`topbar.rendering`));let i=e.style.transform,a=e.style.transformOrigin,o;e.style.transform=``,e.style.transformOrigin=``;try{o=await su(e);let t=e.querySelectorAll(`[style*="background-image"]`),n=[];t.forEach((e,t)=>{n[t]=e.style.backgroundImage,e.style.backgroundImage=`none`}),await new Promise(e=>requestAnimationFrame(e));let{toBlob:r}=await ic(async()=>{let{toBlob:e}=await import(`./es-WodVhSbW.js`);return{toBlob:e}},[]),s=await r(e,{pixelRatio:2});e.style.transform=i,e.style.transformOrigin=a,t.forEach((e,t)=>{e.style.backgroundImage=n[t]}),s&&(await navigator.clipboard.write([new ClipboardItem({"image/png":s})]),Q(d(`topbar.copied`)))}catch(e){console.error(`Clipboard copy failed:`,e),Q(d(`topbar.exportFailed`))}finally{o&&o()}t&&(t.disabled=!1),n&&(n.innerHTML=q.download),r&&(r.textContent=d(`topbar.export`))}function du(){let e=l.getShareUrl();if(!e)Q(d(`topbar.exportFailed`));else try{navigator.clipboard.writeText(e),Q(d(`topbar.linkCopied`))}catch{Q(d(`topbar.exportFailed`))}}function Q(e){let t=document.getElementById(`toast`);t&&t.remove();let n=document.createElement(`div`);n.id=`toast`,n.className=`fixed bottom-28 left-1/2 -translate-x-1/2 z-50 rounded-full bg-zinc-800/90 backdrop-blur-xl border border-white/10 px-5 py-2.5 text-sm text-zinc-200 shadow-2xl shadow-black/30 animate-fade-in`,n.textContent=e,document.body.appendChild(n),setTimeout(()=>{n.style.opacity=`0`,n.style.transition=`opacity 0.3s`,setTimeout(()=>n.remove(),300)},2e3)}function ed(){let e=!l.getSidebarOpen();l.setSidebarOpen(e),ll()}function td(e){let t=l.get(`_zoom`)||0,n=Math.max(-50,Math.min(100,t+e));l.set(`_zoom`,n)}function nd(e){let t=parseInt(e.target.value);l.set(`_zoom`,t)}function rd(e){let t=document.getElementById(`zoom-slider`);t&&(t.value=e);let n=document.getElementById(`zoom-label`);n&&(n.textContent=e>0?`+${e}%`:`${e}%`),Z()}function id(){let e=document.getElementById(`templates-section`);if(!e||!document.getElementById(`sidebar`))return;let t=document.createElement(`div`);t.innerHTML=nl(),e.replaceWith(t.firstElementChild),document.querySelectorAll(`[data-tmpl-action]`).forEach(e=>{e.addEventListener(`click`,t=>{let n=e.dataset.tmplAction,r=e.closest(`[data-tmpl-name]`)?.dataset.tmplName;r&&(n===`load`?l.loadTemplate(r):n===`delete`&&(l.deleteTemplate(r),id()))})})}function ad(){let e=document.getElementById(`input-template-name`);if(!e||!e.value.trim())return;let t=e.value.trim();l.saveTemplate(t),e.value=``,id(),Q(d(`templates.saved`))}function $(e,t,n){document.getElementById(e)?.addEventListener(t,n)}function od(){let e=[{author:`Maya`,handle:`@maya_99`,username:`Maya`,message:`Hey, are you coming online tonight?`,time:`7:18 PM`,roleColor:`#e81224`,messages:[{text:`Hey, are you coming online tonight?`,type:`sent`,time:`7:18 PM`},{text:`Yeah, give me 5!`,type:`received`,time:`7:20 PM`},{text:`Sure, take your time 🐨`,type:`sent`,time:`7:21 PM`}]}],t=window.__LOCALE__,n=t?.dummySets&&t.dummySets.length>0?t.dummySets:e,r=n[Math.floor(Math.random()*n.length)],i=r.messages&&r.messages.length>0?r.messages.map((e,t)=>({id:t+1,text:e.text,type:e.type,time:e.time,status:e.status||`read`})):[{id:1,text:r.message||``,type:l.get(`waMode`)||`sent`,time:r.time||``,status:`read`}];return{author:r.author||``,handle:r.handle||``,username:r.username||r.author||``,message:r.message||i[0]?.text||``,time:r.time||i[0]?.time||``,roleColor:r.roleColor||`#5865F2`,messages:i}}l.subscribe(function(e,t,n){if(!oc){oc=!0;try{let r=ac[J];if(!r)return;if(e===`theme`){J=t;let e=od();e&&l.mutate({author:e.author||``,handle:e.handle||``,username:e.username||e.author||``,message:e.message||``,timestamp:e.time||``,roleColor:e.roleColor||`#5865F2`,messages:e.messages||[{id:1,text:e.message||``,type:l.get(`waMode`)||`sent`,time:e.time||``,status:`read`}]}),X(),dl(l.getState()),ru(t),C()&&requestAnimationFrame(()=>te());return}if(e===`bgGradient`&&iu(n),e===`chatBgGradient`){iu(n);return}if(e===`viewMode`){let e=document.getElementById(`btn-view-mode`);e&&(e.innerHTML=t===`desktop`?q.mobile:q.desktop),X(),Z();return}if(e===`mockupTheme`){let e=document.getElementById(`btn-mockup-theme`);e&&(e.innerHTML=t===`light`?q.sun:q.moon),X();return}if(e===`fontFamily`||e===`chatBg`){X();return}if(e===`waMode`)return;if(e===`_zoom`){rd(t);return}if(e===`_toolbarPos`){cl(t);return}if(e===`_undo`||e===`_redo`){X(),dl(l.getState()),ul();return}e===`avatar`&&_(J===`discord`?`discord-avatar`:J===`whatsapp`?`wa-avatar`:`mockup-avatar`),r.sync(n)}finally{oc=!1}}});try{let e=localStorage.getItem(`koalasnap_state`),t=f(),n=!e;if(e)try{let r=JSON.parse(e);r.locale&&r.locale===t||(n=!0)}catch{n=!0}if(n){let e=od();e&&l.mutate({...e,locale:t})}}catch{}ll(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`/sw.js`,{updateViaCache:`none`}).catch(()=>{}),localStorage.getItem(v)===`true`||setTimeout(()=>w(),800);