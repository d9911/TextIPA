(function(){var e=class{items=[];sequence=0;add(e,t){if(!e.trim())return;let n=this.items.find(n=>n.text===e&&n.kind===t);if(n)return n;let r={id:++this.sequence,text:e,kind:t};return this.items.push(r),r}remove(e){this.items=this.items.filter(t=>t.id!==e)}};function t(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var n;function r(e,r,i){let a=t(`div`,`custom-select`),o=t(`button`,`select-trigger`);o.type=`button`,o.setAttribute(`role`,`combobox`),o.setAttribute(`aria-haspopup`,`listbox`),o.setAttribute(`aria-expanded`,`false`);let s=t(`span`,`select-value`);s.id=`select-value-`+crypto.randomUUID();let c=t(`span`,`select-arrow`,`⌄`);c.setAttribute(`aria-hidden`,`true`),o.append(s,c);let l=t(`div`,`select-options`);l.id=`select-options-`+crypto.randomUUID(),l.setAttribute(`role`,`listbox`),l.setAttribute(`popover`,`auto`),o.setAttribute(`aria-controls`,l.id);let u=e.some(([e])=>e===r)?r:e[0]?.[0]??``,d=Math.max(0,e.findIndex(([e])=>e===u)),f=!1,p=e.map(([e,n],r)=>{let i=t(`div`,`select-option`);i.id=l.id+`-`+r,i.setAttribute(`role`,`option`),i.dataset.value=e;let a=t(`span`,`select-check`,`✓`);return a.setAttribute(`aria-hidden`,`true`),i.append(t(`span`,``,n),a),i.addEventListener(`pointermove`,()=>{d=r,h()}),i.addEventListener(`click`,()=>y(r)),l.append(i),i}),m=()=>{s.textContent=e.find(([e])=>e===u)?.[1]??``,p.forEach((t,n)=>t.setAttribute(`aria-selected`,String(e[n]?.[0]===u)))},h=()=>{p.forEach((e,t)=>e.classList.toggle(`highlighted`,t===d)),o.setAttribute(`aria-activedescendant`,p[d]?.id??``),p[d]?.scrollIntoView({block:`nearest`})},g=()=>{let t=o.getBoundingClientRect(),n=window.innerHeight-t.bottom-12,r=Math.min(280,Math.max(n,t.top-12));l.style.width=Math.min(Math.max(t.width,180),window.innerWidth-24)+`px`,l.style.maxHeight=r+`px`,l.style.left=Math.min(t.left,window.innerWidth-parseFloat(l.style.width)-12)+`px`,l.style.top=(n>=Math.min(280,e.length*44+16)?t.bottom+8:Math.max(12,t.top-Math.min(r,l.scrollHeight)-8))+`px`},_=()=>{f&&l.hidePopover()},v=()=>{o.disabled||f||(n?.(),d=Math.max(0,e.findIndex(([e])=>e===u)),l.showPopover(),f=!0,n=_,o.setAttribute(`aria-expanded`,`true`),a.classList.add(`is-open`),g(),h())};function y(t){let n=e[t]?.[0];if(n===void 0)return;let r=u!==n;u=n,m(),_(),o.focus(),r&&i(n)}return l.addEventListener(`beforetoggle`,e=>{e.newState===`closed`&&(f=!1,o.setAttribute(`aria-expanded`,`false`),o.removeAttribute(`aria-activedescendant`),a.classList.remove(`is-open`),n===_&&(n=void 0))}),o.addEventListener(`click`,()=>f?_():v()),o.addEventListener(`keydown`,t=>{if([`ArrowDown`,`ArrowUp`,`Home`,`End`,`Enter`,` `,`Escape`].includes(t.key)){if(t.preventDefault(),t.key===`Escape`){_();return}if(t.key===`Enter`||t.key===` `){f?y(d):v();return}let n=f;v(),t.key===`Home`?d=0:t.key===`End`?d=e.length-1:n&&(d=(d+(t.key===`ArrowDown`?1:-1)+e.length)%e.length),h()}else if(t.key===`Tab`)_();else if(t.key.length===1){let n=e.findIndex(([,e],n)=>n>d&&e.toLocaleLowerCase().startsWith(t.key.toLocaleLowerCase())),r=e.findIndex(([,e])=>e.toLocaleLowerCase().startsWith(t.key.toLocaleLowerCase()));(n>=0||r>=0)&&(v(),d=n>=0?n:r,h())}}),o.addEventListener(`blur`,()=>{a.contains(document.activeElement)||_()}),l.addEventListener(`pointerdown`,e=>e.preventDefault()),l.addEventListener(`toggle`,()=>{if(f){let e=new AbortController,t=()=>{a.isConnected&&f?g():e.abort()};window.addEventListener(`resize`,t,{signal:e.signal}),window.addEventListener(`scroll`,t,{capture:!0,signal:e.signal}),l.addEventListener(`beforetoggle`,()=>e.abort(),{once:!0})}}),Object.defineProperties(a,{value:{get:()=>u,set:t=>{e.some(([e])=>e===t)&&(u=t,m())}},disabled:{get:()=>o.disabled,set:e=>{o.disabled=e,e&&_()}}}),a.append(o,l),m(),a}function i(e,n,r=`button`,i=e){let a=t(`button`,r,e);if(e===`×`){a.textContent=``;let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.setAttribute(`viewBox`,`0 0 24 24`),e.setAttribute(`width`,`18`),e.setAttribute(`height`,`18`),e.setAttribute(`aria-hidden`,`true`);let t=document.createElementNS(e.namespaceURI,`path`);t.setAttribute(`d`,`M6 6l12 12M18 6L6 18`),t.setAttribute(`fill`,`none`),t.setAttribute(`stroke`,`currentColor`),t.setAttribute(`stroke-width`,`2`),t.setAttribute(`stroke-linecap`,`round`),e.append(t),a.append(e)}return a.type=`button`,a.setAttribute(`aria-label`,i),a.addEventListener(`click`,n),a}function a(e,n,r=`field`){let i=n.querySelector(`.select-trigger`),a=t(i?`div`:`label`,r),o=t(`span`,`field-label`,e);return o.id=`field-`+crypto.randomUUID(),(n.matches(`input,textarea`)?n:n.querySelector(`input`))?.setAttribute(`aria-labelledby`,o.id),i&&(i.setAttribute(`aria-labelledby`,o.id+` `+n.querySelector(`.select-value`).id),n.querySelector(`[role=listbox]`)?.setAttribute(`aria-labelledby`,o.id)),a.append(o,n),a}function o(e,n){let r=t(`dialog`),a=t(`div`,`dialog-heading`),o=t(`h2`,``,e);o.id=`dialog-title`,r.setAttribute(`aria-labelledby`,o.id),a.append(o,i(`×`,()=>r.close(),`icon-button`,n));let s=t(`div`,`dialog-body`);return r.append(a,s),document.body.append(r),r.addEventListener(`close`,()=>r.remove()),r.addEventListener(`click`,e=>{if(e.target===r){let t=r.getBoundingClientRect(),n=e;(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&r.close()}}),{dialog:r,body:s}}var s=new e,c=t(`div`,`toast-stack`),l=`Close`;function u(e){l=e;for(let t of c.querySelectorAll(`button`))t.setAttribute(`aria-label`,e);c.isConnected||document.body.append(c)}function d(e,n){let r=s.add(e,n);if(!r||c.querySelector(`[data-notice="${r.id}"]`))return;let a=t(`div`,`toast toast-${n}`);a.dataset.notice=String(r.id),a.setAttribute(`role`,n===`error`?`alert`:`status`),a.setAttribute(`aria-atomic`,`true`);let o=t(`span`,`toast-icon`,n===`success`?`✓`:n===`warning`?`!`:`×`);o.setAttribute(`aria-hidden`,`true`);let u=n===`success`?5500:1e4,d=0,f,p=()=>{f&&(clearTimeout(f),f=void 0,u=Math.max(0,u-(Date.now()-d)))},m=()=>{p(),s.remove(r.id),a.remove()},h=()=>{n===`error`||f||a.matches(`:hover`)||a.contains(document.activeElement)||(d=Date.now(),f=setTimeout(m,u))};a.append(o,t(`span`,`toast-message`,e),i(`×`,m,`toast-close`,l)),a.addEventListener(`pointerenter`,p),a.addEventListener(`pointerleave`,h),a.addEventListener(`focusin`,p),a.addEventListener(`focusout`,()=>queueMicrotask(h)),a.addEventListener(`keydown`,e=>{e.key===`Escape`&&m()}),c.append(a),h()}var f={es:[`es-ES`,`es-419`],en:[`en-GB`,`en-US`],ru:[`ru-RU`]},p={stageDirectionColor:`#e89b44`,locale:`ru`,theme:`system`,fontSize:25,ipaFontSize:28,wpm:110,rate:.85,pauseMultiplier:1,scrollToPhrase:!1,headerSticky:!0,sidebarCollapsed:!1,showTranslation:!1,ipaDisplay:`above`};function m(e){for(let t of e){let e=t.toLowerCase().split(`-`)[0];if(e===`ru`||e===`es`||e===`en`)return e}return`ru`}function h(e=[]){return{schemaVersion:1,projects:[],activeId:null,settings:{...p,locale:m(e)}}}function g(e){if(!e||e.length>35)throw Error(`INVALID_FILE`);try{return Intl.getCanonicalLocales(e)[0]}catch{throw Error(`INVALID_FILE`)}}function _(e){return e===`es`||e===`en`||e===`ru`}function v(e,t){try{return new Intl.DisplayNames([t],{type:`language`}).of(e)??e}catch{return e}}function y(e){return[...new Set([e.language,...e.columnLanguages??(e.translationLanguage?[e.translationLanguage]:[])])]}function b(e){return y(e).includes(e.readingLanguage??``)?e.readingLanguage:e.language}function x(e,t){return t===e.language?e.dialect:e.pronunciations?.[t]??(_(t)?f[t][0]:t)}function S(e,t,n){return n===e.language?t:t.translations?.[n]??{text:n===e.translationLanguage?t.translation??``:``,ipa:``,ipaStatus:`empty`}}function C(e,t,n){if(n===e.language)return t;let r=S(e,t,n);return t.translations??={},t.translations[n]=r,r}function w(e){return(e.match(/\s+|\S+/gu)??[]).map(e=>({text:e,word:/[\p{L}\p{N}]/u.test(e)}))}function T(e){return w(e).filter(e=>e.word).map(e=>e.text)}function E(e){let t=T(e.text);return t.length>0&&e.wordIpa?.length===t.length&&t.every((t,n)=>e.wordIpa?.[n]?.word===t)}function D(e){if(E(e))return e.wordIpa;let t=/^\[([^\[\]]+)\]$/.exec(e.ipa.trim());if(!t)return;let n=t[1].trim().split(/\s+/u),r=T(e.text);if(r.length&&n.length===r.length&&!n.some(e=>!/[\p{L}\p{N}]/u.test(e)))return r.map((e,t)=>({word:e,ipa:`[`+n[t]+`]`}))}function O(e,t){let n=T(t);if(!Array.isArray(e)||e.length!==n.length||e.length>1500)throw Error(`INVALID_FILE`);return e.map((e,t)=>{if(!e||typeof e!=`object`||e.word!==n[t]||typeof e.ipa!=`string`||e.ipa.length>500||!e.ipa.trim())throw Error(`INVALID_FILE`);return{word:e.word,ipa:e.ipa}})}var k=[`ru`,`en`,`es`],A=[`empty`,`draft`,`reviewed`];function j(e){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`INVALID_FILE`);return e}function M(e,t){if(typeof e!=`string`||e.length>t)throw Error(`INVALID_FILE`);return e}function N(e){let t=j(e),n=g(M(t.language,35)),r=g(M(t.dialect,35));if((_(n)?!f[n].includes(r):r.split(`-`)[0]!==n.split(`-`)[0])||!Array.isArray(t.phrases)||t.phrases.length>1e4)throw Error(`INVALID_FILE`);let i=new Set,a=t.phrases.map(e=>{let t=j(e),r=M(t.id,150);if(!r||i.has(r)||(i.add(r),!Number.isFinite(t.pauseMs)||t.pauseMs<0||t.pauseMs>1e4||typeof t.done!=`boolean`))throw Error(`INVALID_FILE`);let a=M(t.ipaStatus,10);if(!A.includes(a))throw Error(`INVALID_FILE`);let o={};if(t.translations!==void 0){let e=j(t.translations);if(Object.keys(e).length>8)throw Error(`INVALID_FILE`);for(let[t,r]of Object.entries(e)){let e=g(t);if(e===n||Object.hasOwn(o,e))throw Error(`INVALID_FILE`);let i=j(r),a=M(i.ipaStatus,10);if(!A.includes(a))throw Error(`INVALID_FILE`);o[e]={text:M(i.text,3e3),ipa:M(i.ipa,5e3),ipaStatus:a},i.stageDirection!==void 0&&(o[e].stageDirection=M(i.stageDirection,3e3)),i.wordIpa!==void 0&&(o[e].wordIpa=O(i.wordIpa,o[e].text))}}return{id:r,...t.stageDirection===void 0?{}:{stageDirection:M(t.stageDirection,3e3)},block:M(t.block,250),text:M(t.text,1500),ipa:M(t.ipa,5e3),ipaStatus:a,pauseMs:t.pauseMs,done:t.done,note:M(t.note,3e3),...t.translation===void 0?{}:{translation:M(t.translation,3e3)},...t.translations===void 0?{}:{translations:o},...t.wordIpa===void 0?{}:{wordIpa:O(t.wordIpa,M(t.text,1500))}}});if(!a.length)throw Error(`EMPTY_TEXT`);if(!M(t.id,150).trim())throw Error(`INVALID_FILE`);let o=t.translationLanguage===void 0?void 0:g(M(t.translationLanguage,35)),s;if(t.columnLanguages!==void 0&&(!Array.isArray(t.columnLanguages)||t.columnLanguages.length>8||(s=t.columnLanguages.map(e=>g(M(e,35))),new Set(s).size!==s.length)||new Set([n,...s]).size>8))throw Error(`INVALID_FILE`);let c=t.readingLanguage===void 0?void 0:g(M(t.readingLanguage,35)),l={};if(t.pronunciations!==void 0){let e=j(t.pronunciations);if(Object.keys(e).length>8)throw Error(`INVALID_FILE`);for(let[t,n]of Object.entries(e)){let e=g(t),r=g(M(n,35));if(_(e)?!f[e].includes(r):e.split(`-`)[0]!==r.split(`-`)[0])throw Error(`INVALID_FILE`);l[e]=r}}return{id:M(t.id,150),title:M(t.title,200),language:n,dialect:r,updatedAt:M(t.updatedAt,100),phrases:a,...o===void 0?{}:{translationLanguage:o},...s===void 0?{}:{columnLanguages:s},...c===void 0?{}:{readingLanguage:c},...t.pronunciations===void 0?{}:{pronunciations:l}}}function P(e){let t=j(e);if(t.schemaVersion!==1||!Array.isArray(t.projects)||t.projects.length>300)throw Error(`INVALID_FILE`);let n=h(),r=t.projects.map(N);if(new Set(r.map(e=>e.id)).size!==r.length)throw Error(`INVALID_FILE`);if(n.projects=r,n.activeId=r.some(e=>e.id===t.activeId)?t.activeId:r[0]?.id??null,t.settings){let e=j(t.settings);for(let t of[`scrollToPhrase`,`headerSticky`,`sidebarCollapsed`,`showTranslation`])typeof e[t]==`boolean`&&(n.settings[t]=e[t]);typeof e.stageDirectionColor==`string`&&/^#[0-9a-f]{6}$/i.test(e.stageDirectionColor)&&(n.settings.stageDirectionColor=e.stageDirectionColor),k.includes(String(e.locale))&&(n.settings.locale=e.locale),[`light`,`dark`,`system`].includes(String(e.theme))&&(n.settings.theme=e.theme),(e.ipaDisplay===`above`||e.ipaDisplay===`line`)&&(n.settings.ipaDisplay=e.ipaDisplay);for(let[t,r,i]of[[`fontSize`,18,40],[`ipaFontSize`,18,48],[`wpm`,60,240],[`rate`,.5,1.5],[`pauseMultiplier`,.5,3]])typeof e[t]==`number`&&Number.isFinite(e[t])&&(n.settings[t]=Math.min(i,Math.max(r,e[t])))}return n}function F(e){return e.split(/(?<=[,;:!?])\s+|(?<=\.)\s+|\s+(?=\|)|(?<=\|)\s+/u).flatMap(e=>{let t=e.trim().split(/\s+/),n=[];for(;t.length;)n.push(t.splice(0,24).join(` `));return n}).map(e=>e.replace(/\|/g,``).trim()).filter(Boolean)}function ee(e,t,n){if(t.length>5e5)throw Error(`FILE_TOO_LARGE`);let r=[],i=``,a=0;for(let e of t.replace(/\r\n?/g,`
`).split(/\n\s*\n/)){let t=[];a++;for(let n of e.split(`
`)){let e=/^#{1,6}\s+(.+)/.exec(n);e?i=e[1]??``:t.push(n)}let o=i||({es:`Bloque`,en:`Block`,ru:`Блок`}[n]??`Block`)+` `+a;for(let e of F(t.join(` `))){let t=/[.!?]$/.test(e)?1e3:/[,;:]$/.test(e)?400:600;r.push({id:crypto.randomUUID(),block:o,text:e,ipa:``,ipaStatus:`empty`,pauseMs:t,done:!1,note:``})}r.length&&(r[r.length-1].pauseMs=2e3)}if(!r.length)throw Error(`EMPTY_TEXT`);if(r.length>1e4)throw Error(`FILE_TOO_LARGE`);return N({id:crypto.randomUUID(),title:e.trim()||n.toUpperCase(),language:n,dialect:_(n)?f[n][0]:n,updatedAt:new Date().toISOString(),phrases:r})}function I(e,t){let n=j(e);if(!Array.isArray(n.blocks))throw Error(`INVALID_FILE`);let r=[];for(let e of n.blocks){let t=j(e);if(!Array.isArray(t.rows))throw Error(`INVALID_FILE`);for(let e of t.rows){let n=j(e);r.push({id:crypto.randomUUID(),block:M(t.title,250),text:M(n.text,1500),ipa:M(n.ipa_es??``,5e3),ipaStatus:n.ipa_es?`draft`:`empty`,pauseMs:n.pause_kind===`block`?2500:n.pause_kind===`short`?400:n.pause_kind===`breath`?650:1e3,done:!1,note:``})}}return N({id:crypto.randomUUID(),title:t,language:`es`,dialect:`es-ES`,updatedAt:new Date().toISOString(),phrases:r})}function te(e,t,n){if(new TextEncoder().encode(e).length>26214400)throw Error(`FILE_TOO_LARGE`);if(!t.toLowerCase().endsWith(`.json`))return[ee(t.replace(/\.(txt|md)$/i,``),e,n)];let r;try{r=JSON.parse(e)}catch{throw Error(`INVALID_FILE`)}let i=j(r);return i.schemaVersion===1?P(i).projects:i.blocks?[I(i,t.replace(/\.json$/i,``))]:[N(i)]}function ne(e){return JSON.stringify([e.language,e.dialect,e.translationLanguage,y(e),e.phrases.map(e=>[e.block,e.text.trim(),e.stageDirection??``,e.ipa,e.pauseMs,e.translation??``,e.wordIpa,Object.entries(e.translations??{}).sort(([e],[t])=>e.localeCompare(t))])])}function L(e,t){let n=[...e],r=new Set(e.map(ne)),i=0;for(let e of t){let t=ne(e);if(r.has(t))continue;let a=n.some(t=>t.id===e.id);n.push(a?{...e,id:crypto.randomUUID(),title:e.title+` (import)`}:e),r.add(t),i++}if(n.length>300)throw Error(`FILE_TOO_LARGE`);return{projects:n,added:i}}function re(e){let t=y(e),n=e.phrases.some(n=>t.some(t=>S(e,n,t).stageDirection?.trim())),r=[`Block`,...t.flatMap(e=>[e+` text`,e+` IPA`,...n?[e+` direction (do not read aloud)`]:[]]),`Pause (s)`,`Notes`],i=[`# `+e.title,``,`Language: `+e.dialect,``,`| `+r.join(` | `)+` |`,`| `+r.map(()=>`---`).join(` | `)+` |`],a=e=>e.replace(/\|/g,`\\|`).replace(/\r?\n/g,`<br>`);for(let r of e.phrases){let o=t.flatMap(t=>{let i=S(e,r,t);return[i.text,i.ipa,...n?[i.stageDirection?.trim()?`{`+i.stageDirection.trim()+`}`:``]:[]]});i.push(`| `+[r.block,...o,String(r.pauseMs/1e3),r.note].map(a).join(` | `)+` |`)}return i.join(`
`)+`
`}function ie(e,t,n,r=1){return e.trim().split(/\s+/).filter(Boolean).length/t*6e4+n*r}var R,z=!1;function B(e,n,r={}){z||=(document.addEventListener(`keydown`,e=>{e.key===`Escape`&&R?.()}),document.addEventListener(`scroll`,()=>R?.(),{capture:!0,passive:!0}),window.addEventListener(`resize`,()=>R?.()),!0);let i=t(`div`,`sidebar-tooltip`);i.id=`tooltip-`+crypto.randomUUID(),i.setAttribute(`role`,`tooltip`),i.setAttribute(`popover`,`manual`),i.textContent=r.text??e.getAttribute(`aria-label`)??e.textContent,e.removeAttribute(`title`),e.setAttribute(`aria-describedby`,i.id),n.append(i);let a,o=()=>{clearTimeout(a),i.isConnected&&i.hidePopover(),R===o&&(R=void 0)},s=()=>{if(e.getAttribute(`aria-expanded`)===`true`)return;clearTimeout(a),R!==o&&R?.(),R=o,i.textContent=r.text??e.getAttribute(`aria-label`)??e.textContent,i.showPopover();let t=e.getBoundingClientRect(),s=i.offsetWidth,c=i.offsetHeight,l=r.placement===`below`?t.left+(t.width-s)/2:Math.max(t.right+10,n.getBoundingClientRect().right+8);i.style.left=Math.max(8,Math.min(l,innerWidth-s-8))+`px`;let u=r.placement===`below`?t.bottom+8:t.top+(t.height-c)/2;i.style.top=Math.max(8,Math.min(u,innerHeight-c-8))+`px`},c=()=>{a=setTimeout(()=>{document.activeElement!==e&&o()},120)};e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&s()}),e.addEventListener(`pointerleave`,c),e.addEventListener(`focus`,s),e.addEventListener(`blur`,o),e.addEventListener(`click`,o),e.addEventListener(`keydown`,e=>{(e.key===`Escape`||e.key===`Enter`||e.key===` `)&&o()}),i.addEventListener(`pointerenter`,()=>clearTimeout(a)),i.addEventListener(`pointerleave`,c),n.addEventListener(`scroll`,o,{passive:!0})}function ae(e){let{copy:n,busy:o,library:s,download:c}=e,l=null,u=t(`main`,`main`),d=(e,t)=>B(e,u,{text:t,placement:`below`}),p=e.project,m=t(`nav`,`navigation-bar`);m.setAttribute(`aria-label`,n.navigation);let h=i(`← `+n.back,()=>window.history.back());h.id=`navigation-back`;let g=i(n.forward+` →`,()=>window.history.forward());g.id=`navigation-forward`;let S=t(`span`,`navigation-trail`,p?p.title+` / `+(e.block||n.allBlocks):n.library);if(S.title=S.textContent??``,m.append(h,g,S),u.append(m),p){let m=t(`div`,`project-heading`),h=t(`div`);h.append(t(`p`,`eyebrow`,n.about));let g=t(`input`,`project-title`);g.value=p.title,g.maxLength=200,g.setAttribute(`aria-label`,n.project),g.disabled=o,g.addEventListener(`focus`,e.checkpoint),g.addEventListener(`input`,()=>{p.title=g.value,e.changed()});let S=t(`p`,`stats`);S.id=`stats`;let C=t(`progress`);C.id=`practice-progress`,C.setAttribute(`aria-label`,n.practiced);let w=i(n.columnSettings+` · `+y(p).join(` / `).toUpperCase(),e.columns,`button project-columns-button`);w.disabled=o,h.append(g,w,S,C);let T=t(`div`,`project-actions`),E=i(o?n.generating:n.generate,()=>{e.generate()},`button primary`);E.disabled=o||!e.engineAvailable||!y(p).some(_),y(p).some(_)||(E.title=n.manualIpa);let D=t(`details`,`export-menu`),O=t(`summary`,`button`,n.export+` ↓`),k=t(`div`,`export-options`);k.append(i(n.projectJson,()=>c(p.title+`.json`,JSON.stringify(p,null,2)+`
`,`application/json`)),i(n.backup,()=>c(`text-ipa-library.json`,JSON.stringify(s,null,2)+`
`,`application/json`)),i(n.plainText,()=>c(p.title+`.txt`,p.phrases.map(e=>e.text).join(`

`)+`
`,`text/plain`)),i(n.markdown,()=>c(p.title+`.md`,re(p),`text/markdown`))),D.append(O,k),D.title=n.exportHint;let A=i(`↶ `+n.undo,e.undo,`button undo-action`,n.undo);A.id=`undo-button`,A.disabled=o||!e.canUndo;let j=i(`×`,e.remove,`icon-button`,n.removeProject);if(j.disabled=o,T.append(E,D,A,j),d(A,n.undoHint),d(j,n.removeProjectHint),d(E,y(p).some(_)?n.generateHint:n.manualIpa),d(O,n.exportHint),D.removeAttribute(`title`),d(w,n.columnsHint),m.append(h,T),u.append(m,t(`p`,`draft-note`,n.draftNote)),o){let r=t(`div`,`generation-state`);r.setAttribute(`role`,`status`);let i=t(`span`,``,n.generating+` `+e.generatedCount+`/`+e.generationTotal);i.id=`generation-label`;let a=t(`progress`);a.id=`generation-progress`,a.max=e.generationTotal,a.value=e.generatedCount,a.setAttribute(`aria-label`,n.generating),r.append(t(`span`,`spinner`),i,a),u.append(r)}let M=t(`details`,`settings`);M.open=!1,M.append(t(`summary`,``,n.pace+` / `+n.font));let N=t(`div`,`settings-grid`),P=b(p),F=r(y(p).map(e=>[e,v(e,s.settings.locale)]),P,e.readingLanguage);F.disabled=o;let ee=r((_(P)?f[P]:[x(p,P)]).map(t=>[t,e.dialectLabel(t)]),x(p,P),t=>e.dialect(t));ee.title=n.dialectHint,ee.disabled=o,N.append(a(n.readingLanguage,F),a(n.dialect,ee),e.range(n.font,`fontSize`,18,40,1),e.range(n.ipaFont,`ipaFontSize`,18,48,1),e.range(n.pace+` · `+n.wpm,`wpm`,60,240,5),e.range(n.speechRate,`rate`,.5,1.5,.05),e.range(n.pauseScale,`pauseMultiplier`,.5,3,.1)),M.append(N),u.append(M),d(M.querySelector(`summary`),n.settingsHint),d(F.querySelector(`.select-trigger`),n.readingLanguageHint),d(ee.querySelector(`.select-trigger`),n.dialectHint);for(let[e,t]of[...N.querySelectorAll(`input[type="range"]`)].map((e,t)=>[e,[n.fontHint,n.ipaFontHint,n.paceHint,n.speechRateHint,n.pauseScaleHint][t]]))d(e,t);let I=t(`section`,`reader`);I.id=`reader`,I.tabIndex=0,I.addEventListener(`click`,e=>{e.target instanceof HTMLElement&&!e.target.closest(`button,input,textarea,select,a,summary,[contenteditable]`)&&I.focus({preventScroll:!0})}),I.setAttribute(`aria-label`,n.focus),u.append(I);let te=t(`div`,`row-toolbar`),ne=[...new Set(p.phrases.map(e=>e.block).filter(Boolean))];te.append(a(n.blocks,r([[``,n.allBlocks],...ne.map(e=>[e,e])],e.block,e.jumpBlock),`block-select`));let L=t(`input`);L.type=`search`,L.id=`search`,L.value=e.query,L.maxLength=300,L.placeholder=n.search,L.setAttribute(`aria-label`,n.search);let ie=!1;L.addEventListener(`blur`,()=>{ie=!1}),L.addEventListener(`input`,()=>{e.search(L.value,ie?`replace`:`push`),ie=!0}),te.append(L);let R=i(`+ `+n.addPhrase,e.add,`button`);R.disabled=o,te.append(R),u.append(te);let z=t(`div`,`column-headings`);z.hidden=!!(p.columnLanguages&&s.settings.showTranslation);let B=t(`div`,`ipa-heading`);B.append(t(`span`,``,n.ipa),i(`?`,e.guide,`inline-help`,n.guide)),z.append(t(`span`,``,n.original),B),u.append(z),l=t(`section`,`phrases`),u.append(l)}else{let r=t(`section`,`empty`);if(r.append(t(`div`,`empty-mark`,`[ a ]`),t(`p`,`eyebrow`,n.workshop),t(`h2`,``,n.empty),t(`p`,`muted`,n.workshopHint+` `+n.emptyHint),i(n.new,e.create,`button primary`)),u.append(r),e.canUndo){let t=i(`↶ `+n.undo,e.undo,`button`,n.undo);r.append(t),d(t,n.undoHint)}l=null}for(let e of u.querySelectorAll(`button, .select-trigger`))!e.hasAttribute(`aria-describedby`)&&!e.closest(`.export-options`)&&d(e,e.getAttribute(`aria-label`)??e.textContent??``);return{main:u,rows:l}}var oe={ru:{menuHint:`Настройки чтения и справка IPA`,ipaDisplay:`Расположение IPA`,ipaAbove:`Над каждым словом`,ipaLine:`Отдельной строкой`,wordIpaMissing:`Нет разметки по словам. Показана строка IPA; нажмите «Подготовить IPA» для разметки.`,showTranslation:`Показывать перевод при чтении`,columnSettings:`Языки и колонки`,columnsHint:`Укажите коды языков: es, en, ru, fr или pt-BR. У каждой колонки свои текст и IPA. Скрытые версии сохраняются. Автоматическая IPA доступна для испанского, английского и русского.`,sourceLanguageCode:`Код основного языка`,columnLanguageCodes:`Дополнительные колонки (коды языков через запятую)`,applyColumns:`Применить колонки`,invalidColumns:`Укажите корректные коды без повторов: до восьми колонок вместе с основной.`,manualIpa:`Для этого языка IPA вводится вручную.`,translation:`Перевод`,noTranslation:`Для этой фразы нет перевода. Добавьте его в редакторе.`,openFile:`Открыть файл`,plainText:`Текущий текст · TXT`,examplesEmpty:`В examples нет файлов TXT, MD или JSON.`,examplesHint:`Выберите файл из examples: копия сохранится в библиотеке браузера.`,examples:`Встроенные примеры`,expandSidebar:`Развернуть панель`,collapseSidebar:`Свернуть панель`,sidebarCollapsed:`Компактная левая панель`,headerSticky:`Закрепить хедер`,preferences:`Настройки рабочего пространства`,navigation:`Навигация по текстам`,back:`Назад`,forward:`Вперёд`,linkAdjusted:`В ссылке есть недоступный или некорректный выбор. Открыт доступный текст или фраза; библиотека не изменена.`,loading:`Проверяем локальную IPA…`,tagline:`Уверенная озвучка начинается с подготовленного текста.`,library:`Ваши тексты`,new:`Новый текст`,import:`Загрузить файл`,example:`Открыть пример «Кабли»`,export:`Экспорт`,backup:`Резервная копия библиотеки · JSON`,projectJson:`Текущий текст · JSON`,markdown:`Лист для чтения · Markdown`,project:`Название текста`,readingLanguage:`Язык чтения и озвучки`,textLanguage:`Язык текста`,interfaceLanguage:`Язык интерфейса`,theme:`Оформление`,light:`Светлое`,dark:`Тёмное`,system:`Системное`,saving:`Сохраняем в этом браузере…`,saved:`Сохранено в этом браузере`,unsaved:`Не сохранено. Экспортируйте копию.`,empty:`Подготовьте следующую озвучку`,emptyHint:`Вставьте текст или загрузите TXT, Markdown, JSON. Материалы остаются на этом устройстве.`,newHint:`Абзацы станут блоками, пунктуация подскажет паузы. Затем можно отредактировать каждую фразу.`,paste:`Вставьте текст`,create:`Создать текст`,cancel:`Отмена`,close:`Закрыть`,titlePlaceholder:`Название этого видео`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Подготовить IPA`,generating:`Готовлю IPA…`,draftNote:`Автоматическая IPA — черновик. Перед записью проверьте незнакомые слова, числа и названия.`,dialect:`Произношение`,esSpain:`Испанский · Испания`,esSeseo:`Испанский · seseo`,enGb:`Английский · Британия`,enUs:`Английский · США`,ruRu:`Русский`,dialectHint:`Смена варианта очищает прежнюю IPA. Правку можно отменить.`,words:`слов`,phrases:`фраз`,practiced:`отрепетировано`,blocks:`Блоки`,allBlocks:`Все блоки`,search:`Найти фразу`,original:`Текст для чтения`,ipa:`Транскрипция IPA`,pauses:`Пауза после фразы`,seconds:`с`,notes:`Ваши заметки о произношении`,notesPlaceholder:`Ударение, трудный звук, напоминание…`,checked:`IPA проверена мной`,done:`Отрепетировано`,short:`Короткая`,sentence:`Предложение`,block:`Блок`,edit:`Редактировать`,addPhrase:`Добавить фразу`,remove:`Убрать`,undoHint:`Отменить последнюю правку или вернуть удалённый текст в текущем сеансе.`,removeProjectHint:`Удалить текущий текст из библиотеки браузера. Кнопка отмены вернёт его, пока этот сеанс открыт.`,removePhraseHint:`Удалить эту фразу. Кнопка отмены вернёт её.`,settingsHint:`Выбрать язык чтения, произношение, размеры текста и темп таймера.`,readingLanguageHint:`Выбрать языковую версию текста для локального голоса и таймера репетиции.`,fontHint:`Изменить размер текста для чтения.`,ipaFontHint:`Изменить размер IPA отдельно от основного текста.`,paceHint:`Слова в минуту для таймера репетиции. Скорость голоса настраивается отдельно.`,speechRateHint:`Изменить скорость локального голоса системы.`,pauseScaleHint:`Умножить паузы после фраз. Таймер учитывает эти паузы.`,generateHint:`Подготовить черновую IPA для поддерживаемых языковых колонок локальным движком.`,pageNavigation:`Прокрутка страницы`,scrollTop:`Прокрутить страницу вверх`,scrollBottom:`Прокрутить страницу в самый низ`,undo:`Отменить правку`,removeProject:`Убрать текст`,focus:`Режим чтения`,exitFocus:`Вернуться к редактору`,first:`В начало текста`,last:`В конец текста`,timerReady:`Время на фразу`,timerRemaining:`Следующая фраза через`,voiceInfo:`Озвучка локальным голосом системы. Без платного API, токенов и аккаунта. Доступность зависит от браузера и установленных голосов.`,focusInfo:`Увеличить текст и скрыть инструменты редактирования. Все фразы остаются ниже. «Вернуться к редактору» возвращает рабочий вид.`,previous:`Предыдущая фраза`,next:`Следующая фраза`,start:`Начать автопрокрутку`,stop:`Пауза автопрокрутки`,listen:`Прослушать фразу`,stopVoice:`Остановить голос`,stageDirection:`Ремарка — не читать вслух`,stageDirectionColor:`Цвет ремарок`,stageDirectionHint:`Ремарки в {скобках} не озвучиваются и не учитываются в темпе чтения.`,stageDirectionPlaceholder:`Показать наклейку с моделью`,resetDirectionColor:`Вернуть оранжевый цвет`,pace:`Темп чтения`,wpm:`слов/мин`,font:`Размер текста`,ipaFont:`Размер IPA`,workshop:`Мастерская голоса`,workshopHint:`Подготовьте текст, прочитайте звуки, найдите свой ритм.`,scrollToPhrase:`Прокручивать к фразе при переключении`,speechRate:`Скорость голоса`,pauseScale:`Длина пауз`,timerNote:`Автопрокрутка переключает фразы и переходит в следующий блок по выбранному темпу. Учитываются паузы; после паузы чтение продолжается с оставшегося времени. Звук он не воспроизводит. Пробел или P/З: старт/пауза; ←/↑/W/A/Ц/Ф: предыдущая; →/↓/S/D/Ы/В: следующая; </>/Б/Ю: начало/конец всех блоков. Регистр букв не важен.`,guide:`Как читать IPA`,guideTitle:`Сначала звук, затем фраза`,guideHint:`Широкая учебная транскрипция. Вашу аудиозапись она не анализирует.`,guideStress:`Основное ударение — перед ударным слогом.`,guideTap:`Один короткий удар языка (испанское pero).`,guideTrill:`Вибрация кончика языка (испанское perro).`,guideTheta:`Воздух между языком и передними зубами.`,guideDh:`Голосовой звук у зубов.`,guideX:`Глухой щелевой звук, как испанская j.`,guideSh:`Английский звук sh в ship.`,guideBeta:`Сблизьте губы, не смыкая их полностью.`,guideSeseo:`Вариант seseo заменяет [θ] на [s]. Он не моделирует все латиноамериканские диалекты.`,localEngine:`IPA готова к работе`,noEngine:`Для IPA нужен веб-адрес: откройте сайт или запустите make`,privacy:`Локально · без аккаунта`,license:`Лицензия`,designCopied:`Промпт дизайна скопирован.`,designCopyFailed:`Не удалось скопировать промпт дизайна.`,noVoice:`Для этого языка нет локального голоса браузера. Его можно установить в системе.`,imported:`Загружено`,duplicate:`Этот текст уже есть в библиотеке.`,emptySearch:`Подходящих фраз нет.`,blankIpa:`Сгенерируйте IPA или впишите свою`,draft:`Черновик`,reviewed:`Проверено вами`,ready:`Можно репетировать`,error:`Не удалось выполнить действие.`,invalid:`Некорректный файл. Подойдут TXT, Markdown, JSON текста или резервная копия.`,tooLarge:`Файл или библиотека слишком велики.`,emptyText:`Сначала добавьте текст.`,storageError:`Хранилище браузера недоступно или заполнено. Не закрывайте страницу и экспортируйте JSON-копию.`,engineMissing:`Не удалось загрузить IPA. Проверьте соединение и попробуйте снова.`,engineBusy:`IPA сейчас занята. Попробуйте немного позже.`,engineError:`IPA не смогла обработать текст.`,stale:`Текст изменился во время генерации; результат не применён.`,corrupt:`Сохранённая библиотека не прочиталась. Исходные данные сохранены; загрузите JSON-копию.`,about:`Текст, звук, пауза. Одна фраза за другой.`,selected:`Выбранная фраза`,addText:`Новая фраза.`,exportHint:`JSON сохраняет редактируемые данные. Markdown — лист для чтения.`},en:{menuHint:`Reading preferences and IPA help`,ipaDisplay:`IPA placement`,ipaAbove:`Above each word`,ipaLine:`Separate line`,wordIpaMissing:`Word annotations are missing. Separate IPA is shown; prepare IPA to add annotations.`,showTranslation:`Show translation while reading`,columnSettings:`Languages and columns`,columnsHint:`Use language codes such as es, en, ru, fr or pt-BR. Each column keeps its own text and IPA. Changing columns preserves hidden versions. Automatic IPA supports Spanish, English and Russian.`,sourceLanguageCode:`Source language code`,columnLanguageCodes:`Additional columns (comma-separated language codes)`,applyColumns:`Apply columns`,invalidColumns:`Enter valid, unique language codes; maximum eight columns including the source.`,manualIpa:`Automatic IPA is unavailable for this language. You can enter IPA manually.`,translation:`Translation`,noTranslation:`This phrase has no translation. Add one in the editor.`,openFile:`Open file`,plainText:`Current script · TXT`,examplesEmpty:`No supported example files found.`,examplesHint:`Choose a file from examples to copy into your browser library.`,examples:`Built-in examples`,expandSidebar:`Expand sidebar`,collapseSidebar:`Collapse sidebar`,sidebarCollapsed:`Compact sidebar`,headerSticky:`Pin the header`,preferences:`Workspace settings`,navigation:`Script navigation`,back:`Back`,forward:`Forward`,linkAdjusted:`This link contains an unavailable or invalid selection. Showing an available script or phrase; your library is unchanged.`,loading:`Checking local IPA…`,tagline:`A clear voice starts with a well-prepared text.`,library:`Your scripts`,new:`New script`,import:`Import file`,example:`Open cable example`,export:`Export`,backup:`Library backup · JSON`,projectJson:`Current script · JSON`,markdown:`Reading sheet · Markdown`,project:`Script title`,readingLanguage:`Reading and playback language`,textLanguage:`Text language`,interfaceLanguage:`Interface language`,theme:`Appearance`,light:`Light`,dark:`Dark`,system:`System`,saving:`Saving in this browser…`,saved:`Saved in this browser`,unsaved:`Not saved. Export a backup.`,empty:`Prepare your next voiceover`,emptyHint:`Paste a script or import TXT, Markdown or JSON. Text stays on this device.`,newHint:`Paragraphs become blocks; punctuation suggests pauses. You can edit every phrase afterwards.`,paste:`Paste your text`,create:`Create script`,cancel:`Cancel`,close:`Close`,titlePlaceholder:`A name for this video`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Generate IPA`,generating:`Preparing IPA…`,draftNote:`Automatic IPA is a draft. Check unfamiliar words, numbers and names before recording.`,dialect:`Pronunciation`,esSpain:`Spanish · Spain`,esSeseo:`Spanish · seseo`,enGb:`English · UK`,enUs:`English · US`,ruRu:`Russian`,dialectHint:`Changing pronunciation clears previous IPA. Undo is available.`,words:`words`,phrases:`phrases`,practiced:`rehearsed`,blocks:`Blocks`,allBlocks:`All blocks`,search:`Find a phrase`,original:`Text to read`,ipa:`IPA transcription`,pauses:`Pause after phrase`,seconds:`s`,notes:`Your pronunciation notes`,notesPlaceholder:`Stress, a difficult sound, a reminder…`,checked:`IPA checked by me`,done:`Rehearsed`,short:`Short`,sentence:`Sentence`,block:`Block`,edit:`Edit`,addPhrase:`Add a phrase`,remove:`Remove`,undoHint:`Undo the latest edit or restore a removed script in this session.`,removeProjectHint:`Remove the current script from your browser library. Undo restores it while this session remains open.`,removePhraseHint:`Remove this phrase. Undo restores it.`,settingsHint:`Choose the reading language, pronunciation, text sizes and timer pace.`,readingLanguageHint:`Choose the text version used for the local voice and rehearsal timer.`,fontHint:`Change the reading text size.`,ipaFontHint:`Change IPA size independently of the reading text.`,paceHint:`Words per minute for the rehearsal timer; it does not change the voice speed.`,speechRateHint:`Change the speed of the local system voice.`,pauseScaleHint:`Multiply the pauses after phrases; the timer includes these pauses.`,generateHint:`Prepare draft IPA for supported language columns using the local engine.`,pageNavigation:`Page scrolling`,scrollTop:`Scroll to the top of the page`,scrollBottom:`Scroll to the bottom of the page`,undo:`Undo last edit`,removeProject:`Remove script`,focus:`Focus mode`,exitFocus:`Back to editor`,first:`First phrase of the text`,last:`Last phrase of the text`,timerReady:`Phrase time`,timerRemaining:`Next phrase in`,voiceInfo:`Playback uses a local system voice. No paid API, tokens or account. Availability depends on the browser and installed voices.`,focusInfo:`Enlarge the reading text and hide editing controls. All phrases remain below. Back to editor restores the workspace.`,previous:`Previous phrase`,next:`Next phrase`,start:`Start auto-advance`,stop:`Pause auto-advance`,listen:`Listen to phrase`,stopVoice:`Stop voice`,stageDirection:`Direction — do not read aloud`,stageDirectionColor:`Direction color`,stageDirectionHint:`Directions in {braces} are not spoken and do not count toward reading pace.`,stageDirectionPlaceholder:`Show the model label`,resetDirectionColor:`Reset direction color`,pace:`Reading pace`,wpm:`words/min`,font:`Text size`,ipaFont:`IPA size`,workshop:`A voice workshop`,workshopHint:`Shape your script, read the sounds, find your rhythm.`,scrollToPhrase:`Scroll to the phrase when switching`,speechRate:`Voice speed`,pauseScale:`Pause length`,timerNote:`Auto-advance follows phrases across blocks at your reading pace, including phrase pauses. Pausing preserves the remaining time. It does not play audio. Space or P: start/pause; ←/↑/W/A: previous; →/↓/S/D: next; </>: first/last phrase across all blocks. Shortcuts use physical keys in either keyboard layout and ignore letter case.`,guide:`IPA guide`,guideTitle:`Read the sounds, then the phrase`,guideHint:`Broad learning transcription. It does not analyse your recorded voice.`,guideStress:`Primary stress, before the stressed syllable.`,guideTap:`A single tongue tap (Spanish pero).`,guideTrill:`A tongue trill (Spanish perro).`,guideTheta:`Air between the tongue and front teeth.`,guideDh:`Voiced sound near the teeth.`,guideX:`A voiceless friction sound, like Spanish j.`,guideSh:`The sh sound in English ship.`,guideBeta:`Bring the lips close without sealing them.`,guideSeseo:`Seseo replaces [θ] with [s]. This setting does not model every Latin American dialect.`,localEngine:`IPA engine ready`,noEngine:`IPA needs a web address: open the site or run make`,privacy:`Local workspace · no account`,license:`License`,designCopied:`Design prompt copied.`,designCopyFailed:`Could not copy the design prompt.`,noVoice:`No local browser voice for this language. Install one in your system.`,imported:`Imported`,duplicate:`This script is already in your library.`,emptySearch:`No matching phrases.`,blankIpa:`Generate IPA or enter your own`,draft:`Draft`,reviewed:`Checked by you`,ready:`Ready to rehearse`,error:`Could not complete the action.`,invalid:`Invalid file. Import TXT, Markdown, a project JSON or a library backup.`,tooLarge:`The file or library is too large.`,emptyText:`Add some text first.`,storageError:`Browser storage is unavailable or full. Keep this page open and export a JSON backup.`,engineMissing:`The IPA engine did not load. Check the connection and try again.`,engineBusy:`IPA engine is busy. Try again shortly.`,engineError:`The IPA engine could not process the text.`,stale:`The text changed during generation; results were not applied.`,corrupt:`The saved library could not be read. Its original data was preserved; import a JSON backup.`,about:`Text, sound, pause. One phrase at a time.`,selected:`Selected phrase`,addText:`A new phrase.`,exportHint:`JSON keeps editable data. Markdown gives you a reading sheet.`},es:{menuHint:`Preferencias de lectura y ayuda IPA`,ipaDisplay:`Posición de IPA`,ipaAbove:`Sobre cada palabra`,ipaLine:`En una línea separada`,wordIpaMissing:`Faltan anotaciones por palabra. Se muestra IPA separada; prepara IPA para añadirlas.`,showTranslation:`Mostrar traducción al leer`,columnSettings:`Idiomas y columnas`,columnsHint:`Usa códigos como es, en, ru, fr o pt-BR. Cada columna conserva su texto e IPA; las versiones ocultas se guardan. IPA automática: español, inglés y ruso.`,sourceLanguageCode:`Código del idioma principal`,columnLanguageCodes:`Columnas adicionales (códigos separados por comas)`,applyColumns:`Aplicar columnas`,invalidColumns:`Introduce códigos válidos sin duplicados: hasta ocho columnas con la principal.`,manualIpa:`Introduce IPA manualmente para este idioma.`,translation:`Traducción`,noTranslation:`Esta frase no tiene traducción. Añádela en el editor.`,openFile:`Abrir archivo`,plainText:`Guion actual · TXT`,examplesEmpty:`No hay archivos TXT, MD o JSON en examples.`,examplesHint:`Elige un archivo de examples para guardar una copia en el navegador.`,examples:`Ejemplos incluidos`,expandSidebar:`Ampliar panel`,collapseSidebar:`Contraer panel`,sidebarCollapsed:`Panel lateral compacto`,headerSticky:`Fijar la cabecera`,preferences:`Ajustes del espacio`,navigation:`Navegación de guiones`,back:`Atrás`,forward:`Adelante`,linkAdjusted:`El enlace contiene una selección no disponible o inválida. Se muestra un guion o una frase disponible; la biblioteca no ha cambiado.`,loading:`Comprobando IPA local…`,tagline:`Una voz segura empieza con un texto bien preparado.`,library:`Tus guiones`,new:`Nuevo guion`,import:`Importar archivo`,example:`Abrir ejemplo de cables`,export:`Exportar`,backup:`Copia de la biblioteca · JSON`,projectJson:`Guion actual · JSON`,markdown:`Hoja de lectura · Markdown`,project:`Título del guion`,readingLanguage:`Idioma de lectura y reproducción`,textLanguage:`Idioma del texto`,interfaceLanguage:`Idioma de la interfaz`,theme:`Aspecto`,light:`Claro`,dark:`Oscuro`,system:`Sistema`,saving:`Guardando en este navegador…`,saved:`Guardado en este navegador`,unsaved:`No guardado. Exporta una copia.`,empty:`Prepara tu próxima narración`,emptyHint:`Pega un guion o importa TXT, Markdown o JSON. Los textos se quedan en este dispositivo.`,newHint:`Los párrafos serán bloques y la puntuación sugerirá pausas. Después puedes editar cada frase.`,paste:`Pega tu texto`,create:`Crear guion`,cancel:`Cancelar`,close:`Cerrar`,titlePlaceholder:`El nombre de este vídeo`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Generar IPA`,generating:`Preparando IPA…`,draftNote:`La IPA automática es un borrador. Comprueba las palabras desconocidas, cifras y nombres antes de grabar.`,dialect:`Pronunciación`,esSpain:`Español · España`,esSeseo:`Español · seseo`,enGb:`Inglés · Reino Unido`,enUs:`Inglés · EE. UU.`,ruRu:`Ruso`,dialectHint:`Cambiar la pronunciación borra la IPA anterior. Puedes deshacerlo.`,words:`palabras`,phrases:`frases`,practiced:`ensayadas`,blocks:`Bloques`,allBlocks:`Todos los bloques`,search:`Buscar una frase`,original:`Texto para leer`,ipa:`Transcripción IPA`,pauses:`Pausa después de la frase`,seconds:`s`,notes:`Tus notas de pronunciación`,notesPlaceholder:`Acento, un sonido difícil, un recordatorio…`,checked:`IPA comprobada por mí`,done:`Ensayada`,short:`Breve`,sentence:`Oración`,block:`Bloque`,edit:`Editar`,addPhrase:`Añadir frase`,remove:`Quitar`,undoHint:`Deshacer la última edición o recuperar un texto eliminado durante esta sesión.`,removeProjectHint:`Eliminar el texto de la biblioteca del navegador. Deshacer lo recupera mientras la sesión siga abierta.`,removePhraseHint:`Eliminar esta frase. Deshacer la recupera.`,settingsHint:`Elegir idioma, pronunciación, tamaños y ritmo del temporizador.`,readingLanguageHint:`Elegir la versión del texto para la voz local y el temporizador.`,fontHint:`Cambiar el tamaño del texto de lectura.`,ipaFontHint:`Cambiar el tamaño de IPA independientemente del texto.`,paceHint:`Palabras por minuto del temporizador. La velocidad de voz se configura aparte.`,speechRateHint:`Cambiar la velocidad de la voz local del sistema.`,pauseScaleHint:`Multiplicar las pausas entre frases. El temporizador incluye estas pausas.`,generateHint:`Preparar IPA provisional para los idiomas compatibles con el motor local.`,pageNavigation:`Desplazamiento de la página`,scrollTop:`Ir al inicio de la página`,scrollBottom:`Ir al final de la página`,undo:`Deshacer`,removeProject:`Quitar guion`,focus:`Modo de lectura`,exitFocus:`Volver al editor`,first:`Primera frase del texto`,last:`Última frase del texto`,timerReady:`Tiempo de la frase`,timerRemaining:`Siguiente frase en`,voiceInfo:`La reproducción usa una voz local del sistema. Sin API de pago, tokens ni cuenta. Depende del navegador y las voces instaladas.`,focusInfo:`Ampliar el texto y ocultar los controles de edición. Las frases permanecen debajo. Volver al editor restaura el espacio de trabajo.`,previous:`Frase anterior`,next:`Frase siguiente`,start:`Iniciar avance automático`,stop:`Pausar avance automático`,listen:`Escuchar la frase`,stopVoice:`Detener voz`,stageDirection:`Indicación — no leer en voz alta`,stageDirectionColor:`Color de las indicaciones`,stageDirectionHint:`Las indicaciones entre {llaves} no se reproducen ni cuentan para el ritmo de lectura.`,stageDirectionPlaceholder:`Mostrar la etiqueta del modelo`,resetDirectionColor:`Restablecer el color`,pace:`Ritmo de lectura`,wpm:`palabras/min`,font:`Tamaño del texto`,ipaFont:`Tamaño de IPA`,workshop:`Taller de voz`,workshopHint:`Prepara el guion, lee los sonidos, encuentra tu ritmo.`,scrollToPhrase:`Desplazar hasta la frase al cambiar`,speechRate:`Velocidad de voz`,pauseScale:`Duración de pausas`,timerNote:`El avance automático recorre las frases y los bloques al ritmo elegido, incluidas las pausas. Al pausar se conserva el tiempo restante. No reproduce audio. Espacio o P: iniciar/pausar; ←/↑/W/A: anterior; →/↓/S/D: siguiente; </>: primera/última frase de todos los bloques. Se usan las teclas físicas sin distinguir mayúsculas.`,guide:`Guía de IPA`,guideTitle:`Primero el sonido, después la frase`,guideHint:`Transcripción amplia de aprendizaje. No analiza tu grabación.`,guideStress:`Acento principal, antes de la sílaba tónica.`,guideTap:`Un solo golpe de lengua (pero).`,guideTrill:`Vibración de la punta de la lengua (perro).`,guideTheta:`Aire entre la lengua y los dientes delanteros.`,guideDh:`Sonido con voz junto a los dientes.`,guideX:`Fricción sin voz, como la j española.`,guideSh:`El sonido sh de ship en inglés.`,guideBeta:`Acerca los labios sin cerrarlos del todo.`,guideSeseo:`El seseo sustituye [θ] por [s]. Esta opción no representa todos los dialectos de Latinoamérica.`,localEngine:`Motor IPA listo`,noEngine:`La IPA necesita una dirección web: abre el sitio o ejecuta make`,privacy:`Local · sin cuenta`,license:`Licencia`,designCopied:`Prompt de diseño copiado.`,designCopyFailed:`No se pudo copiar el prompt de diseño.`,noVoice:`No hay una voz local del navegador para este idioma. Puedes instalarla en el sistema.`,imported:`Importado`,duplicate:`Este guion ya está en tu biblioteca.`,emptySearch:`No hay frases coincidentes.`,blankIpa:`Genera IPA o escribe la tuya`,draft:`Borrador`,reviewed:`Comprobado por ti`,ready:`Listo para ensayar`,error:`No se pudo completar la acción.`,invalid:`Archivo incorrecto. Importa TXT, Markdown, JSON de un guion o una copia de la biblioteca.`,tooLarge:`El archivo o la biblioteca es demasiado grande.`,emptyText:`Añade texto primero.`,storageError:`El almacenamiento no está disponible o está lleno. Mantén la página abierta y exporta una copia JSON.`,engineMissing:`El motor IPA no se ha cargado. Comprueba la conexión e inténtalo de nuevo.`,engineBusy:`El motor IPA está ocupado. Inténtalo de nuevo.`,engineError:`El motor IPA no pudo procesar el texto.`,stale:`El texto cambió durante la generación; no se aplicaron los resultados.`,corrupt:`No se pudo leer la biblioteca guardada. Se conservan sus datos originales; importa una copia JSON.`,about:`Texto, sonido, pausa. Una frase tras otra.`,selected:`Frase seleccionada`,addText:`Una nueva frase.`,exportHint:`JSON conserva los datos editables. Markdown crea una hoja de lectura.`}},se={es:`Español`,en:`English`,ru:`Русский`};function ce(e,n,r=`icon-button`){let a=t(`div`,`preferences-popover`);a.id=`popover-`+crypto.randomUUID(),a.popover=`auto`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-label`,e),a.append(n);let o=()=>{let e=s.getBoundingClientRect(),t=Math.min(350,innerWidth-24);a.style.width=t+`px`,a.style.left=Math.max(12,Math.min(e.right-t,innerWidth-t-12))+`px`,a.style.top=Math.min(e.bottom+10,innerHeight-100)+`px`,a.style.maxHeight=Math.max(80,innerHeight-Math.min(e.bottom+10,innerHeight-100)-12)+`px`},s=i(`?`,()=>a.matches(`:popover-open`)?a.hidePopover():a.showPopover(),r,e);s.setAttribute(`aria-haspopup`,`dialog`),s.setAttribute(`aria-controls`,a.id),s.setAttribute(`aria-expanded`,`false`);let c;return a.addEventListener(`beforetoggle`,e=>{e.newState===`open`&&o()}),a.addEventListener(`toggle`,()=>{let e=a.matches(`:popover-open`);s.setAttribute(`aria-expanded`,String(e)),c?.abort(),e&&(c=new AbortController,window.addEventListener(`resize`,o,{signal:c.signal}),window.addEventListener(`scroll`,o,{capture:!0,signal:c.signal}))}),{trigger:s,panel:a}}function le(e,n,o,s,c,l){let u=t(`div`,`preferences-content`),d=t(`div`,`preferences-heading`);d.append(t(`h2`,``,n.preferences)),u.append(d,t(`p`,`muted small`,n.menuHint));for(let r of[`headerSticky`,`sidebarCollapsed`,`scrollToPhrase`,`showTranslation`]){let i=t(`label`,`preference-switch`),a=t(`input`);a.type=`checkbox`,a.checked=e[r],a.dataset.preference=r,a.addEventListener(`change`,()=>o(r,a.checked)),i.append(t(`span`,``,n[r]),a),u.append(i)}u.append(a(n.ipaDisplay,r([[`above`,n.ipaAbove],[`line`,n.ipaLine]],e.ipaDisplay,e=>c(e))));let f=t(`input`);f.type=`color`,f.value=e.stageDirectionColor,f.addEventListener(`input`,()=>l(f.value));let m=a(n.stageDirectionColor,f);m.append(t(`p`,`muted small`,n.stageDirectionHint)),m.append(i(n.resetDirectionColor,()=>{f.value=p.stageDirectionColor,l(f.value)})),u.append(m);let h=i(n.guide,()=>{_.hidePopover(),s()},`button full`);u.append(h);let{trigger:g,panel:_}=ce(n.preferences,u);d.append(i(`×`,()=>{_.hidePopover(),g.focus({preventScroll:!0})},`icon-button preferences-close`,n.close)),g.classList.add(`settings-trigger`),g.textContent=``;let v=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);v.setAttribute(`viewBox`,`0 0 24 24`),v.setAttribute(`width`,`20`),v.setAttribute(`height`,`20`),v.setAttribute(`aria-hidden`,`true`);let y=document.createElementNS(v.namespaceURI,`path`);return y.setAttribute(`d`,`M9.5 3h5l.6 2.4 2 .9 2.3-.7 2.5 4.3-1.7 1.7v2.4l1.7 1.7-2.5 4.3-2.3-.7-2 .9-.6 2.4h-5l-.6-2.4-2-.9-2.3.7-2.5-4.3 1.7-1.7v-2.4L2.1 9.9l2.5-4.3 2.3.7 2-.9L9.5 3Z M15.5 12.8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z`),y.setAttribute(`fill`,`none`),y.setAttribute(`stroke`,`currentColor`),y.setAttribute(`stroke-width`,`1.5`),y.setAttribute(`stroke-linejoin`,`round`),v.append(y),g.append(v),[g,_]}function ue(e){let{settings:n,copy:i}=e,o=t(`header`,`header`),s=t(`div`,`brand`),c=t(`img`);c.src=`src/public/favicon.svg`,c.alt=``,c.width=36,c.height=36;let l=t(`div`);l.append(t(`strong`,`brand-name`,`Text IPA`)),s.append(c,l);let u=t(`div`,`header-tools`);u.append(a(i.interfaceLanguage,r(Object.entries(se),n.locale,t=>e.locale(t)),`compact-field`),a(i.theme,r([[`light`,i.light],[`dark`,i.dark],[`system`,i.system]],n.theme,t=>e.theme(t)),`compact-field`),...le(n,i,e.preference,e.guide,e.display,e.directionColor));for(let e of u.querySelectorAll(`.compact-field`)){let t=e.querySelector(`.field-label`)?.textContent??``,n=e.querySelector(`.select-trigger`);n&&B(n,o,{text:t,placement:`below`}),e.querySelector(`.field-label`)?.classList.add(`sr-only`)}let d=u.querySelector(`button[aria-haspopup="dialog"]`);return d&&B(d,o,{text:i.settingsHint,placement:`below`}),o.append(s,u),o}function de(e,n,r,a=``){let o=i(``,r,`button sidebar-action `+a,n),s=t(`span`,`sidebar-symbol`,e),c={"‹":`M14 7l-5 5 5 5`,"+":`M12 5v14M5 12h14`,"↑":`M12 19V5M5 12l7-7 7 7`,"↓":`M12 5v14M5 12l7 7 7-7`,"≡":`M5 6h14M5 12h14M5 18h14`};if(c[e]){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`width`,`20`),t.setAttribute(`height`,`20`);let n=document.createElementNS(t.namespaceURI,`path`);n.setAttribute(`d`,c[e]),n.setAttribute(`fill`,`none`),n.setAttribute(`stroke`,`currentColor`),n.setAttribute(`stroke-width`,`1.8`),n.setAttribute(`stroke-linecap`,`round`),n.setAttribute(`stroke-linejoin`,`round`),t.append(n),s.replaceChildren(t)}return s.setAttribute(`aria-hidden`,`true`),o.append(s,t(`span`,`sidebar-label`,n)),o}function fe(e){let{library:n,copy:r}=e,a=t(`aside`,`sidebar`);a.id=`library-sidebar`,a.setAttribute(`aria-label`,r.library);let o=t(`div`,`sidebar-heading`),s=de(`‹`,n.settings.sidebarCollapsed?r.expandSidebar:r.collapseSidebar,e.toggle,`sidebar-toggle`);s.setAttribute(`aria-expanded`,String(!n.settings.sidebarCollapsed)),s.setAttribute(`aria-controls`,`library-sidebar`);let c=i(r.library,e.toggle,`eyebrow sidebar-heading-label`);c.setAttribute(`aria-expanded`,String(!n.settings.sidebarCollapsed)),c.setAttribute(`aria-controls`,`library-sidebar`),o.append(c,s);let l=t(`input`);l.type=`file`,l.accept=`.txt,.md,.json,text/plain,application/json`,l.multiple=!0,l.hidden=!0,l.addEventListener(`change`,()=>{e.import(Array.from(l.files??[])),l.value=``});let u=de(`↓`,r.projectJson,e.export);u.disabled=!n.activeId,a.append(o,de(`+`,r.new,e.create,`primary`),de(`↑`,r.import,()=>l.click()),l,u);let d=t(`nav`,`project-list`);d.setAttribute(`aria-label`,r.library);let f=new Map;for(let a of n.projects){let o=i(``,()=>e.activate(a),`project-entry`+(a.id===n.activeId?` active`:``),a.title);a.id===n.activeId&&o.setAttribute(`aria-current`,`page`);let s=t(`span`,`project-lang`,a.language.toUpperCase()),c=[...a.title.trim().split(/[\s·|/]+/u)[0]||a.language.toUpperCase()].slice(0,3).join(``),l=(f.get(c.toLocaleLowerCase())??0)+1;f.set(c.toLocaleLowerCase(),l);let u=t(`span`,`project-short`,l===1?c:[...c].slice(0,2).join(``)+l);u.setAttribute(`aria-hidden`,`true`),o.append(s,t(`strong`,``,a.title),t(`small`,``,a.phrases.length+` `+r.phrases),u),d.append(o)}a.append(d,de(`≡`,r.examples,e.examples));let p=t(`div`,`sidebar-footer`),m=t(`a`,`text-link`,r.license);m.href=`LICENSE`,m.target=`_blank`,m.rel=`noopener`,p.append(t(`span`,`engine-state`,e.engine),t(`span`,`muted small`,r.privacy),m),a.append(p);for(let t of a.querySelectorAll(`.sidebar-action:not(.sidebar-toggle)`))t.disabled||=e.busy;for(let e of a.querySelectorAll(`.sidebar-action, .project-entry`))B(e,a);return a}var pe={i:[280,2250,2900],ɪ:[400,1950,2550],y:[300,1800,2300],e:[430,2050,2600],ɛ:[580,1800,2500],æ:[690,1700,2400],a:[750,1400,2500],ɐ:[650,1450,2450],ʌ:[640,1200,2400],ə:[500,1500,2450],ɜ:[520,1350,2400],ɑ:[720,1100,2450],ɒ:[600,950,2400],ɔ:[540,850,2400],o:[450,850,2400],ʊ:[420,1050,2250],u:[310,800,2250]},me={m:[250,1100,2100],n:[260,1500,2500],ɲ:[260,2e3,2700],ŋ:[260,1900,2300],l:[340,1250,2700],ɭ:[360,900,2600],ʎ:[290,2050,2800],r:[430,1350,1900],ɾ:[430,1450,2300],ɹ:[340,1150,1650],j:[290,2200,2950],w:[300,700,2200],β:[320,1e3,2250],ð:[320,1450,2550],ɣ:[320,1500,2300],ʝ:[290,2150,2900]},he={s:[4300,5e3],z:[4200,4900],ʃ:[2700,3500],ʒ:[2600,3400],ɕ:[3100,3900],f:[3300,4700],v:[3e3,4500],θ:[3900,4800],x:[1500,2900],h:[1400,2500]},ge={p:[900],b:[900],t:[3400],d:[3200],k:[1900],g:[1800],ɡ:[1800]},_e=new Set([`z`,`ʒ`,`v`,`b`,`d`,`g`,`ɡ`]);function V(e,t,n){let r={symbol:e,word:t,stressed:n};if(pe[e])return{...r,kind:`vowel`,formants:pe[e],length:n?1.7:1.15,voiced:!0};if(me[e])return{...r,kind:`sonorant`,formants:me[e],length:.85,voiced:!0};if(he[e])return{...r,kind:`fricative`,formants:he[e],length:1.05,voiced:_e.has(e)};if(ge[e])return{...r,kind:`stop`,formants:ge[e],length:.8,voiced:_e.has(e)}}function H(e){let t=[];return e.forEach((n,r)=>{let i=!1;for(let e of n.normalize(`NFD`)){let n=t.at(-1);if(e===`ˈ`)i=!0;else if(e===`ː`&&n)n.length*=1.4;else{let a=V(e,r,i);a?(t.push(a),a.kind===`vowel`&&(i=!1)):n?.word===r&&/[ʲʰʷ̯]/u.test(e)&&(n.symbol+=e)}}t.push({symbol:``,word:r,kind:`pause`,formants:[],length:r===e.length-1?3:.45,voiced:!1,stressed:!1})}),t}var U=120,W=5400,G=26,K=2.3,ve=84,ye=e=>e>900?.63:.5,be={light:[[0,205,236,210,0],[.18,190,230,200,.55],[.45,84,188,122,.85],[.72,11,122,71,.95],[.84,104,164,60,1],[1,246,211,74,1]],dark:[[0,20,60,42,0],[.18,20,78,53,.6],[.45,18,128,80,.85],[.75,74,196,125,.95],[1,250,224,120,1]]},q=e=>U*(1-Math.min(1,e/W)**.62);function xe(e){let t=new Uint8ClampedArray(1024);for(let n=0;n<256;n++){let r=n/255,i=Math.max(1,e.findIndex(e=>e[0]>=r)),a=e[i-1],o=e[i],s=(r-a[0])/(o[0]-a[0]);for(let e=0;e<3;e++)t[n*4+e]=a[e+1]+(o[e+1]-a[e+1])*s;t[n*4+3]=255*(a[4]+(o[4]-a[4])*s)}return t}function J(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Se(e,n){let r=H(e),i=[],a=0;for(let e of r)i.push(a),a+=Math.round(e.length*G);let o=t(`canvas`);o.width=a,o.height=U;let s=o.getContext(`2d`),c=s.createImageData(a,U),l=xe(be[n]);r.forEach((e,t)=>{let n=i[t],o=(i[t+1]??a)-n,s=r[t-1],u=r[t+1];for(let t=0;t<o;t++){let r=(t+.5)/o,i=n+t,d=r<.5?s:u,f=d?.voiced&&e.voiced&&d.formants.length===3&&e.formants.length===3?Math.max(0,Math.abs(r-.5)-.18)/.64:0,p=Math.min(1,Math.min(r,1-r)*7),m=.75+.25*Math.sin(Math.PI*r),h=e.voiced?.74+.26*Math.cos(i*Math.PI*2/4.5):1;for(let t=0;t<U;t++){let n=0;if(e.kind===`vowel`||e.kind===`sonorant`){let r=e.kind===`vowel`?e.stressed?1.12:.86:.55;e.formants.forEach((e,r)=>{let i=q(e+((d?.formants[r]??e)-e)*f),a=5.2+r*1.1;n+=[1,.82,.5][r]*Math.exp(-(((t-i)/a)**2))}),n*=r*m*h*(d?.voiced?1:p)}else if(e.kind===`fricative`){for(let r of e.formants)n+=.62*Math.exp(-(((t-q(r))/11)**2));n*=(.45+.75*J(i,t))*p,e.voiced&&(n+=.4*Math.exp(-(((t-q(220))/5)**2))*h)}else if(e.kind===`stop`&&r>.55){let a=Math.exp(-((r-.62)*9));n=(.25+.6*Math.exp(-(((t-q(e.formants[0]))/16)**2)))*a*(.5+.6*J(i,t))}else e.kind===`stop`&&e.voiced&&(n=.42*Math.exp(-(((t-q(200))/4)**2))*h);let o=Math.min(255,Math.max(0,Math.round(n*(.9+.16*J(t,i))*262)))*4,s=(t*a+i)*4;for(let e=0;e<4;e++)c.data[s+e]=l[o+e]}}}),s.putImageData(c,0,0);let u=[];return r.forEach((e,t)=>u[e.word]??=i[t]*K),{image:o,words:u,width:a*K,marks:r.flatMap((e,t)=>e.symbol?[{sound:e,x:(i[t]+e.length*G/2)*K}]:[])}}function Ce(e){let n=t(`canvas`,`spectrogram`);n.setAttribute(`aria-hidden`,`true`);let r=n.getContext(`2d`),i=matchMedia(`(prefers-reduced-motion: reduce)`),a,o=0,s=-1,c=0,l=0,u=!1,d=!1,f,p=()=>{let e=n.clientWidth,t=n.clientHeight;if(!a||!e)return;let i=Math.min(2,devicePixelRatio);(n.width!==Math.round(e*i)||n.height!==Math.round(t*i))&&(n.width=Math.round(e*i),n.height=Math.round(t*i)),r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t);let s=getComputedStyle(n),c=Math.round(e*ye(e)),l=t-46,u=c-o;for(;u>0;)u-=a.width;r.textAlign=`center`;for(let[n,i,o]of[[0,c,1],[c,e,.38]]){r.save(),r.beginPath(),r.rect(n,0,i-n,t),r.clip(),r.globalAlpha=o;for(let t=u;t<e;t+=a.width)r.drawImage(a.image,t,0,a.width,l);r.restore()}r.font=`21px 'Charis', serif`;for(let n=u;n<e;n+=a.width)for(let{x:i,sound:o}of a.marks){let a=n+i;a<-30||a>e+30||(r.fillStyle=a>c?s.getPropertyValue(`--muted`):s.getPropertyValue(`--ink`),r.fillText((o.stressed&&o.kind===`vowel`?`ˈ`:``)+o.symbol,a,t-16))}r.fillStyle=s.getPropertyValue(`--marker`),r.fillRect(c-1.5,0,3,t-40),r.beginPath(),r.arc(c,t-40,7,0,Math.PI*2),r.fill()},m=()=>{if(!a)return;let t=a.words.findLastIndex(e=>e<=o);t!==s&&e(s=t)},h=e=>{l=0,a&&f===void 0&&(o=(o+Math.min(60,e-c)/1e3*ve)%a.width),c=e,m(),p(),g()},g=()=>{l||!u||d||i.matches||document.hidden||(l=requestAnimationFrame(h))},_=()=>{m(),p(),g()};new IntersectionObserver(([e])=>{u=e?.isIntersecting??!1,c=performance.now(),u?_():(cancelAnimationFrame(l),l=0)}).observe(n),new ResizeObserver(p).observe(n),document.addEventListener(`visibilitychange`,()=>{c=performance.now(),g()}),i.addEventListener(`change`,g),document.fonts.load(`21px 'Charis'`).then(p),n.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button||(f=e.clientX,n.setPointerCapture(e.pointerId))}),n.addEventListener(`pointermove`,e=>{f!==void 0&&a&&(o=((o+f-e.clientX)%a.width+a.width)%a.width,f=e.clientX,_())});for(let e of[`pointerup`,`pointercancel`])n.addEventListener(e,()=>f=void 0);return{element:n,show(e,t){a=Se(e,t),o=Math.min(o,a.width-1),s=-1,_()},toggle(){return d=!d,c=performance.now(),d?(cancelAnimationFrame(l),l=0):g(),d},seek(e){o=a?.words[e]??0,_()}}}var we={en:{title:`Sound first, then record`,story:`Paste a script and see how every word sounds in Spanish, English or Russian. Then rehearse it phrase by phrase, pauses included.`,create:`Paste your text`,rehearse:`Rehearse the example`,hint:`Press a word to hear it`,pause:`Pause the movement`,resume:`Resume the movement`,skip:`Skip to your scripts`,language:`Language of the phrase`},ru:{title:`Сначала звук, потом запись`,story:`Вставьте текст и посмотрите, как звучит каждое слово на испанском, английском или русском. Потом отрепетируйте его по фразам, вместе с паузами.`,create:`Вставить свой текст`,rehearse:`Репетировать на примере`,hint:`Нажмите на слово, чтобы услышать его`,pause:`Остановить движение`,resume:`Продолжить движение`,skip:`Перейти к текстам`,language:`Язык фразы`},es:{title:`Primero el sonido, luego la grabación`,story:`Pega un guion y mira cómo suena cada palabra en español, inglés o ruso. Después ensáyalo frase por frase, con sus pausas.`,create:`Pegar tu texto`,rehearse:`Ensayar con el ejemplo`,hint:`Pulsa una palabra para oírla`,pause:`Detener el movimiento`,resume:`Reanudar el movimiento`,skip:`Ir a tus guiones`,language:`Idioma de la frase`}},Te={es:{name:`Español`,dialect:`es-ES`},en:{name:`English`,dialect:`en-GB`},ru:{name:`Русский`,dialect:`ru-RU`}},Ee=3;function De(e){let n=t(`section`,`landing`);n.setAttribute(`aria-labelledby`,`landing-title`);let r=t(`h1`,`landing-title`);r.id=`landing-title`;let a=t(`p`,`landing-story`),o=i(``,e.create,`button primary`),s=i(``,e.rehearse,`button`),c=t(`div`,`landing-actions`);c.append(o,s);let l=t(`div`,`landing-text`);l.append(r,a,c);let u=t(`div`,`landing-languages`);u.setAttribute(`role`,`group`);let d=t(`p`,`landing-phrase`),f=t(`p`,`landing-hint`),p=t(`div`,`landing-demo`),m=we.en,h=!1,g=i(``,()=>{h=b.toggle(),_()},`landing-motion`),_=()=>{g.textContent=h?m.resume:m.pause,g.setAttribute(`aria-label`,g.textContent)},v=t(`div`,`landing-foot`);v.append(f,g),p.append(u,d,v);let y=i(``,e.skip,`landing-skip`),b=Ce(e=>{[...d.children].forEach((t,n)=>t.classList.toggle(`is-read`,n===e))}),x=t(`div`,`landing-inner`);x.append(l,p),n.append(y,b.element,x);let C=matchMedia(`(prefers-color-scheme: dark)`),w=`es`,T=`system`,E=``,O=()=>{let n=T===`dark`||T===`system`&&C.matches,r=w+n;if(r===E)return;E=r;let{dialect:a}=Te[w],o=D(S(e.example,e.example.phrases[Ee],w))??[];d.lang=w,d.replaceChildren(...o.map(({word:n,ipa:r},o)=>{let s=i(``,()=>{b.seek(o),e.speak(n,w,a)},`landing-word`,n),c=t(`span`,`landing-ipa`,r.replace(/[[\]]/g,``));return c.lang=`und-fonipa`,s.append(c,t(`span`,``,n)),s}));for(let e of u.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.language===w));b.show(o.map(({ipa:e})=>e),n?`dark`:`light`)};for(let e of Object.keys(Te)){let t=i(Te[e].name,()=>{w=e,O(),b.seek(0)},`landing-language`);t.dataset.language=e,t.lang=e,u.append(t)}return C.addEventListener(`change`,O),{element:n,update(e,t){m=we[e],_(),r.textContent=m.title,a.textContent=m.story;for(let[e,t]of[[y,m.skip],[o,m.create],[s,m.rehearse]])e.textContent=t,e.setAttribute(`aria-label`,t);f.textContent=m.hint,u.setAttribute(`aria-label`,m.language),T=t,O()}}}var Oe=`# Design: a voice you can see

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://d9911.github.io/TextIPA/

## Idea

A calm, clean product page with one living thing in it: a spectrogram of a real phrase that runs along the bottom of the first screen from edge to edge. A butter-yellow playhead stands still, the sounds pass under it, and the word that is being read is marked in the card above with the same yellow, like a highlighter on a script. Replace speech with the raw material of your own subject: the picture must be made from real content, not from decoration.

## Colours

| Name    | Light     | Dark      | Use                                        |
| ------- | --------- | --------- | ------------------------------------------ |
| page    | \`#f6f9f3\` | \`#0d1813\` | background                                 |
| surface | \`#ffffff\` | \`#15231c\` | cards, fields                              |
| ink     | \`#12241a\` | \`#eef4ec\` | text                                       |
| muted   | \`#55685c\` | \`#a5b8ab\` | secondary text                             |
| line    | \`#d8e2d6\` | \`#2c4036\` | borders                                    |
| green   | \`#0b6b3f\` | \`#8fdcae\` | the only brand colour: buttons, links, IPA |
| marker  | \`#f6d34a\` | \`#f6d34a\` | only for "being read now"                  |

The spectrogram goes from transparent mint through green to the marker yellow at the loudest points. The part after the playhead has 38% opacity.

## Typography

- Yeseva One for the page title, script titles and dialog titles. It is round and cheerful and has Latin and Cyrillic.
- Onest for everything else, 400 to 650.
- Charis for phonetic signs only.
- Title \`clamp(2.6rem, 5.6vw, 5rem)\`, line height 1.02. Body 1.125rem. The smallest text is 12px. Sentence case, no capitals for labels.

## Layout

- First screen: the title, a short story and two buttons on the left; a white card with the live phrase on the right; the spectrogram under both, 300px high, with the sound signs along its lower edge.
- Content is up to 1320px wide, the spectrogram is as wide as the window.
- Below: the working tool itself, not a list of features.
- Corners: 10px for controls, 16px for cards. One thin border, one soft shadow.

## Motion

- The spectrogram moves at 84px a second, stops off the screen, can be dragged and has a visible pause button. Reduced motion shows a still picture.
- Pressing a word moves the picture to it and reads it aloud. Nothing else moves by itself.

## Accessibility

- Text contrast of at least 4.5:1 in both themes, targets of 44px, visible focus.
- The picture is hidden from assistive technology, because the same phrase is written in the card.
`;async function ke(){try{return await navigator.clipboard.writeText(Oe),!0}catch{return!1}}var Ae=2026,je=600;function Me(e){let n=t(`span`,`footer-icon`),r=t(`img`);r.src=`src/public/favicon.svg`,r.alt=``,r.width=40,r.height=40,r.draggable=!1;let i=-1/0;return n.addEventListener(`click`,({timeStamp:t})=>{let n=t-i<je;i=n?-1/0:t,n&&e()}),n.append(r),n}function Ne(e,n,r,a){let o=t(`footer`,`footer`),s=t(`span`,n?`failure`:``,n?e.unsaved:e.saved);s.id=`save-status`;let c=Math.max(Ae,new Date().getFullYear()),l=t(`div`,`footer-brand`),u=t(`a`,`text-link`,`Denis Gutsuliak`);u.href=`https://d9911.org/`;let d=t(`small`,`copyright`,`© ${c===Ae?Ae:`${Ae}–${c}`} `);d.append(u),l.append(t(`span`,``,e.about),d);let f=t(`div`,`footer-tools`),p=t(`a`,`text-link`,e.license);p.href=`LICENSE`,p.target=`_blank`,p.rel=`noopener`;let m=t(`a`,`text-link`,`GitHub`);return m.href=`https://github.com/d9911/TextIPA`,f.append(s,i(e.guide,r,`text-button`),p,m),o.append(l,Me(a),f),o}var Pe;function Fe(e){let n=t(`nav`,`page-scroll-controls`);n.setAttribute(`aria-label`,e.pageNavigation);let r=e=>window.scrollTo({top:e?Math.max(0,document.documentElement.scrollHeight-innerHeight):0,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}),a=i(`↑`,()=>r(!1),`page-scroll-button`,e.scrollTop),o=i(`↓`,()=>r(!0),`page-scroll-button`,e.scrollBottom);return n.append(a,o),B(a,n,{placement:`below`}),B(o,n,{placement:`below`}),n}function Ie(e){Pe?.();let[t,n]=Array.from(e.querySelectorAll(`.page-scroll-button`)),r=0,i=()=>{r=0;let i=Math.max(0,document.documentElement.scrollHeight-innerHeight),a=document.documentElement.scrollTop;e.hidden=i<=4,t.disabled=a<=4,n.disabled=a>=i-4},a=()=>{r||=requestAnimationFrame(i)},o=new ResizeObserver(a);o.observe(document.body),window.addEventListener(`scroll`,a,{passive:!0}),window.addEventListener(`resize`,a,{passive:!0}),i(),Pe=()=>{cancelAnimationFrame(r),o.disconnect(),window.removeEventListener(`scroll`,a),window.removeEventListener(`resize`,a)}}function Le(e,n,r,i){let a=t(`p`,`reader-text`,e.text||i.noTranslation);a.lang=n;let o=r===`above`?D(e):void 0;if(o){a.classList.add(`annotated-text`),a.replaceChildren();let n=0;for(let r of w(e.text)){if(!r.word){a.append(document.createTextNode(r.text));continue}let e=t(`ruby`,`ipa-word`),i=t(`span`,`word-text`,r.text),s=t(`rt`,``,o[n++].ipa);s.lang=`und-fonipa`,e.append(i,s),a.append(e)}return[a]}let s=t(`p`,`reader-ipa`,e.ipa||i.blankIpa);return s.lang=`und-fonipa`,r===`above`&&e.ipa?[a,s,t(`p`,`word-ipa-note`,i.wordIpaMissing)]:[a,s]}function Re(e,n){if(!e?.trim())return;let r=t(`aside`,`stage-direction`);return r.append(t(`span`,`stage-direction-label`,n.stageDirection),t(`p`,``,`{`+e.trim()+`}`)),r}function ze(e,n){let{project:r,phrase:a,copy:o,playing:s,voiceSpeaking:c,focusMode:l}=n,u=r.phrases.indexOf(a)+1,d=b(r),f=t(`div`,`reader-heading`);f.append(t(`span`,`eyebrow`,o.selected+` · `+String(u).padStart(2,`0`)+`/`+r.phrases.length),t(`span`,`pause-badge`,a.pauseMs/1e3+` `+o.seconds)),f.append(t(`span`,`reader-current-language`,o.readingLanguage+`: `+v(d,n.locale))),f.querySelector(`.pause-badge`)?.setAttribute(`aria-label`,o.pauses+`: `+a.pauseMs/1e3+` `+o.seconds);let p=t(`div`,`reader-content`);if(y(r).length>1&&n.showTranslation){let e=y(r);p.classList.add(`reader-language-columns`),p.style.setProperty(`--language-columns`,String(e.length));for(let i of e){let e=S(r,a,i),s=t(`div`,i===r.language?`reader-language-column`:`reader-language-column reader-translation`);s.append(t(`span`,`eyebrow`,v(i,n.locale)),...Le(e,i,n.ipaDisplay,o)),p.append(s)}}else if(p.append(...Le(S(r,a,d),d,n.ipaDisplay,o)),n.showTranslation){let e=t(`div`,`reader-translation`);e.append(t(`span`,`eyebrow`,o.translation));let n=t(`p`,``,a.translation?.trim()||o.noTranslation);a.translation?.trim()&&r.translationLanguage&&(n.lang=r.translationLanguage),e.append(n),p.append(e)}let m=Re(S(r,a,d).stageDirection??a.stageDirection,o);m&&p.prepend(m);let h=t(`div`,`reader-controls`),g=i(`⇤`,()=>n.jump(`first`),`icon-button`,o.first),_=i(`⇥`,()=>n.jump(`last`),`icon-button`,o.last);g.disabled=u===1,_.disabled=u===r.phrases.length;let x=i(s?o.stop:o.start,n.timer,`button primary`);x.setAttribute(`aria-pressed`,String(s)),h.append(g,i(`←`,()=>n.move(-1),`icon-button`,o.previous),x,i(`→`,()=>n.move(1),`icon-button`,o.next),_,i(c?o.stopVoice:o.listen,n.listen),i(l?o.exitFocus:o.focus,n.focus));let C=t(`div`,`rehearsal-clock`),w=t(`span`,``,((n.timerRemaining??n.timerTotal)/1e3).toFixed(1)+` `+o.seconds);w.id=`timer-countdown`;let T=t(`progress`);T.id=`timer-progress`,T.max=n.timerTotal,T.value=s||n.timerPaused?n.timerRemaining??n.timerTotal:n.timerTotal,T.setAttribute(`aria-label`,o.timerRemaining),C.append(t(`span`,``,s?o.timerRemaining:o.timerReady),w,T),n.paceControl.classList.add(`reader-pace`);for(let e of p.querySelectorAll(`.reader-ipa`))e.textContent===o.blankIpa&&e.remove();e.append(f,p,C,h,n.paceControl,t(`p`,`timer-note`,o.timerNote),t(`p`,`voice-note`,o.voiceInfo));for(let t of h.querySelectorAll(`button`)){let n=t.getAttribute(`aria-label`);B(t,e,{placement:`below`,text:n===o.focus||n===o.exitFocus?o.focusInfo:n===o.listen?o.voiceInfo:void 0})}}function Y(e=document){for(let t of e.querySelectorAll(`.phrase-text, .phrase-ipa, .phrase-translation`))t.style.height=`auto`,t.style.height=t.scrollHeight+4+`px`}var Be;function Ve(e){if(Be?.disconnect(),!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&`IntersectionObserver`in window){Be=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add(`revealed`),Be?.unobserve(t.target))},{threshold:.03});for(let t of e.querySelectorAll(`.phrase-row`))t.classList.add(`reveal-ready`),Be.observe(t)}}function He(e,n){let{project:r,rows:o,focusedId:s,busy:c,copy:l}=n,u=new Map(r.phrases.map((e,t)=>[e.id,t+1])),d=null;for(let f of o){f.block&&f.block!==d&&(e.append(t(`h3`,`block-heading`,f.block)),d=f.block);let o=t(`article`,`phrase-row`+(f.id===s?` selected`:``));o.dataset.id=f.id;let p=i(String(u.get(f.id)).padStart(2,`0`),()=>n.select(f),`phrase-number`,l.selected+`: `+f.text);o.append(p);let m=t(`div`,`phrase-columns`),h=t(`textarea`,`phrase-text`);h.value=f.text,h.lang=r.language,h.rows=Math.max(2,Math.ceil(f.text.length/60)),h.maxLength=1500,h.disabled=c,h.setAttribute(`aria-label`,l.original+` `+u.get(f.id));let g=t(`textarea`,`phrase-ipa`);g.value=f.ipa,g.rows=h.rows,g.maxLength=5e3,g.disabled=c,g.placeholder=l.blankIpa,g.setAttribute(`aria-label`,l.ipa+` `+u.get(f.id));let _=t(`span`,`ipa-status`,f.ipaStatus===`reviewed`?l.reviewed:l.draft),b=t(`input`);b.type=`checkbox`,b.checked=f.ipaStatus===`reviewed`,b.disabled=c||!f.ipa,h.addEventListener(`focus`,n.checkpoint),h.addEventListener(`input`,()=>{f.text=h.value,delete f.wordIpa,Y(o),f.ipa=``,f.ipaStatus=`empty`,f.done=!1,A.checked=!1,g.value=``,b.checked=!1,b.disabled=!0,_.textContent=l.draft,n.changed(),n.focused()===f.id&&n.reader()}),g.addEventListener(`focus`,n.checkpoint),g.addEventListener(`input`,()=>{f.ipa=g.value,delete f.wordIpa,Y(o),f.ipaStatus=g.value.trim()?`draft`:`empty`,b.checked=!1,b.disabled=!g.value.trim(),_.textContent=l.draft,n.changed(),n.focused()===f.id&&n.reader()}),b.addEventListener(`change`,()=>{n.checkpoint(),f.ipaStatus=b.checked?`reviewed`:`draft`,_.textContent=b.checked?l.reviewed:l.draft,n.changed()});let x=t(`div`,`phrase-cell`);x.append(h);let C=t(`div`,`phrase-cell`);C.append(g,_),m.append(x,C);let w=n.focusMode&&n.ipaDisplay===`above`,T=(e,r,i)=>{if(!w)return;e.classList.add(`word-preview-cell`);let a=t(`div`,`phrase-word-preview`);a.append(...Le(r,i,n.ipaDisplay,l)),e.prepend(a)},E=(e,i,o)=>{let s=t(`textarea`,`stage-direction-input`);s.value=i.stageDirection??``,s.rows=2,s.maxLength=3e3,s.disabled=c,s.lang=o,s.placeholder=l.stageDirectionPlaceholder,s.addEventListener(`focus`,n.checkpoint),s.addEventListener(`input`,()=>{i.stageDirection=s.value,o!==r.language&&(f.translations??={},f.translations[o]=i),n.changed(),n.focused()===f.id&&n.reader()});let d=a(l.stageDirection+` · `+v(o,n.locale)+` `+u.get(f.id),s,`stage-direction-field`);if(e.append(d),n.focusMode){d.hidden=!0;let t=Re(i.stageDirection,l);t&&e.prepend(t)}};if(E(x,f,r.language),T(x,f,r.language),w&&!(n.showTranslation&&r.columnLanguages)&&(C.hidden=!0,m.classList.add(`inline-reading-columns`)),n.showTranslation&&r.columnLanguages){let e=y(r);m.classList.add(`phrase-language-columns`),m.style.setProperty(`--language-columns`,String(e.length)),x.prepend(t(`span`,`field-label`,v(r.language,n.locale))),x.append(g,_),C.remove();for(let i of e.filter(e=>e!==r.language)){let e=S(r,f,i),a=t(`div`,`phrase-cell`),s=t(`textarea`,`phrase-text phrase-version-text`);s.value=e.text,s.lang=i,s.rows=2,s.maxLength=3e3,s.disabled=c,s.setAttribute(`aria-label`,v(i,n.locale)+` `+u.get(f.id));let d=t(`textarea`,`phrase-ipa`);d.value=e.ipa,d.rows=2,d.placeholder=l.blankIpa,d.maxLength=5e3,d.disabled=c,d.setAttribute(`aria-label`,l.ipa+` · `+v(i,n.locale)+` `+u.get(f.id));for(let e of[s,d])e.addEventListener(`focus`,n.checkpoint);s.addEventListener(`input`,()=>{f.translations??={},f.translations[i]=e,e.text=s.value,delete e.wordIpa,e.ipa=``,e.ipaStatus=`empty`,d.value=``,i===r.translationLanguage&&(f.translation=e.text),Y(o),n.changed(),n.focused()===f.id&&n.reader()}),d.addEventListener(`input`,()=>{f.translations??={},f.translations[i]=e,e.ipa=d.value,delete e.wordIpa,e.ipaStatus=e.ipa.trim()?`draft`:`empty`,Y(o),n.changed(),n.focused()===f.id&&n.reader()}),a.append(t(`span`,`field-label`,v(i,n.locale)),s,d),E(a,e,i),T(a,e,i),m.append(a)}}else if(n.showTranslation){let e=t(`textarea`,`phrase-translation`);e.value=f.translation??``,e.placeholder=l.noTranslation,e.rows=1,e.maxLength=3e3,e.disabled=c,e.setAttribute(`aria-label`,l.translation+` `+u.get(f.id)),r.translationLanguage&&(e.lang=r.translationLanguage),e.addEventListener(`focus`,n.checkpoint),e.addEventListener(`input`,()=>{f.translation=e.value,Y(o),n.changed(),n.focused()===f.id&&n.reader()}),m.append(a(l.translation+` `+u.get(f.id),e,`translation-field`))}o.append(m);let D=t(`div`,`phrase-meta`),O=t(`input`);O.type=`number`,O.min=`0`,O.max=`10`,O.step=`.1`,O.value=String(f.pauseMs/1e3),O.disabled=c,O.addEventListener(`change`,()=>{let e=Number(O.value);Number.isFinite(e)&&e>=0&&e<=10?(n.checkpoint(),f.pauseMs=Math.round(e*1e3),n.changed(),n.reader()):O.value=String(f.pauseMs/1e3)});let k=t(`input`,`notes`);k.value=f.note,k.maxLength=3e3,k.placeholder=l.notesPlaceholder,k.disabled=c,k.setAttribute(`aria-label`,l.notes),k.addEventListener(`focus`,n.checkpoint),k.addEventListener(`input`,()=>{f.note=k.value,n.changed()});let A=t(`input`);A.type=`checkbox`,A.checked=f.done,A.disabled=c,A.addEventListener(`change`,()=>{n.checkpoint(),f.done=A.checked,n.changed()});let j=i(`×`,()=>n.remove(f),`icon-button subdued`,l.remove);B(j,o,{text:l.removePhraseHint,placement:`below`}),j.disabled=c||r.phrases.length===1,D.append(a(l.pauses+` (`+l.seconds+`)`,O,`inline-field`),a(l.checked,b,`check-field`),a(l.done,A,`check-field`),k,j),o.append(D),e.append(o)}Y(e),Ve(e)}var Ue,We;function Ge(e){We?.disconnect(),document.body.classList.remove(`footer-visible`),We=new IntersectionObserver(([e])=>{if(!e)return;document.body.classList.toggle(`footer-visible`,e.isIntersecting);let t=document.querySelector(`.sidebar-footer`);t&&(t.inert=e.isIntersecting)}),We.observe(e)}function Ke(e,t){document.documentElement.style.setProperty(`--stage-direction-color`,e.stageDirectionColor),document.body.classList.toggle(`header-sticky`,e.headerSticky),document.body.classList.toggle(`sidebar-collapsed`,e.sidebarCollapsed);for(let t of[`headerSticky`,`sidebarCollapsed`,`scrollToPhrase`,`showTranslation`]){let n=document.querySelector(`[data-preference="${t}"]`);n&&(n.checked=e[t])}let n=document.querySelector(`.sidebar-toggle`),r=e.sidebarCollapsed?t.expandSidebar:t.collapseSidebar;n?.setAttribute(`aria-expanded`,String(!e.sidebarCollapsed)),n?.setAttribute(`aria-label`,r),document.querySelector(`.sidebar-heading-label`)?.setAttribute(`aria-expanded`,String(!e.sidebarCollapsed)),n&&(n.querySelector(`.sidebar-label`).textContent=r)}function qe(e){Ue?.disconnect();let t=()=>document.documentElement.style.setProperty(`--header-height`,e.offsetHeight+`px`);t(),Ue=new ResizeObserver(t),Ue.observe(e)}var Je=`{
  "id": "hello-three-languages",
  "title": "Hello · ES / EN / RU",
  "language": "es",
  "dialect": "es-ES",
  "columnLanguages": [
    "es",
    "en",
    "ru"
  ],
  "updatedAt": "2026-10-07T15:00:00.000Z",
  "phrases": [
    {
      "id": "hello-1",
      "block": "Greeting",
      "text": "Hola.",
      "ipa": "[ˈola]",
      "ipaStatus": "draft",
      "wordIpa": [
        {
          "word": "Hola.",
          "ipa": "[ˈola]"
        }
      ],
      "pauseMs": 1000,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "Hello.",
          "ipa": "[həˈləʊ]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Hello.",
              "ipa": "[həˈləʊ]"
            }
          ]
        },
        "ru": {
          "text": "Привет.",
          "ipa": "",
          "ipaStatus": "empty"
        }
      }
    }
  ]
}
`,Ye=`{
  "id": "kolobok-es-ru",
  "title": "Колобок · ES / EN / RU",
  "language": "es",
  "dialect": "es-ES",
  "translationLanguage": "ru",
  "updatedAt": "2026-10-07T15:00:00.000Z",
  "phrases": [
    {
      "id": "kolobok-1",
      "block": "Колобок · короткий пересказ",
      "text": "Érase una vez un anciano y una anciana que vivían en una casita junto al bosque.",
      "translation": "Жили-были старик со старухой в маленьком домике у леса.",
      "ipa": "[ˈeɾase ˈuna ˈβeθ ˈun anˈθjano i ˈuna anˈθjana ke βiˈβian en ˈuna kaˈsita ˈxunto al ˈβoske]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "Once upon a time, an old man and an old woman lived in a little house beside the forest.",
          "ipa": "[wˈʌns əpˌɒn ɐ tˈaɪm ɐn ˈəʊld mˈan and ɐn ˈəʊld wˈʊmən lˈɪvd ɪn ɐ lˈɪtəl hˈaʊs bɪsˌaɪd ðə fˈɒɹɪst]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Once",
              "ipa": "[wˈʌns]"
            },
            {
              "word": "upon",
              "ipa": "[əpˈɒn]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "time,",
              "ipa": "[tˈaɪm]"
            },
            {
              "word": "an",
              "ipa": "[ˈan]"
            },
            {
              "word": "old",
              "ipa": "[ˈəʊld]"
            },
            {
              "word": "man",
              "ipa": "[mˈan]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "an",
              "ipa": "[ˈan]"
            },
            {
              "word": "old",
              "ipa": "[ˈəʊld]"
            },
            {
              "word": "woman",
              "ipa": "[wˈʊmən]"
            },
            {
              "word": "lived",
              "ipa": "[lˈɪvd]"
            },
            {
              "word": "in",
              "ipa": "[ˈɪn]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "little",
              "ipa": "[lˈɪtəl]"
            },
            {
              "word": "house",
              "ipa": "[hˈaʊs]"
            },
            {
              "word": "beside",
              "ipa": "[bɪsˈaɪd]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "forest.",
              "ipa": "[fˈɒɹɪst]"
            }
          ]
        },
        "ru": {
          "text": "Жили-были старик со старухой в маленьком домике у леса.",
          "ipa": "[ʒˈyɭʲɪbˌyɭʲɪ starʲˈik sˈo starˈuxʌj v mˈɑɭʲinkʌm dˈomʲikʲi u ɭʲˈesa]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Жили-были",
              "ipa": "[ʒˈyɭʲɪbˌyɭʲɪ]"
            },
            {
              "word": "старик",
              "ipa": "[starʲˈik]"
            },
            {
              "word": "со",
              "ipa": "[sˈo]"
            },
            {
              "word": "старухой",
              "ipa": "[starˈuxʌj]"
            },
            {
              "word": "в",
              "ipa": "[vˈɛ]"
            },
            {
              "word": "маленьком",
              "ipa": "[mˈɑɭʲinkʌm]"
            },
            {
              "word": "домике",
              "ipa": "[dˈomʲikʲi]"
            },
            {
              "word": "у",
              "ipa": "[ˈu]"
            },
            {
              "word": "леса.",
              "ipa": "[ɭʲˈesa]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Érase",
          "ipa": "[ˈeɾase]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "vez",
          "ipa": "[ˈbeθ]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "anciano",
          "ipa": "[anˈθjano]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "anciana",
          "ipa": "[anˈθjana]"
        },
        {
          "word": "que",
          "ipa": "[ˈke]"
        },
        {
          "word": "vivían",
          "ipa": "[biˈβian]"
        },
        {
          "word": "en",
          "ipa": "[ˈen]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "casita",
          "ipa": "[kaˈsita]"
        },
        {
          "word": "junto",
          "ipa": "[ˈxunto]"
        },
        {
          "word": "al",
          "ipa": "[ˈal]"
        },
        {
          "word": "bosque.",
          "ipa": "[ˈboske]"
        }
      ]
    },
    {
      "id": "kolobok-2",
      "block": "Колобок · короткий пересказ",
      "text": "Un día, la anciana reunió un poco de harina y preparó un pan redondo llamado Kolobok.",
      "translation": "Однажды старуха собрала немного муки и испекла круглый хлебец — Колобок.",
      "ipa": "[ˈun ˈdia la anˈθjana reu̯ˈnjo ˈum ˈpoko ðe aˈɾina i pɾepaˈɾo ˈum ˈpan reˈðondo ʝaˈmaðo koloˈβok]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "One day, the old woman gathered a little flour and baked a round loaf called Kolobok.",
          "ipa": "[wˈɒn dˈeɪ ðɪ ˈəʊld wˈʊmən ɡˈaðəd ɐ lˈɪtəl flˈaʊə and bˈeɪkt ɐ ɹˈaʊnd lˈəʊf kˈɔːld kˈɒləbˌɒk]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "One",
              "ipa": "[wˈɒn]"
            },
            {
              "word": "day,",
              "ipa": "[dˈeɪ]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "old",
              "ipa": "[ˈəʊld]"
            },
            {
              "word": "woman",
              "ipa": "[wˈʊmən]"
            },
            {
              "word": "gathered",
              "ipa": "[ɡˈaðəd]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "little",
              "ipa": "[lˈɪtəl]"
            },
            {
              "word": "flour",
              "ipa": "[flˈaʊə]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "baked",
              "ipa": "[bˈeɪkt]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "round",
              "ipa": "[ɹˈaʊnd]"
            },
            {
              "word": "loaf",
              "ipa": "[lˈəʊf]"
            },
            {
              "word": "called",
              "ipa": "[kˈɔːld]"
            },
            {
              "word": "Kolobok.",
              "ipa": "[kˈɒləbˌɒk]"
            }
          ]
        },
        "ru": {
          "text": "Однажды старуха собрала немного муки и испекла круглый хлебец — Колобок.",
          "ipa": "[ʌdnˈɑʒdy starˈuxa sʌbraɭˈɑ nʲimnˈoɡʌ mˈukʲɪ ɪ ɪspʲikɭˈɑ krˈuɡɭyj xɭʲˈebʲits kʌɭʌbˈok]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Однажды",
              "ipa": "[ʌdnˈɑʒdy]"
            },
            {
              "word": "старуха",
              "ipa": "[starˈuxa]"
            },
            {
              "word": "собрала",
              "ipa": "[sʌbraɭˈɑ]"
            },
            {
              "word": "немного",
              "ipa": "[nʲimnˈoɡʌ]"
            },
            {
              "word": "муки",
              "ipa": "[mˈukʲɪ]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "испекла",
              "ipa": "[ɪspʲikɭˈɑ]"
            },
            {
              "word": "круглый",
              "ipa": "[krˈuɡɭyj]"
            },
            {
              "word": "хлебец",
              "ipa": "[xɭʲˈebʲits]"
            },
            {
              "word": "Колобок.",
              "ipa": "[kʌɭʌbˈok]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Un",
          "ipa": "[ˈun]"
        },
        {
          "word": "día,",
          "ipa": "[ˈdia]"
        },
        {
          "word": "la",
          "ipa": "[ˈla]"
        },
        {
          "word": "anciana",
          "ipa": "[anˈθjana]"
        },
        {
          "word": "reunió",
          "ipa": "[reu̯ˈnjo]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "poco",
          "ipa": "[ˈpoko]"
        },
        {
          "word": "de",
          "ipa": "[ˈde]"
        },
        {
          "word": "harina",
          "ipa": "[aˈɾina]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "preparó",
          "ipa": "[pɾepaˈɾo]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "pan",
          "ipa": "[ˈpan]"
        },
        {
          "word": "redondo",
          "ipa": "[reˈðondo]"
        },
        {
          "word": "llamado",
          "ipa": "[ʝaˈmaðo]"
        },
        {
          "word": "Kolobok.",
          "ipa": "[koloˈβok]"
        }
      ]
    },
    {
      "id": "kolobok-3",
      "block": "Колобок · короткий пересказ",
      "text": "Lo dejó en la ventana para que se enfriara, pero Kolobok saltó al camino.",
      "translation": "Она положила его на окно остывать, но Колобок прыгнул на дорожку.",
      "ipa": "[lo ðeˈxo en la βenˈtana paɾa ke se emfɾiˈaɾa peɾo koloˈβok salˈto al kaˈmino]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "She left it on the windowsill to cool, but Kolobok jumped onto the path.",
          "ipa": "[ʃiː lˈɛft ɪt ɒnðə wˈɪndəʊsˌɪl tə kˈuːl bˌʌt kˈɒləbˌɒk dʒˈʌmpt ˌɒntʊ ðə pˈaθ]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "She",
              "ipa": "[ʃˈiː]"
            },
            {
              "word": "left",
              "ipa": "[lˈɛft]"
            },
            {
              "word": "it",
              "ipa": "[ˈɪt]"
            },
            {
              "word": "on",
              "ipa": "[ˈɒn]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "windowsill",
              "ipa": "[wˈɪndəʊsˌɪl]"
            },
            {
              "word": "to",
              "ipa": "[tˈuː]"
            },
            {
              "word": "cool,",
              "ipa": "[kˈuːl]"
            },
            {
              "word": "but",
              "ipa": "[bˈʌt]"
            },
            {
              "word": "Kolobok",
              "ipa": "[kˈɒləbˌɒk]"
            },
            {
              "word": "jumped",
              "ipa": "[dʒˈʌmpt]"
            },
            {
              "word": "onto",
              "ipa": "[ˈɒntʊ]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "path.",
              "ipa": "[pˈaθ]"
            }
          ]
        },
        "ru": {
          "text": "Она положила его на окно остывать, но Колобок прыгнул на дорожку.",
          "ipa": "[ʌnˈɑ pʌɭʌʒˈyɭa jɪvˈo nə ʌknˈo ʌstyvˈɑtʲ no kʌɭʌbˈok prˈyɡnuɭ nə dʌrˈoʃku]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Она",
              "ipa": "[ʌnˈɑ]"
            },
            {
              "word": "положила",
              "ipa": "[pʌɭʌʒˈyɭa]"
            },
            {
              "word": "его",
              "ipa": "[jɪvˈo]"
            },
            {
              "word": "на",
              "ipa": "[nˈɑ]"
            },
            {
              "word": "окно",
              "ipa": "[ʌknˈo]"
            },
            {
              "word": "остывать,",
              "ipa": "[ʌstyvˈɑtʲ]"
            },
            {
              "word": "но",
              "ipa": "[nˈo]"
            },
            {
              "word": "Колобок",
              "ipa": "[kʌɭʌbˈok]"
            },
            {
              "word": "прыгнул",
              "ipa": "[prˈyɡnuɭ]"
            },
            {
              "word": "на",
              "ipa": "[nˈɑ]"
            },
            {
              "word": "дорожку.",
              "ipa": "[dʌrˈoʃku]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Lo",
          "ipa": "[ˈlo]"
        },
        {
          "word": "dejó",
          "ipa": "[deˈxo]"
        },
        {
          "word": "en",
          "ipa": "[ˈen]"
        },
        {
          "word": "la",
          "ipa": "[ˈla]"
        },
        {
          "word": "ventana",
          "ipa": "[benˈtana]"
        },
        {
          "word": "para",
          "ipa": "[ˈpaɾa]"
        },
        {
          "word": "que",
          "ipa": "[ˈke]"
        },
        {
          "word": "se",
          "ipa": "[ˈse]"
        },
        {
          "word": "enfriara,",
          "ipa": "[emfɾiˈaɾa]"
        },
        {
          "word": "pero",
          "ipa": "[ˈpeɾo]"
        },
        {
          "word": "Kolobok",
          "ipa": "[koloˈβok]"
        },
        {
          "word": "saltó",
          "ipa": "[salˈto]"
        },
        {
          "word": "al",
          "ipa": "[ˈal]"
        },
        {
          "word": "camino.",
          "ipa": "[kaˈmino]"
        }
      ]
    },
    {
      "id": "kolobok-4",
      "block": "Колобок · короткий пересказ",
      "text": "Rodó entre los árboles y se encontró con una liebre.",
      "translation": "Он покатился между деревьями и встретил зайца.",
      "ipa": "[roˈðo entɾe los ˈaɾβoles i se enkonˈtɾo kon ˈuna liˈeβɾe]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "He rolled between the trees and met a hare.",
          "ipa": "[hiː ɹˈəʊld bɪtwˌiːn ðə tɹˈiːz and mˈɛt ɐ hˈeə]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "He",
              "ipa": "[hˈiː]"
            },
            {
              "word": "rolled",
              "ipa": "[ɹˈəʊld]"
            },
            {
              "word": "between",
              "ipa": "[bɪtwˈiːn]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "trees",
              "ipa": "[tɹˈiːz]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "met",
              "ipa": "[mˈɛt]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "hare.",
              "ipa": "[hˈeə]"
            }
          ]
        },
        "ru": {
          "text": "Он покатился между деревьями и встретил зайца.",
          "ipa": "[ˈon pʌkatʲˈiɭsʲʌ mʲˈeʒdu dʲirʲˈevjjamʲɪ ɪ fstrʲˈetʲiɭ zˈɑjtsa]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Он",
              "ipa": "[ˈon]"
            },
            {
              "word": "покатился",
              "ipa": "[pʌkatʲˈiɭsʲʌ]"
            },
            {
              "word": "между",
              "ipa": "[mʲˈeʒdu]"
            },
            {
              "word": "деревьями",
              "ipa": "[dʲirʲˈevjjamʲɪ]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "встретил",
              "ipa": "[fstrʲˈetʲiɭ]"
            },
            {
              "word": "зайца.",
              "ipa": "[zˈɑjtsa]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Rodó",
          "ipa": "[roˈðo]"
        },
        {
          "word": "entre",
          "ipa": "[ˈentɾe]"
        },
        {
          "word": "los",
          "ipa": "[ˈlos]"
        },
        {
          "word": "árboles",
          "ipa": "[ˈaɾβoles]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "se",
          "ipa": "[ˈse]"
        },
        {
          "word": "encontró",
          "ipa": "[enkonˈtɾo]"
        },
        {
          "word": "con",
          "ipa": "[ˈkon]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "liebre.",
          "ipa": "[liˈeβɾe]"
        }
      ]
    },
    {
      "id": "kolobok-5",
      "block": "Колобок · короткий пересказ",
      "text": "La liebre quiso comérselo, pero Kolobok cantó una canción y siguió rodando.",
      "translation": "Заяц хотел его съесть, но Колобок спел песенку и покатился дальше.",
      "ipa": "[la liˈeβɾe ˈkiso koˈmeɾselo peɾo koloˈβok kanˈto ˈuna kanˈθjon i siˈɣjo roˈðando]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "The hare wanted to eat him, but Kolobok sang a song and rolled away.",
          "ipa": "[ðə hˈeə wˈɒntɪd tʊ ˈiːt hˌɪm bˌʌt kˈɒləbˌɒk sˈaŋ ɐ sˈɒŋ and ɹˈəʊld ɐwˈeɪ]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "The",
              "ipa": "[ðˈə]"
            },
            {
              "word": "hare",
              "ipa": "[hˈeə]"
            },
            {
              "word": "wanted",
              "ipa": "[wˈɒntɪd]"
            },
            {
              "word": "to",
              "ipa": "[tˈuː]"
            },
            {
              "word": "eat",
              "ipa": "[ˈiːt]"
            },
            {
              "word": "him,",
              "ipa": "[hˈɪm]"
            },
            {
              "word": "but",
              "ipa": "[bˈʌt]"
            },
            {
              "word": "Kolobok",
              "ipa": "[kˈɒləbˌɒk]"
            },
            {
              "word": "sang",
              "ipa": "[sˈaŋ]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "song",
              "ipa": "[sˈɒŋ]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "rolled",
              "ipa": "[ɹˈəʊld]"
            },
            {
              "word": "away.",
              "ipa": "[ɐwˈeɪ]"
            }
          ]
        },
        "ru": {
          "text": "Заяц хотел его съесть, но Колобок спел песенку и покатился дальше.",
          "ipa": "[zˈɑjats xʌtʲˈeɭ jɪvˈo sjjˈestʲ no kʌɭʌbˈok spʲˈeɭ pʲˈesʲinku ɪ pʌkatʲˈiɭsʲʌ dˈɑɭʃy]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Заяц",
              "ipa": "[zˈɑjats]"
            },
            {
              "word": "хотел",
              "ipa": "[xʌtʲˈeɭ]"
            },
            {
              "word": "его",
              "ipa": "[jɪvˈo]"
            },
            {
              "word": "съесть,",
              "ipa": "[sjjˈestʲ]"
            },
            {
              "word": "но",
              "ipa": "[nˈo]"
            },
            {
              "word": "Колобок",
              "ipa": "[kʌɭʌbˈok]"
            },
            {
              "word": "спел",
              "ipa": "[spʲˈeɭ]"
            },
            {
              "word": "песенку",
              "ipa": "[pʲˈesʲinku]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "покатился",
              "ipa": "[pʌkatʲˈiɭsʲʌ]"
            },
            {
              "word": "дальше.",
              "ipa": "[dˈɑɭʃy]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "La",
          "ipa": "[ˈla]"
        },
        {
          "word": "liebre",
          "ipa": "[liˈeβɾe]"
        },
        {
          "word": "quiso",
          "ipa": "[ˈkiso]"
        },
        {
          "word": "comérselo,",
          "ipa": "[koˈmeɾselo]"
        },
        {
          "word": "pero",
          "ipa": "[ˈpeɾo]"
        },
        {
          "word": "Kolobok",
          "ipa": "[koloˈβok]"
        },
        {
          "word": "cantó",
          "ipa": "[kanˈto]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "canción",
          "ipa": "[kanˈθjon]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "siguió",
          "ipa": "[siˈɣjo]"
        },
        {
          "word": "rodando.",
          "ipa": "[roˈðando]"
        }
      ]
    },
    {
      "id": "kolobok-6",
      "block": "Колобок · короткий пересказ",
      "text": "Después se encontró con un lobo y un oso, y también logró escapar de ellos.",
      "translation": "Потом он встретил волка и медведя и от них тоже сумел убежать.",
      "ipa": "[desˈpwes se enkonˈtɾo kon ˈun ˈloβo i ˈun ˈoso i tamˈbjen loˈɣɾo eskaˈpaɾ ðe ˈeʝos]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "Then he met a wolf and a bear, and he managed to escape from them too.",
          "ipa": "[ðˈɛn hiː mˈɛt ɐ wˈʊlf and ɐ bˈeə and hiː mˈanɪdʒd tʊ ɛskˈeɪp fɹɒm ðˌɛm tˈuː]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Then",
              "ipa": "[ðˈɛn]"
            },
            {
              "word": "he",
              "ipa": "[hˈiː]"
            },
            {
              "word": "met",
              "ipa": "[mˈɛt]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "wolf",
              "ipa": "[wˈʊlf]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "bear,",
              "ipa": "[bˈeə]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "he",
              "ipa": "[hˈiː]"
            },
            {
              "word": "managed",
              "ipa": "[mˈanɪdʒd]"
            },
            {
              "word": "to",
              "ipa": "[tˈuː]"
            },
            {
              "word": "escape",
              "ipa": "[ɛskˈeɪp]"
            },
            {
              "word": "from",
              "ipa": "[fɹˈɒm]"
            },
            {
              "word": "them",
              "ipa": "[ðˈɛm]"
            },
            {
              "word": "too.",
              "ipa": "[tˈuː]"
            }
          ]
        },
        "ru": {
          "text": "Потом он встретил волка и медведя и от них тоже сумел убежать.",
          "ipa": "[pˈotʌm ˈon fstrʲˈetʲiɭ vˈoɭka ɪ mʲidvʲˈedʲʌ ɪ ot nʲˈix tˈoʒy sumʲˈeɭ ubʲiʒˈɑtʲ]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Потом",
              "ipa": "[pˈotʌm]"
            },
            {
              "word": "он",
              "ipa": "[ˈon]"
            },
            {
              "word": "встретил",
              "ipa": "[fstrʲˈetʲiɭ]"
            },
            {
              "word": "волка",
              "ipa": "[vˈoɭka]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "медведя",
              "ipa": "[mʲidvʲˈedʲʌ]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "от",
              "ipa": "[ˈot]"
            },
            {
              "word": "них",
              "ipa": "[nʲˈix]"
            },
            {
              "word": "тоже",
              "ipa": "[tˈoʒy]"
            },
            {
              "word": "сумел",
              "ipa": "[sumʲˈeɭ]"
            },
            {
              "word": "убежать.",
              "ipa": "[ubʲiʒˈɑtʲ]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Después",
          "ipa": "[desˈpwes]"
        },
        {
          "word": "se",
          "ipa": "[ˈse]"
        },
        {
          "word": "encontró",
          "ipa": "[enkonˈtɾo]"
        },
        {
          "word": "con",
          "ipa": "[ˈkon]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "lobo",
          "ipa": "[ˈloβo]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "oso,",
          "ipa": "[ˈoso]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "también",
          "ipa": "[tamˈbjen]"
        },
        {
          "word": "logró",
          "ipa": "[loˈɣɾo]"
        },
        {
          "word": "escapar",
          "ipa": "[eskaˈpaɾ]"
        },
        {
          "word": "de",
          "ipa": "[ˈde]"
        },
        {
          "word": "ellos.",
          "ipa": "[ˈeʝos]"
        }
      ]
    },
    {
      "id": "kolobok-7",
      "block": "Колобок · короткий пересказ",
      "text": "Al llegar al río, vio a una zorra que lo escuchaba con una sonrisa.",
      "translation": "Когда он добрался до реки, то увидел лису, которая слушала его с улыбкой.",
      "ipa": "[al ʝeˈɣaɾ al ˈrio ˈbjo a ˈuna ˈθora ke lo eskuˈt͡ʃaβa kon ˈuna sonˈrisa]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "When he reached the river, he saw a fox listening with a smile.",
          "ipa": "[wˌɛn hiː ɹˈiːtʃt ðə ɹˈɪvə hiː sˈɔː ɐ fˈɒks lˈɪsənɪŋ wɪð ɐ smˈaɪl]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "When",
              "ipa": "[wˈɛn]"
            },
            {
              "word": "he",
              "ipa": "[hˈiː]"
            },
            {
              "word": "reached",
              "ipa": "[ɹˈiːtʃt]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "river,",
              "ipa": "[ɹˈɪvə]"
            },
            {
              "word": "he",
              "ipa": "[hˈiː]"
            },
            {
              "word": "saw",
              "ipa": "[sˈɔː]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "fox",
              "ipa": "[fˈɒks]"
            },
            {
              "word": "listening",
              "ipa": "[lˈɪsənɪŋ]"
            },
            {
              "word": "with",
              "ipa": "[wˈɪð]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "smile.",
              "ipa": "[smˈaɪl]"
            }
          ]
        },
        "ru": {
          "text": "Когда он добрался до реки, то увидел лису, которая слушала его с улыбкой.",
          "ipa": "[kʌɡdˈɑ ˈon dʌbrˈɑɭsʲʌ dˈo rʲˈekʲɪ tˈo uvʲˈidʲiɭ ɭʲˈisu kʌtˈorʌja sɭˈuʃʌɭa jɪvˈo s uɭˈypkʌj]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Когда",
              "ipa": "[kʌɡdˈɑ]"
            },
            {
              "word": "он",
              "ipa": "[ˈon]"
            },
            {
              "word": "добрался",
              "ipa": "[dʌbrˈɑɭsʲʌ]"
            },
            {
              "word": "до",
              "ipa": "[dˈo]"
            },
            {
              "word": "реки,",
              "ipa": "[rʲˈekʲɪ]"
            },
            {
              "word": "то",
              "ipa": "[tˈo]"
            },
            {
              "word": "увидел",
              "ipa": "[uvʲˈidʲiɭ]"
            },
            {
              "word": "лису,",
              "ipa": "[ɭʲˈisu]"
            },
            {
              "word": "которая",
              "ipa": "[kʌtˈorʌja]"
            },
            {
              "word": "слушала",
              "ipa": "[sɭˈuʃʌɭa]"
            },
            {
              "word": "его",
              "ipa": "[jɪvˈo]"
            },
            {
              "word": "с",
              "ipa": "[ˈɛs]"
            },
            {
              "word": "улыбкой.",
              "ipa": "[uɭˈypkʌj]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Al",
          "ipa": "[ˈal]"
        },
        {
          "word": "llegar",
          "ipa": "[ʝeˈɣaɾ]"
        },
        {
          "word": "al",
          "ipa": "[ˈal]"
        },
        {
          "word": "río,",
          "ipa": "[ˈrio]"
        },
        {
          "word": "vio",
          "ipa": "[ˈbjo]"
        },
        {
          "word": "a",
          "ipa": "[ˈa]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "zorra",
          "ipa": "[ˈθora]"
        },
        {
          "word": "que",
          "ipa": "[ˈke]"
        },
        {
          "word": "lo",
          "ipa": "[ˈlo]"
        },
        {
          "word": "escuchaba",
          "ipa": "[eskuˈt͡ʃaβa]"
        },
        {
          "word": "con",
          "ipa": "[ˈkon]"
        },
        {
          "word": "una",
          "ipa": "[ˈuna]"
        },
        {
          "word": "sonrisa.",
          "ipa": "[sonˈrisa]"
        }
      ]
    },
    {
      "id": "kolobok-8",
      "block": "Колобок · короткий пересказ",
      "text": "Tu canción es preciosa, dijo la zorra, pero no te oigo bien. Acércate un poco.",
      "translation": "«Твоя песенка чудесная, — сказала лиса, — но я плохо тебя слышу. Подойди поближе».",
      "ipa": "[tu kanˈθjon ˈes pɾeˈθjosa ˈdixo la ˈθora peɾo ˈno te ˈoi̯ɣo ˈβjen aˈθeɾkate ˈum ˈpoko]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "Your song is lovely, said the fox, but I cannot hear you very well. Come a little closer.",
          "ipa": "[jɔː sˈɒŋ ɪz lˈʌvli sˈɛd ðə fˈɒks bˌʌt aɪ kˈanɒt hˈiə juː vˈɛɹi wˈɛl kˈʌm ɐ lˈɪtəl klˈəʊsə]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Your",
              "ipa": "[jˈɔː]"
            },
            {
              "word": "song",
              "ipa": "[sˈɒŋ]"
            },
            {
              "word": "is",
              "ipa": "[ˈɪz]"
            },
            {
              "word": "lovely,",
              "ipa": "[lˈʌvli]"
            },
            {
              "word": "said",
              "ipa": "[sˈɛd]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "fox,",
              "ipa": "[fˈɒks]"
            },
            {
              "word": "but",
              "ipa": "[bˈʌt]"
            },
            {
              "word": "I",
              "ipa": "[ˈaɪ]"
            },
            {
              "word": "cannot",
              "ipa": "[kˈanɒt]"
            },
            {
              "word": "hear",
              "ipa": "[hˈiə]"
            },
            {
              "word": "you",
              "ipa": "[jˈuː]"
            },
            {
              "word": "very",
              "ipa": "[vˈɛɹi]"
            },
            {
              "word": "well.",
              "ipa": "[wˈɛl]"
            },
            {
              "word": "Come",
              "ipa": "[kˈʌm]"
            },
            {
              "word": "a",
              "ipa": "[ˈeɪ]"
            },
            {
              "word": "little",
              "ipa": "[lˈɪtəl]"
            },
            {
              "word": "closer.",
              "ipa": "[klˈəʊsə]"
            }
          ]
        },
        "ru": {
          "text": "«Твоя песенка чудесная, — сказала лиса, — но я плохо тебя слышу. Подойди поближе».",
          "ipa": "[tvʌˈja pʲˈesʲinka tʃʲudʲˈesnʌja skazˈɑɭa ɭʲˈisa no ˈja pɭˈoxʌ tʲibʲˈɑ sɭˈyʃu pʌdʌjdʲˈɪ pʌbɭʲˈiʒy]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "«Твоя",
              "ipa": "[tvʌˈja]"
            },
            {
              "word": "песенка",
              "ipa": "[pʲˈesʲinka]"
            },
            {
              "word": "чудесная,",
              "ipa": "[tʃʲudʲˈesnʌja]"
            },
            {
              "word": "сказала",
              "ipa": "[skazˈɑɭa]"
            },
            {
              "word": "лиса,",
              "ipa": "[ɭʲˈisa]"
            },
            {
              "word": "но",
              "ipa": "[nˈo]"
            },
            {
              "word": "я",
              "ipa": "[ˈja]"
            },
            {
              "word": "плохо",
              "ipa": "[pɭˈoxʌ]"
            },
            {
              "word": "тебя",
              "ipa": "[tʲibʲˈɑ]"
            },
            {
              "word": "слышу.",
              "ipa": "[sɭˈyʃu]"
            },
            {
              "word": "Подойди",
              "ipa": "[pʌdʌjdʲˈɪ]"
            },
            {
              "word": "поближе».",
              "ipa": "[pʌbɭʲˈiʒy]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Tu",
          "ipa": "[ˈtu]"
        },
        {
          "word": "canción",
          "ipa": "[kanˈθjon]"
        },
        {
          "word": "es",
          "ipa": "[ˈes]"
        },
        {
          "word": "preciosa,",
          "ipa": "[pɾeˈθjosa]"
        },
        {
          "word": "dijo",
          "ipa": "[ˈdixo]"
        },
        {
          "word": "la",
          "ipa": "[ˈla]"
        },
        {
          "word": "zorra,",
          "ipa": "[ˈθora]"
        },
        {
          "word": "pero",
          "ipa": "[ˈpeɾo]"
        },
        {
          "word": "no",
          "ipa": "[ˈno]"
        },
        {
          "word": "te",
          "ipa": "[ˈte]"
        },
        {
          "word": "oigo",
          "ipa": "[ˈoi̯ɣo]"
        },
        {
          "word": "bien.",
          "ipa": "[ˈbjen]"
        },
        {
          "word": "Acércate",
          "ipa": "[aˈθeɾkate]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "poco.",
          "ipa": "[ˈpoko]"
        }
      ]
    },
    {
      "id": "kolobok-9",
      "block": "Колобок · короткий пересказ",
      "text": "Kolobok saltó sobre su nariz para cantar más fuerte, y la zorra se lo comió.",
      "translation": "Колобок прыгнул ей на нос, чтобы спеть погромче, и лиса его съела.",
      "ipa": "[koloˈβok salˈto soβɾe su naˈɾiθ paɾa kanˈtaɾ ˈmas ˈfweɾte i la ˈθora se lo koˈmjo]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "Kolobok jumped onto her nose to sing louder, and the fox ate him.",
          "ipa": "[kˈɒləbˌɒk dʒˈʌmpt ˌɒntʊ hɜː nˈəʊz tə sˈɪŋ lˈaʊdə and ðə fˈɒks ˈeɪt hˌɪm]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Kolobok",
              "ipa": "[kˈɒləbˌɒk]"
            },
            {
              "word": "jumped",
              "ipa": "[dʒˈʌmpt]"
            },
            {
              "word": "onto",
              "ipa": "[ˈɒntʊ]"
            },
            {
              "word": "her",
              "ipa": "[hˈɜː]"
            },
            {
              "word": "nose",
              "ipa": "[nˈəʊz]"
            },
            {
              "word": "to",
              "ipa": "[tˈuː]"
            },
            {
              "word": "sing",
              "ipa": "[sˈɪŋ]"
            },
            {
              "word": "louder,",
              "ipa": "[lˈaʊdə]"
            },
            {
              "word": "and",
              "ipa": "[ˈand]"
            },
            {
              "word": "the",
              "ipa": "[ðˈə]"
            },
            {
              "word": "fox",
              "ipa": "[fˈɒks]"
            },
            {
              "word": "ate",
              "ipa": "[ˈeɪt]"
            },
            {
              "word": "him.",
              "ipa": "[hˈɪm]"
            }
          ]
        },
        "ru": {
          "text": "Колобок прыгнул ей на нос, чтобы спеть погромче, и лиса его съела.",
          "ipa": "[kʌɭʌbˈok prˈyɡnuɭ jˈej nə nˈos ʃtˈoby spʲˈetʲ pʌɡrˈomtʃʲi ɪ ɭʲˈisa jɪvˈo sjjˈeɭa]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Колобок",
              "ipa": "[kʌɭʌbˈok]"
            },
            {
              "word": "прыгнул",
              "ipa": "[prˈyɡnuɭ]"
            },
            {
              "word": "ей",
              "ipa": "[jˈej]"
            },
            {
              "word": "на",
              "ipa": "[nˈɑ]"
            },
            {
              "word": "нос,",
              "ipa": "[nˈos]"
            },
            {
              "word": "чтобы",
              "ipa": "[ʃtˈoby]"
            },
            {
              "word": "спеть",
              "ipa": "[spʲˈetʲ]"
            },
            {
              "word": "погромче,",
              "ipa": "[pʌɡrˈomtʃʲi]"
            },
            {
              "word": "и",
              "ipa": "[ˈi]"
            },
            {
              "word": "лиса",
              "ipa": "[ɭʲˈisa]"
            },
            {
              "word": "его",
              "ipa": "[jɪvˈo]"
            },
            {
              "word": "съела.",
              "ipa": "[sjjˈeɭa]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Kolobok",
          "ipa": "[koloˈβok]"
        },
        {
          "word": "saltó",
          "ipa": "[salˈto]"
        },
        {
          "word": "sobre",
          "ipa": "[ˈsoβɾe]"
        },
        {
          "word": "su",
          "ipa": "[ˈsu]"
        },
        {
          "word": "nariz",
          "ipa": "[naˈɾiθ]"
        },
        {
          "word": "para",
          "ipa": "[ˈpaɾa]"
        },
        {
          "word": "cantar",
          "ipa": "[kanˈtaɾ]"
        },
        {
          "word": "más",
          "ipa": "[ˈmas]"
        },
        {
          "word": "fuerte,",
          "ipa": "[ˈfweɾte]"
        },
        {
          "word": "y",
          "ipa": "[ˈi]"
        },
        {
          "word": "la",
          "ipa": "[ˈla]"
        },
        {
          "word": "zorra",
          "ipa": "[ˈθora]"
        },
        {
          "word": "se",
          "ipa": "[ˈse]"
        },
        {
          "word": "lo",
          "ipa": "[ˈlo]"
        },
        {
          "word": "comió.",
          "ipa": "[koˈmjo]"
        }
      ]
    },
    {
      "id": "kolobok-10",
      "block": "Колобок · короткий пересказ",
      "text": "Así termina este cuento: escapar de un peligro no significa que podamos confiar en cualquiera.",
      "translation": "Так заканчивается сказка: спастись от опасности ещё не значит, что можно доверять каждому.",
      "ipa": "[aˈsi teɾˈmina ˈeste ˈkwento eskaˈpaɾ ðe ˈum peˈliɣɾo ˈno siɡniˈfika ke poˈðamos konˈfjaɾ en kwalˈkjeɾa]",
      "ipaStatus": "draft",
      "pauseMs": 1500,
      "done": false,
      "note": "",
      "translations": {
        "en": {
          "text": "That is how this tale ends: escaping danger does not mean we can trust everyone.",
          "ipa": "[ðat ɪz hˌaʊ ðɪs tˈeɪl ˈɛndz ɛskˈeɪpɪŋ dˈeɪndʒə dʌznˌɒt mˈiːn wiː kan tɹˈʌst ˈɛvɹɪwˌɒn]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "That",
              "ipa": "[ðˈat]"
            },
            {
              "word": "is",
              "ipa": "[ˈɪz]"
            },
            {
              "word": "how",
              "ipa": "[hˈaʊ]"
            },
            {
              "word": "this",
              "ipa": "[ðˈɪs]"
            },
            {
              "word": "tale",
              "ipa": "[tˈeɪl]"
            },
            {
              "word": "ends:",
              "ipa": "[ˈɛndz]"
            },
            {
              "word": "escaping",
              "ipa": "[ɛskˈeɪpɪŋ]"
            },
            {
              "word": "danger",
              "ipa": "[dˈeɪndʒə]"
            },
            {
              "word": "does",
              "ipa": "[dˈʌz]"
            },
            {
              "word": "not",
              "ipa": "[nˈɒt]"
            },
            {
              "word": "mean",
              "ipa": "[mˈiːn]"
            },
            {
              "word": "we",
              "ipa": "[wˈiː]"
            },
            {
              "word": "can",
              "ipa": "[kˈan]"
            },
            {
              "word": "trust",
              "ipa": "[tɹˈʌst]"
            },
            {
              "word": "everyone.",
              "ipa": "[ˈɛvɹɪwˌɒn]"
            }
          ]
        },
        "ru": {
          "text": "Так заканчивается сказка: спастись от опасности ещё не значит, что можно доверять каждому.",
          "ipa": "[tˈɑk zakˈɑntʃʲivʌjitsʌ skˈɑska spasʲtʲˈisʲ ot ʌpˈɑsnʌsʲtʲɪ jɪɕˈɵ nʲɪ znˈɑtʃʲit ʃto mˈoʒnʌ dʌvʲirʲˈɑtʲ kˈɑʒdʌmu]",
          "ipaStatus": "draft",
          "wordIpa": [
            {
              "word": "Так",
              "ipa": "[tˈɑk]"
            },
            {
              "word": "заканчивается",
              "ipa": "[zakˈɑntʃʲivʌjitsʌ]"
            },
            {
              "word": "сказка:",
              "ipa": "[skˈɑska]"
            },
            {
              "word": "спастись",
              "ipa": "[spasʲtʲˈisʲ]"
            },
            {
              "word": "от",
              "ipa": "[ˈot]"
            },
            {
              "word": "опасности",
              "ipa": "[ʌpˈɑsnʌsʲtʲɪ]"
            },
            {
              "word": "ещё",
              "ipa": "[jɪɕˈɵ]"
            },
            {
              "word": "не",
              "ipa": "[nʲˈe]"
            },
            {
              "word": "значит,",
              "ipa": "[znˈɑtʃʲit]"
            },
            {
              "word": "что",
              "ipa": "[ʃtˈo]"
            },
            {
              "word": "можно",
              "ipa": "[mˈoʒnʌ]"
            },
            {
              "word": "доверять",
              "ipa": "[dʌvʲirʲˈɑtʲ]"
            },
            {
              "word": "каждому.",
              "ipa": "[kˈɑʒdʌmu]"
            }
          ]
        }
      },
      "wordIpa": [
        {
          "word": "Así",
          "ipa": "[aˈsi]"
        },
        {
          "word": "termina",
          "ipa": "[teɾˈmina]"
        },
        {
          "word": "este",
          "ipa": "[ˈeste]"
        },
        {
          "word": "cuento:",
          "ipa": "[ˈkwento]"
        },
        {
          "word": "escapar",
          "ipa": "[eskaˈpaɾ]"
        },
        {
          "word": "de",
          "ipa": "[ˈde]"
        },
        {
          "word": "un",
          "ipa": "[ˈun]"
        },
        {
          "word": "peligro",
          "ipa": "[peˈliɣɾo]"
        },
        {
          "word": "no",
          "ipa": "[ˈno]"
        },
        {
          "word": "significa",
          "ipa": "[siɡniˈfika]"
        },
        {
          "word": "que",
          "ipa": "[ˈke]"
        },
        {
          "word": "podamos",
          "ipa": "[poˈðamos]"
        },
        {
          "word": "confiar",
          "ipa": "[konˈfjaɾ]"
        },
        {
          "word": "en",
          "ipa": "[ˈen]"
        },
        {
          "word": "cualquiera.",
          "ipa": "[kwalˈkjeɾa]"
        }
      ]
    }
  ],
  "columnLanguages": [
    "es",
    "en",
    "ru"
  ]
}
`;function Xe(e,t){return e===`en`?t===`en-US`?`en-us`:`en-gb`:e}function Ze(e){e=e.replace(/ˌ/g,``).replace(/ɛ/g,`e`).replace(/ɪ/g,`i`).replace(/ʊ/g,`u`).replace(/ʎ/g,`ʝ`).replace(/g/g,`ɡ`).replace(/uˈe/g,`wˈe`);let t=new Set([`pɾ`,`bɾ`,`βɾ`,`tɾ`,`dɾ`,`ðɾ`,`kɾ`,`ɡɾ`,`ɣɾ`,`fɾ`,`pl`,`bl`,`βl`,`kl`,`ɡl`,`ɣl`,`fl`,`tʃ`]);for(;e.includes(`ˈ`);){let n=e.indexOf(`ˈ`),r=e.slice(0,n)+e.slice(n+1),i=n;for(;i>0&&!`aeiouəɑ`.includes(r[i-1]);)i--;let a=r.slice(i,n),o=0;if(i!==0){let e=/[jw]$/.test(a)?a.slice(-1):``,r=e?a.slice(0,-1):a;o=n-(t.has(r.slice(-2))?r.slice(-2):r.slice(-1)).length-e.length}e=r.slice(0,o)+`§`+r.slice(o)}return e.replace(/§/g,`ˈ`).replace(/tʃ/g,`t͡ʃ`).replace(/([aeou])i(?![aeiou])/g,`$1i̯`).replace(/([aeio])u(?![aeiou])/g,`$1u̯`)}function Qe(e,t,n){let r=e.replace(/[​-‍﻿]/g,``).replace(/\s+/g,` `).trim();return t===`es`&&(r=r.split(` `).map(Ze).join(` `),n===`es-419`&&(r=r.replace(/θ/g,`s`))),`[`+r+`]`}var $e=new Map,et=9e4,tt,X=0,nt=!1;async function rt(){if(it())try{let e=await fetch(`/api/health`,{signal:AbortSignal.timeout(1e4)});nt=e.ok&&(await e.json()).engineAvailable===!0}catch{nt=!1}return nt||location.protocol.startsWith(`http`)&&typeof Worker<`u`&&typeof WebAssembly<`u`}function it(){return location.protocol===`http:`&&/^(127\.0\.0\.1|localhost)$/.test(location.hostname)}async function at(e){let t=nt?await ot(e):await ct(e);if(!Array.isArray(t)||t.length!==e.texts.length||t.some(e=>typeof e!=`string`))throw Error(`ENGINE_FAILED`);return t}async function ot(e){let t=await fetch(`/api/ipa`,{signal:AbortSignal.timeout(45e3),method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)}),n=await t.json();if(!t.ok)throw Error(n.error??`ENGINE_FAILED`);return n.ipa}function Z(e){tt?.terminate(),tt=void 0;for(let{reject:t}of $e.values())t(Error(e));$e.clear()}function st(){return tt||(tt=new Worker(new URL(`src/public/espeak/worker.js`,document.baseURI),{type:`module`}),tt.addEventListener(`message`,({data:e})=>{let t=$e.get(e.id);$e.delete(e.id),e.ipa?t?.resolve(e.ipa):t?.reject(Error(e.error??`ENGINE_FAILED`))}),tt.addEventListener(`error`,()=>Z(`ENGINE_MISSING`)),tt)}async function ct({texts:e,language:t,dialect:n}){let r=++X,i;try{return(await new Promise((a,o)=>{$e.set(r,{resolve:a,reject:o}),i=setTimeout(()=>Z(`ENGINE_TIMEOUT`),et),st().postMessage({id:r,voice:Xe(t,n),texts:e})})).map(e=>Qe(e,t,n))}finally{clearTimeout(i)}}var lt=new Map([[`hello-multilingual.json`,Je],[`kolobok-es-ru.json`,Ye]]);async function ut(e){if(it())try{let t=await fetch(`/api/examples`,{signal:e});if(t.ok)return await t.json()}catch(t){if(e.aborted)throw t}return[...lt].map(([e,t])=>({name:e,size:t.length}))}async function dt(e,t){let n=lt.get(e);if(n!==void 0)return n;let r=await fetch(`/api/examples/file?name=`+encodeURIComponent(e),{signal:t});if(!r.ok)throw Error(`INVALID_FILE`);return r.text()}function ft(e,n,r){let a=o(e.examples,e.close);a.dialog.classList.add(`examples-dialog`);let s=t(`p`,`muted`,e.loading),c=t(`div`,`example-list`);a.body.append(t(`p`,`muted`,e.examplesHint),s,c),a.dialog.showModal();let l=new AbortController;a.dialog.addEventListener(`close`,()=>l.abort()),ut(l.signal).then(o=>{s.textContent=o.length?``:e.examplesEmpty,s.hidden=o.length>0;for(let s of o){let o=i(``,()=>{o.disabled=!0,dt(s.name,l.signal).then(e=>{a.dialog.close(),n([new File([e],s.name,{type:s.name.endsWith(`.json`)?`application/json`:`text/plain`})])}).catch(e=>{l.signal.aborted||(o.disabled=!1,r(e))})},`example-entry`,e.openFile+`: `+s.name);o.append(t(`strong`,``,s.name),t(`span`,`muted small`,s.name.split(`.`).pop().toUpperCase()),t(`span`,``,`↑`)),c.append(o)}}).catch(t=>{l.signal.aborted||(s.textContent=e.error,r(t))})}var pt={ru:{offline:`Без подключения: тексты доступны. Новая IPA доступна для языков, которые уже загружались.`,update:`Есть обновление приложения. Закройте все окна Text IPA и откройте снова.`,failed:`Офлайн-режим не подготовлен. Перезагрузите страницу, когда будет соединение.`},en:{offline:`Offline: your texts are available. New IPA works for languages already used on this device.`,update:`An app update is ready. Close all Text IPA windows and reopen.`,failed:`Offline mode is not ready. Reload the page when you are online.`},es:{offline:`Sin conexión: tus textos están disponibles. La nueva IPA funciona con los idiomas ya usados en este dispositivo.`,update:`Hay una actualización. Cierra todas las ventanas de Text IPA y vuelve a abrir.`,failed:`El modo sin conexión no está preparado. Recarga la página cuando tengas conexión.`}};function mt(e,t){`serviceWorker`in navigator&&location.protocol.startsWith(`http`)&&(window.addEventListener(`offline`,()=>t(pt[e()].offline)),navigator.onLine||t(pt[e()].offline),navigator.serviceWorker.register(`sw.js`,{updateViaCache:`none`}).then(n=>{let r=()=>{n.waiting&&navigator.serviceWorker.controller&&t(pt[e()].update)};r(),n.addEventListener(`updatefound`,()=>{n.installing?.addEventListener(`statechange`,r)}),window.addEventListener(`focus`,()=>{n.update().catch(()=>{})})}).catch(()=>t(pt[e()].failed)))}function ht(e,t,n){let r=e.filter(e=>e.localService&&e.lang.toLowerCase().split(`-`)[0]===t.toLowerCase().split(`-`)[0]);return r.find(e=>e.lang.toLowerCase()===n.toLowerCase())??r[0]}var gt={project:150,block:250,phrase:150,q:300,focus:1,ipa:5};function _t(e,t){if([`project`,`block`,`phrase`,`q`,`focus`].some(t=>e.has(t)))return e;let n=new URLSearchParams(t);if(e.has(`ipa`)){n.delete(`ipa`);for(let t of e.getAll(`ipa`))n.append(`ipa`,t)}return n}function vt(e,t,n){return e.filter(e=>n?(e.text+` `+e.ipa+` `+e.note).toLocaleLowerCase().includes(n.toLocaleLowerCase()):!t||e.block===t)}function yt(e,t){let n=!1,r=t=>{let r=e.getAll(t),i=r[0]??``;return r.length>1||i.length>gt[t]||/[\u0000-\u001f\u007f]/u.test(i)||t===`focus`&&i&&i!==`1`?(n=!0,``):i},i=r(`project`),a=r(`block`),o=r(`phrase`),s=r(`q`),c=r(`focus`)===`1`,l=r(`ipa`);l&&l!==`above`&&l!==`line`&&(n=!0);let u=l===`above`||l===`line`?l:t.settings.ipaDisplay,d=t.projects.find(e=>e.id===i),f=d??t.projects.find(e=>e.id===t.activeId)??t.projects[0];if(i&&!d&&(n=!0),!f)return(a||o||s||c)&&(n=!0),{state:{projectId:null,block:``,phraseId:null,query:``,focus:!1,ipaDisplay:u},corrected:n};i&&!d&&(a=``),a&&!f.phrases.some(e=>e.block===a)&&(a=``,n=!0);let p=!i||d?f.phrases.find(e=>e.id===o):void 0;o&&!p&&(n=!0),!s&&p&&a&&p.block!==a&&(a=p.block,n=!0);let m=vt(f.phrases,``,s),h=m.find(e=>e.block===a),g=m.find(e=>e.id===p?.id)??h??m[0];return o&&g?.id!==o&&(n=!0),c&&!g&&(n=!0),{state:{projectId:f.id,block:a,phraseId:g?.id??null,query:s,focus:c&&!!g,ipaDisplay:u},corrected:n}}function bt(e,t){let n=new URL(e);for(let e of Object.keys(gt))n.searchParams.delete(e);return t.ipaDisplay&&n.searchParams.set(`ipa`,t.ipaDisplay),t.projectId&&(n.searchParams.set(`project`,t.projectId),t.block&&n.searchParams.set(`block`,t.block),t.phraseId&&n.searchParams.set(`phrase`,t.phraseId),t.query&&n.searchParams.set(`q`,t.query),t.focus&&n.searchParams.set(`focus`,`1`)),n.pathname+n.search+n.hash}var xt=class{index=0;last=0;session=crypto.randomUUID();storageKey=`espanol-text-ipa:navigation-session:v1`;browser;constructor(e){this.browser=e;try{let t=JSON.parse(e.sessionStorage.getItem(this.storageKey)??`null`),n=e.history.state?.textIpaNavigation;t&&typeof t.session==`string`&&n?.session===t.session&&Number.isInteger(t.last)&&Number.isInteger(n.index)&&n.index>=0&&n.index<=t.last&&(this.session=t.session,this.index=n.index,this.last=t.last)}catch{}this.remember(),this.replace(this.browser.location.pathname+this.browser.location.search+this.browser.location.hash)}remember(){try{this.browser.sessionStorage.setItem(this.storageKey,JSON.stringify({session:this.session,last:this.last}))}catch{}}get canBack(){return this.index>0}get canForward(){return this.index<this.last}entry(){let e=this.browser.history.state;return{...e&&typeof e==`object`?e:{},textIpaNavigation:{session:this.session,index:this.index}}}replace(e){this.browser.history.replaceState(this.entry(),``,e)}write(e,t){this.browser.location.pathname+this.browser.location.search+this.browser.location.hash!==e&&(t===`push`?(this.index++,this.last=this.index,this.remember(),this.browser.history.pushState(this.entry(),``,e)):this.replace(e))}restore(e){let t=e?.textIpaNavigation;t?.session===this.session&&Number.isInteger(t.index)&&t.index>=0&&t.index<=this.last?this.index=t.index:(this.index=0,this.last=0)}};function Q(e,t,n,r,i,a,o,s){return{symbol:e,languages:t,spelling:n,example:r,russian:i,tip:{ru:a,en:o,es:s}}}var St=[`es`,`en`],Ct=[Q(`ˈ`,St,`—`,`cable [ˈkaβle]`,`ударение перед слогом`,`Следующий слог ударный.`,`The following syllable is stressed.`,`La sílaba siguiente es tónica.`),Q(`ˌ`,St,`—`,`pronunciation [prəˌnʌnsiˈeɪʃən]`,`второстепенное ударение`,`Слабее основного ударения.`,`Weaker than primary stress.`,`Más débil que el acento principal.`),Q(`ː`,[`en`],`—`,`see [siː]`,`долгий звук`,`Удлиняет предшествующий звук.`,`Lengthens the preceding sound.`,`Alarga el sonido anterior.`),Q(`͡`,St,`ch / ch`,`chico · cheese [t͡ʃ]`,`два знака, один слитный звук`,`Связка объединяет два элемента.`,`A tie bar joins two elements.`,`La ligadura une dos elementos.`),Q(`̯`,[`es`],`i, u в дифтонге`,`hoy [oi̯]`,`не отдельный слог`,`Гласный не образует отдельный слог.`,`The vowel does not form a separate syllable.`,`La vocal no forma una sílaba propia.`),Q(`a`,[`es`],`a`,`casa`,`ориентир: «а»`,`Открытый гласный.`,`Open vowel.`,`Vocal abierta.`),Q(`e`,[`es`],`e`,`mesa`,`ориентир: «э»`,`Не добавляйте «й».`,`Avoid adding a y glide.`,`No añadas una deslizada.`),Q(`i`,[`es`],`i`,`sí`,`ориентир: «и»`,`Гласный переднего ряда.`,`Front vowel.`,`Vocal anterior.`),Q(`o`,[`es`],`o`,`como`,`ориентир: «о»`,`Округлите губы.`,`Round the lips.`,`Redondea los labios.`),Q(`u`,[`es`],`u`,`tú`,`ориентир: «у»`,`Губы округлены.`,`Rounded lips.`,`Labios redondeados.`),Q(`ɾ`,[`es`],`r`,`pero`,`короткое «р»`,`Один удар кончика языка.`,`One tongue-tip tap.`,`Un golpe de la punta de la lengua.`),Q(`r`,[`es`],`rr; r в начале`,`perro · rojo`,`раскатистое «р»`,`Вибрация кончика языка.`,`Tongue-tip vibration.`,`Vibración de la punta de la lengua.`),Q(`β`,[`es`],`b, v в контексте`,`cable · la vida`,`между «б» и «в»; не русское «в»`,`Сблизьте губы без полного смыкания.`,`Bring lips close without sealing them.`,`Acerca los labios sin cerrarlos.`),Q(`ð`,St,`d / th`,`cada · this`,`точного русского аналога нет`,`Легко приблизьте язык к передним зубам; пропускайте воздух с голосом.`,`Voiced dental sound.`,`Sonido dental sonoro.`),Q(`θ`,St,`z, c перед e/i / th`,`cinco · think`,`точного русского аналога нет`,`Расположите кончик языка у передних зубов или между ними; выдувайте воздух без голоса.`,`Voiceless dental sound.`,`Sonido dental sordo.`),Q(`ɣ`,[`es`],`g в контексте`,`amigo`,`мягкое по смыканию «г», не «гь»`,`Задняя часть языка не смыкается полностью.`,`No complete closure at the back of the tongue.`,`Sin cierre completo en la parte posterior de la lengua.`),Q(`x`,[`es`],`j; g перед e/i`,`jamón · gente`,`ориентир: «х»`,`Глухое трение в задней части рта.`,`Voiceless friction at the back of the mouth.`,`Fricción sorda en la parte posterior de la boca.`),Q(`ɲ`,[`es`],`ñ`,`niño`,`ориентир: «нь»`,`Нёбный носовой звук.`,`Palatal nasal.`,`Nasal palatal.`),Q(`ʝ`,[`es`],`y; ll при yeísmo`,`yo · calle`,`ориентир: «й» с более тесным проходом`,`Звонкий нёбный звук; зависит от региона.`,`Voiced palatal sound; varies by region.`,`Sonido palatal sonoro; varía según la región.`),Q(`j`,St,`i / y`,`pie · yes`,`ориентир: «й»`,`Короткий переход к гласному.`,`A brief glide into a vowel.`,`Deslizamiento breve hacia una vocal.`),Q(`w`,St,`u / w`,`puerta · we`,`краткое «у», не «в»`,`Начните с округлённых губ.`,`Start with rounded lips.`,`Empieza con los labios redondeados.`),Q(`ŋ`,St,`n перед k/g / ng`,`banco · sing`,`носовой звук без отдельного «г»`,`Задняя часть языка касается мягкого нёба.`,`Back of tongue contacts the soft palate.`,`La parte posterior de la lengua toca el velo.`),Q(`t͡ʃ`,St,`ch`,`chico · cheese`,`ориентир: «ч»`,`Один слитный звук.`,`One joined sound.`,`Un sonido unido.`),Q(`ʃ`,[`en`],`sh`,`ship`,`ориентир: «ш»`,`Глухой шипящий.`,`Voiceless postalveolar fricative.`,`Fricativa postalveolar sorda.`),Q(`ʒ`,[`en`],`s в контексте`,`vision`,`ориентир: «ж»`,`Звонкая пара к [ʃ].`,`Voiced counterpart of [ʃ].`,`Pareja sonora de [ʃ].`),Q(`d͡ʒ`,[`en`],`j; g в контексте`,`job · giant`,`ориентир: слитное «дж»`,`Одна аффриката.`,`One affricate.`,`Una africada.`),Q(`ɹ`,[`en`],`r`,`red`,`не раскатывайте русское «р»`,`Без удара кончика языка.`,`No tongue-tip tap.`,`Sin golpe de la punta de la lengua.`),Q(`h`,[`en`],`h`,`hello`,`лёгкий выдох, не сильное «х»`,`Гортанный звук.`,`Glottal sound.`,`Sonido glotal.`),Q(`ɪ`,[`en`],`i в контексте`,`ship`,`краткий звук между «и» и «ы»`,`Отличайте от [iː].`,`Distinguish it from [iː].`,`Distingue este sonido de [iː].`),Q(`iː`,[`en`],`ee; ea`,`sheep · see`,`долгое «и» как ориентир`,`Отличайте от [ɪ].`,`Distinguish it from [ɪ].`,`Distingue este sonido de [ɪ].`),Q(`æ`,[`en`],`a в контексте`,`cat`,`открытый звук между «э» и «а»`,`Раскройте рот шире, чем для [e].`,`Open wider than for [e].`,`Abre más la boca que para [e].`),Q(`ə`,[`en`],`безударные гласные`,`about`,`очень краткий нейтральный гласный`,`Schwa, обычно без ударения.`,`Schwa, usually unstressed.`,`Schwa, normalmente átona.`),Q(`ʌ`,[`en`],`u; o в контексте`,`cup · love`,`ориентир: короткое открытое «а»`,`Не округляйте губы.`,`Do not round the lips.`,`No redondees los labios.`),Q(`ʊ`,[`en`],`oo; u в контексте`,`book · put`,`короткое ненапряжённое «у»`,`Отличайте от [uː].`,`Distinguish it from [uː].`,`Distingue este sonido de [uː].`),Q(`uː`,[`en`],`oo в контексте`,`food`,`долгое «у» как ориентир`,`Отличайте от [ʊ].`,`Distinguish it from [ʊ].`,`Distingue este sonido de [ʊ].`),Q(`eɪ`,[`en`],`a; ay`,`day`,`ориентир: «эй»`,`Два качества в одном слоге.`,`Two vowel qualities in one syllable.`,`Dos cualidades vocálicas en una sílaba.`),Q(`aɪ`,[`en`],`i; y`,`my`,`ориентир: «ай»`,`Один слог.`,`One syllable.`,`Una sílaba.`),Q(`əʊ / oʊ`,[`en`],`o; oa`,`go · boat`,`ориентир: переход к «у»`,`Британский / американский вариант.`,`British / American variant.`,`Variante británica / estadounidense.`),Q(`ɒ / ɑː`,[`en`],`o в контексте`,`lot`,`открытое «о» / открытое долгое «а»`,`Вариант зависит от акцента.`,`The variant depends on the accent.`,`La variante depende del acento.`),Q(`ɔː`,[`en`],`aw; or`,`law`,`долгое открытое «о»`,`Округлённый гласный.`,`Rounded vowel.`,`Vocal redondeada.`),Q(`ɜː / ɝ`,[`en`],`ir; ur; er`,`bird`,`точного русского аналога нет`,`Британский / американский вариант с r-окраской.`,`British / American r-coloured variant.`,`Variante británica / estadounidense con coloración de r.`)],$=[`ru`,`es`,`en`];Ct.push(Q(`b`,$,`RU: б · ES: b, v · EN: b`,`был · boca / vaca (после паузы) · book`,`звонкое «б»`,`Сомкните губы, затем откройте их с голосом. В испанском b/v в других позициях часто произносятся без полного смыкания.`,`Close both lips, then release with voicing. Spanish b/v often have no complete closure in other positions.`,`Cierra los labios y ábrelos con voz. En otras posiciones, b/v suelen pronunciarse sin cierre completo.`),Q(`p`,$,`RU: п · ES: p · EN: p`,`папа · pan · spin`,`глухое «п»`,`Сомкните и разомкните губы без голоса. Придыхание зависит от языка и позиции.`,`Close and release both lips without voicing. Aspiration depends on language and position.`,`Cierra y abre los labios sin voz. La aspiración depende del idioma y la posición.`),Q(`t`,$,`RU: т · ES: t · EN: t`,`там · todo · stop`,`глухое «т»`,`Смычка передней части языка; место контакта и придыхание зависят от языка.`,`Make a closure with the front of the tongue; contact position and aspiration depend on language.`,`Haz un cierre con la parte anterior de la lengua; el contacto y la aspiración dependen del idioma.`),Q(`d`,$,`RU: д · ES: d · EN: d`,`дом · dos (после паузы) · day`,`звонкое «д»`,`Смычка передней части языка с голосом. В испанском между гласными смыкание обычно неполное.`,`Make a voiced closure with the front of the tongue. Spanish d usually has incomplete closure between vowels.`,`Haz un cierre con la parte anterior de la lengua y voz. Entre vocales, la d española suele tener un cierre incompleto.`),Q(`k`,$,`RU: к · ES: c, qu · EN: k, c`,`кот · casa / queso · skin`,`глухое «к»`,`Сомкните заднюю часть языка с мягким нёбом, затем отпустите без голоса.`,`Close the back of the tongue against the soft palate, then release without voicing.`,`Cierra la parte posterior de la lengua contra el velo y suelta sin voz.`),Q(`ɡ`,$,`RU: г · ES: g, gu · EN: g`,`год · gato (после паузы) · go`,`звонкое «г»`,`Смычка задней части языка с мягким нёбом и голосом.`,`Make a voiced closure with the back of the tongue against the soft palate.`,`Haz un cierre con la parte posterior de la lengua contra el velo, con voz.`),Q(`m`,$,`RU: м · ES: m · EN: m`,`мама · mano · man`,`носовое «м»`,`Губы сомкнуты; воздух проходит через нос с голосом.`,`Close the lips; voiced air passes through the nose.`,`Cierra los labios; el aire pasa por la nariz con voz.`),Q(`n`,$,`RU: н · ES: n · EN: n`,`нос · no · no`,`носовое «н»`,`Сомкните переднюю часть языка; пропускайте воздух через нос с голосом.`,`Make a closure with the front of the tongue; pass voiced air through the nose.`,`Cierra con la parte anterior de la lengua; deja pasar el aire por la nariz con voz.`),Q(`f`,$,`RU: ф · ES: f · EN: f`,`факт · foto · fine`,`глухое «ф»`,`Приблизьте нижнюю губу к верхним зубам и выдувайте воздух без голоса.`,`Bring the lower lip close to the upper teeth and pass air without voicing.`,`Acerca el labio inferior a los dientes superiores y deja pasar aire sin voz.`),Q(`v`,[`ru`,`en`],`RU: в · EN: v`,`вот · very`,`звонкое «в»`,`Нижняя губа у верхних зубов; воздух идёт с голосом. Испанская буква v обычно не обозначает этот звук.`,`Lower lip near the upper teeth, with voicing. Spanish letter v normally does not represent this sound.`,`Labio inferior cerca de los dientes superiores, con voz. La letra v española normalmente no representa este sonido.`),Q(`s`,$,`RU: с · ES: s, z/c при seseo · EN: s`,`сад · sol · see`,`глухое «с»`,`Создайте узкий проход передней частью языка; выдувайте воздух без голоса.`,`Make a narrow channel with the front of the tongue and pass air without voicing.`,`Forma un canal estrecho con la parte anterior de la lengua y deja pasar aire sin voz.`),Q(`z`,[`ru`,`en`],`RU: з · EN: z, s`,`зал · zoo / roses`,`звонкое «з»`,`Произнесите щелевой звук с голосом; передняя часть языка образует узкий проход.`,`Use voicing with a narrow channel formed by the front of the tongue.`,`Usa la voz con un canal estrecho formado por la parte anterior de la lengua.`),Q(`l`,$,`RU: л ([ɫ], [lʲ]) · ES: l · EN: l`,`RU: [ɫ]/[lʲ] · ES: lado · EN: leaf`,`боковое «л»`,`Передняя часть языка смыкается; воздух идёт по бокам. Тёмное [ɫ] и мягкое [lʲ] требуют дополнительных знаков.`,`Make a front tongue closure and pass air along the sides. Dark [ɫ] and palatalized [lʲ] need additional symbols.`,`Haz un cierre con la parte anterior de la lengua y deja pasar aire por los lados. [ɫ] y [lʲ] requieren signos adicionales.`),Q(`ʲ`,[`ru`],`смягчение согласной`,`мел [mʲel]`,`палатализация`,`Дополнительный знак: поднимите среднюю часть языка к твёрдому нёбу при произнесении согласного.`,`An additional mark: raise the tongue body towards the hard palate while making the consonant.`,`Signo adicional: eleva el cuerpo de la lengua hacia el paladar duro al pronunciar la consonante.`));function wt(e){let t=e.trim().toLocaleLowerCase();return Ct.filter(e=>!t||[e.symbol,e.spelling,e.example,e.russian,...Object.values(e.tip)].join(` `).toLocaleLowerCase().includes(t))}var Tt={ru:{language:`Язык подсказок`,search:`Найти символ, букву или пример`,symbol:`Символ IPA`,spelling:`Буквы в слове`,example:`Пример`,hint:`Как произнести`,intro:`IPA обозначает звуки независимо от языка. Символы, написания и примеры ниже — общая база; язык подсказок меняет только объяснение произношения. Это краткая справка, полный алфавит доступен по ссылке. Русские аналоги приблизительны.`,practice:`Прочитайте пример → проверьте положение языка и губ → произнесите фразу целиком. Для звучания отдельных символов откройте интерактивную таблицу IPA.`,sources:`Источники и звучание`,empty:`Нет подходящих символов. Попробуйте другой запрос или язык.`},en:{language:`Hint language`,search:`Find a symbol, spelling or example`,symbol:`IPA symbol`,spelling:`Spelling`,example:`Example`,hint:`How to pronounce`,intro:`IPA represents sounds across languages. Symbols, spellings and examples stay the same; hint language changes only the pronunciation explanation. This is a short guide; the full alphabet is linked below. Russian equivalents are approximate.`,practice:`Read the example → check your tongue and lips → say the whole phrase. Use the interactive IPA chart to hear individual symbols.`,sources:`Sources and sounds`,empty:`No matching symbols. Try another search or language.`},es:{language:`Idioma de las pistas`,search:`Buscar símbolo, letras o ejemplo`,symbol:`Símbolo IPA`,spelling:`Letras`,example:`Ejemplo`,hint:`Cómo pronunciar`,intro:`La IPA representa sonidos independientemente del idioma. Los símbolos, letras y ejemplos permanecen; el idioma de las pistas cambia solo la explicación. Esta guía es breve; la tabla completa está enlazada abajo. Los equivalentes rusos son aproximados.`,practice:`Lee el ejemplo → comprueba la lengua y los labios → pronuncia la frase entera. Abre la tabla IPA interactiva para escuchar símbolos individuales.`,sources:`Fuentes y sonidos`,empty:`No hay símbolos coincidentes. Prueba otra búsqueda o idioma.`}};function Et(e){let n=()=>oe[e],i=Tt[e],s=o(n().guideTitle,n().close);s.dialog.classList.add(`guide-dialog`),s.body.append(t(`p`,`guide-intro`,i.intro),t(`p`,`guide-practice muted`,i.practice));let c=e,l=t(`input`);l.type=`search`,l.placeholder=i.search,l.setAttribute(`aria-label`,i.search);let u=t(`div`,`guide-controls`),d=t(`table`,`guide-table`),f=t(`caption`,`sr-only`,n().guideTitle),p=t(`thead`),m=t(`tr`);for(let e of[i.symbol,i.spelling,i.example,i.hint]){let n=t(`th`,``,e);n.scope=`col`,m.append(n)}p.append(m);let h=t(`tbody`),g=t(`p`,`muted`,i.empty),_=t(`p`,`muted`,n().guideSeseo),v=()=>{h.replaceChildren();let e=wt(l.value);g.hidden=e.length>0;for(let n of e){let e=t(`tr`),r=t(`th`,`sound`,n.symbol===`͡`?`◌͡◌`:n.symbol===`̯`?`◌̯`:n.symbol);r.scope=`row`;let a=t(`td`);c===`ru`&&a.append(t(`strong`,``,n.russian)),a.append(t(`p`,`muted`,n.tip[c])),a.lang=c,a.dataset.label=i.hint;let o=t(`td`,``,n.spelling);o.dataset.label=i.spelling;let s=t(`td`,`guide-example`,n.example),l=n.example.match(/^(.*?)(\[[^\]]+\])$/u);l?.[1]!==void 0&&l[2]!==void 0&&s.replaceChildren(document.createTextNode(l[1]),t(`span`,`guide-transcription`,l[2])),s.dataset.label=i.example,e.append(r,o,s,a),h.append(e)}};u.append(a(i.language,r(Object.entries(se),c,e=>{c=e,v()})),a(i.search,l,`field guide-search`)),l.addEventListener(`input`,v),d.append(f,p,h);let y=t(`div`,`guide-overflow`);y.append(d),s.body.append(u,y,g,_,t(`h3`,``,i.sources));let b=t(`div`,`guide-sources`);for(let[e,n]of[[`International Phonetic Association · interactive sounds`,`https://www.internationalphoneticassociation.org/IPAcharts/IPA_charts_TI/IPA_charts_TI.html`],[`Cambridge Dictionary · English symbols`,`https://dictionary.cambridge.org/help/phonetics.html`],[`FundéuRAE · b, v, w`,`https://www.fundeu.es/recomendacion/bvw-pronunciacion/`],[`JIPA · Russian`,`https://doi.org/10.1017/S0025100300005090`],[`JIPA · Mexico City Spanish`,`https://doi.org/10.1017/S0025100316000232`]]){let r=t(`a`,`guide-source`,e);r.href=n,r.target=`_blank`,r.rel=`noopener noreferrer`,b.append(r)}s.body.append(b),v(),s.dialog.showModal()}var Dt=`espanol-text-ipa:library:v1`,Ot=`espanol-text-ipa:reading-position:v1`;function kt(e){try{let t=e.getItem(Ot);return new URLSearchParams(t&&t.length<=5e3?t:``)}catch{return new URLSearchParams}}function At(e,t){try{return e.setItem(Ot,t.toString()),!0}catch{return!1}}function jt(e,t=[]){try{let n=e.getItem(Dt);return{library:n?P(JSON.parse(n)):h(t),error:!1}}catch{return{library:h(t),error:!0}}}function Mt(e,t){try{return e.setItem(Dt,JSON.stringify(t)),!0}catch{return!1}}var Nt=`espanol-text-ipa:preferences:v1`,Pt=class{queue=Promise.resolve(!0);local;database;constructor(e,t){this.local=e,this.database=t}async load(e=[]){if(this.database){let t;try{t=await this.database.read()}catch{return{...jt(this.local,e),error:!0,existing:this.hasLegacy()}}if(t!==void 0)try{return{library:P(t),error:!1,existing:!0}}catch{return{...jt(this.local,e),error:!0,existing:!0}}}let t=jt(this.local,e),n=this.hasLegacy();return!t.error&&n&&this.database&&await this.save(t.library),{...t,existing:n}}save(e){let t=structuredClone(e);return this.queue=this.queue.then(async()=>{if(!this.database)return Mt(this.local,t);try{await this.database.write(t);try{this.local.removeItem?.(Dt)}catch{}try{this.local.setItem(Nt,JSON.stringify({settings:t.settings,activeId:t.activeId}))}catch{}return!0}catch{return!1}}),this.queue}hasLegacy(){try{return this.local.getItem(Dt)!==null}catch{return!1}}};function Ft(e){let t,n=()=>(t??=new Promise((n,r)=>{let i=e.open(`text-ipa`,1);i.onupgradeneeded=()=>i.result.createObjectStore(`library`),i.onerror=()=>r(i.error),i.onblocked=()=>r(Error(`STORAGE_BLOCKED`)),i.onsuccess=()=>{let e=i.result;e.onversionchange=()=>{e.close(),t=void 0},n(e)}}).catch(e=>{throw t=void 0,e}),t);return{async read(){let e=await n();return new Promise((t,n)=>{let r=e.transaction(`library`,`readonly`),i=r.objectStore(`library`).get(`current`);r.oncomplete=()=>t(i.result),r.onabort=()=>n(r.error),r.onerror=()=>n(r.error)})},async write(e){let t=await n();await new Promise((n,r)=>{let i=t.transaction(`library`,`readwrite`);i.objectStore(`library`).put(e,`current`),i.oncomplete=()=>n(),i.onabort=()=>r(i.error),i.onerror=()=>r(i.error)})}}}var It=N(JSON.parse(Ye));function Lt(e,t){if(e.id!==t.id||e.language!==t.language)return!1;let n=e.language===`es`&&t.dialect===`es-ES`&&e.dialect===`es-419`;if(e.dialect!==t.dialect&&!n)return!1;let r=!1,i=(e,t)=>{e.text===t.text&&e.ipaStatus!==`reviewed`&&(!e.ipa.trim()&&t.ipa&&(e.ipa=t.ipa,e.ipaStatus=`draft`,r=!0),e.ipa===t.ipa&&!E(e)&&E(t)&&(e.wordIpa=structuredClone(t.wordIpa),r=!0))};for(let r of e.phrases){let a=t.phrases.find(e=>e.id===r.id);if(a){i(r,n?{...a,ipa:a.ipa.replace(/θ/g,`s`),wordIpa:a.wordIpa?.map(e=>({...e,ipa:e.ipa.replace(/θ/g,`s`)}))}:a);for(let n of y(t)){if(n!==e.language&&x(e,n)!==x(t,n))continue;let o=r.translations?.[n];o&&i(o,S(t,a,n))}}}return r}async function Rt(e,t,n){let r=T(e),i=[...new Set(r)],a=new Map;for(let e=0;e<i.length;e+=40){let r=i.slice(e,e+40),o=await at({texts:r,language:t,dialect:n});if(o.some(e=>!e.trim()))throw Error(`ENGINE_FAILED`);r.forEach((e,t)=>a.set(e,o[t]))}return O(r.map(e=>({word:e,ipa:a.get(e)})),e)}var zt=class{deadline=0;pausedRemaining;total=0;running=!1;get paused(){return this.pausedRemaining!==void 0}remaining(e){return this.running?Math.max(0,this.deadline-e):this.pausedRemaining??this.total}start(e,t,n=!1){let r=n&&this.paused?this.pausedRemaining:e;return n&&this.paused||(this.total=e),this.pausedRemaining=void 0,this.deadline=t+r,this.running=!0,r}pause(e){this.running&&=(this.pausedRemaining=this.remaining(e),!1)}reset(){this.deadline=0,this.pausedRemaining=void 0,this.total=0,this.running=!1}};function Bt(e){if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return null;let t=e.key.toLowerCase();return[`ArrowLeft`,`ArrowUp`,`KeyW`,`KeyA`].includes(e.code)||[`arrowleft`,`arrowup`,`w`,`a`,`ц`,`ф`].includes(t)?`previous`:[`ArrowRight`,`ArrowDown`,`KeyS`,`KeyD`].includes(e.code)||[`arrowright`,`arrowdown`,`s`,`d`,`ы`,`в`].includes(t)?`next`:[`Comma`,`Home`].includes(e.code)||[`<`,`,`,`б`,`home`].includes(t)?`first`:[`Period`,`End`].includes(e.code)||[`>`,`.`,`ю`,`end`].includes(t)?`last`:[`KeyP`,`Space`].includes(e.code)||[`p`,`з`,` `].includes(t)?e.repeat?null:`toggle`:null}function Vt(e,n,r,s){let c=o(n.columnSettings,n.close),l=t(`form`),u=t(`input`);u.value=e.language,u.maxLength=35,u.required=!0;let d=t(`input`);d.value=y(e).filter(t=>t!==e.language).join(`, `),d.maxLength=300,d.placeholder=`en, ru, fr`;let p=t(`p`,`error`);p.setAttribute(`role`,`alert`),l.append(t(`p`,`muted`,n.columnsHint),a(n.sourceLanguageCode,u),a(n.columnLanguageCodes,d),p);let m=i(n.applyColumns,()=>{});m.type=`submit`,l.append(m),l.addEventListener(`submit`,t=>{t.preventDefault();try{let t=g(u.value.trim()),n=d.value.split(`,`).map(e=>e.trim()).filter(Boolean).map(g);if(n.length>7||new Set([t,...n]).size!==n.length+1)throw Error(`INVALID_FILE`);let r=structuredClone(e);if(r.columnLanguages=[t,...n],t!==e.language){r.language=t,r.dialect=_(t)?f[t][0]:t;for(let[n,i]of r.phrases.entries()){let r=e.phrases[n],a=S(e,r,t);i.translations??={},i.translations[e.language]={text:r.text,ipa:r.ipa,ipaStatus:r.ipaStatus,...r.wordIpa?{wordIpa:r.wordIpa}:{}},delete i.translations[t],i.text=a.text,i.ipa=a.ipa,i.ipaStatus=a.ipaStatus,a.wordIpa?i.wordIpa=a.wordIpa:delete i.wordIpa}}c.dialog.close(),s(r)}catch{p.textContent=n.invalidColumns}}),l.lang=r,c.body.append(l),c.dialog.showModal()}async function Ht(){let e=document.querySelector(`#app`),n={getItem:e=>window.localStorage.getItem(e),setItem:(e,t)=>window.localStorage.setItem(e,t),removeItem:e=>window.localStorage.removeItem(e)},s=new Pt(n,typeof indexedDB>`u`?void 0:Ft(indexedDB)),c=await s.load(navigator.languages),l=c.library,f=c.error;if(!c.error){let e=!1,t=new URL(window.location.href).searchParams.get(`project`);(!c.existing||t===It.id)&&l.projects.length<300&&!l.projects.some(e=>e.id===It.id)&&(l.projects.push(structuredClone(It)),l.activeId??=It.id,e=!0);for(let t of l.projects)e=Lt(t,It)||e;e&&(f=!await s.save(l))}let p=c.error?oe[l.settings.locale].corrupt:f?oe[l.settings.locale].storageError:``,m=!1,h=0,v=!1,w=!0,O=0,k=0,A=!1,j=null,M=``,N=``,F=!1,I=!1,re,R,z=new zt,B=0,ce=!1,le=[],de=new Set,pe=new Set,me=Promise.resolve(),he=new xt(window),ge=null,_e=De({example:It,create:Be,rehearse:()=>{let e=l.projects.find(e=>e.id===It.id);e&&l.activeId!==e.id&&we(e),$e()},skip:()=>{$e(),document.querySelector(`.sidebar button`)?.focus({preventScroll:!0})},speak:(e,t,n)=>et(e,t,n)}),V=()=>oe[l.settings.locale],H=()=>l.projects.find(e=>e.id===l.activeId),U=()=>H()?.phrases.find(e=>e.id===j);function W(){le.push(JSON.stringify(l)),le.length>20&&le.shift()}function G(e,t=`warning`){d(e,t)}function K(){let e=H();e&&(e.updatedAt=new Date().toISOString()),ye();let t=document.querySelector(`#undo-button`);t&&(t.disabled=A||!le.length),Oe()}function ve(){let e=document.querySelector(`#save-status`);e&&(e.textContent=m?V().saving:f?V().unsaved:V().saved,e.classList.toggle(`failure`,f&&!m))}function ye(){let e=++h;m=!0,ve(),s.save(l).then(t=>{e===h&&(m=!1,f=!t,ve(),t||G(V().storageError,`error`))})}function be(e){let t=e instanceof Error?e.message:``,n=V();return{INVALID_FILE:n.invalid,FILE_TOO_LARGE:n.tooLarge,EMPTY_TEXT:n.emptyText,ENGINE_MISSING:n.engineMissing,ENGINE_BUSY:n.engineBusy,ENGINE_TIMEOUT:n.engineError,ENGINE_FAILED:n.engineError,STALE:n.stale}[t]??n.error}function q(e=!0){clearTimeout(re),clearInterval(R),e?z.reset():z.pause(performance.now()),I=!1,`speechSynthesis`in window&&speechSynthesis.cancel(),ce=!1}function xe(){return{projectId:l.activeId,block:M,phraseId:j,query:N,focus:F,ipaDisplay:l.settings.ipaDisplay}}function J(e=`replace`){if(!N&&M&&U()&&U().block!==M){M=U().block;let e=document.querySelector(`.block-select .custom-select`);e&&(e.value=M)}if(he.write(bt(new URL(window.location.href),xe()),e),!c.error){let e=new URL(bt(new URL(window.location.origin),xe()),window.location.origin).searchParams;At(n,e)||(f=!0,G(V().storageError,`error`)),ye()}Ce()}function Se(e=!1){q();let t=new URL(window.location.href).searchParams,r=yt(e?_t(t,kt(n)):t,l);l.activeId=r.state.projectId,M=r.state.block,j=r.state.phraseId,N=r.state.query,F=r.state.focus,r.state.ipaDisplay!==l.settings.ipaDisplay&&(l.settings.ipaDisplay=r.state.ipaDisplay,ye()),r.corrected&&(p=V().linkAdjusted),J()}function Ce(){let e=document.querySelector(`#navigation-back`),t=document.querySelector(`#navigation-forward`);e&&(e.disabled=!he.canBack),t&&(t.disabled=!he.canForward);let n=document.querySelector(`.navigation-trail`),r=H(),i=U();n&&r&&(n.textContent=[r.title,M||V().allBlocks,i?V().selected+` `+(r.phrases.indexOf(i)+1):``].filter(Boolean).join(` / `),n.title=n.textContent)}function we(e){q(),l.activeId=e.id,j=e.phrases[0]?.id??null,M=``,N=``,J(`push`),Z()}function Te(){return vt(H()?.phrases??[],``,N)}function Ee(){M&&!H()?.phrases.some(e=>e.block===M)&&(M=``);let e=Te();e.some(e=>e.id===j)||(j=e[0]?.id??null),j||(F=!1)}function Oe(){let e=H();if(!e)return;let t=e.phrases.filter(e=>e.done).length,n=e.phrases.reduce((e,t)=>e+t.text.trim().split(/\s+/).filter(Boolean).length,0),r=document.querySelector(`#stats`);r&&(r.textContent=n+` `+V().words+` · `+e.phrases.length+` `+V().phrases+` · `+t+`/`+e.phrases.length+` `+V().practiced);let i=document.querySelector(`#practice-progress`);i&&(i.max=e.phrases.length,i.value=t)}function Ae(e,n,r){let i=new Blob([n],{type:r}),a=URL.createObjectURL(i),o=t(`a`);o.href=a,o.download=e,o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function je(){let e=le.pop();e&&(q(),l=JSON.parse(e),j=H()?.phrases[0]?.id??null,M=``,N=``,K(),Z())}function Me(e,t,n){let r=L(l.projects,e);if(!r.added&&!t){let t=l.projects.find(t=>e.some(e=>ne(e)===ne(t)));t&&we(t),G(V().duplicate);return}W(),l.projects=r.projects,t&&(l.settings=t);let i=r.projects.find(e=>e.id===n)??r.projects[r.projects.length-1];i?(we(i),K()):(q(),l.activeId=null,K(),Z()),G(V().imported+`: `+r.added,`success`)}async function Pe(e,t){try{let n=[],r,i;for(let a of e){if(a.size>26214400)throw Error(`FILE_TOO_LARGE`);let e=await a.text();if(n.push(...te(e,a.name,t)),a.name.toLowerCase().endsWith(`.json`)){let t=JSON.parse(e);if(t.schemaVersion===1){let e=P(t);r=e.settings,i=e.activeId}}}Me(n,r,i)}catch(e){G(be(e),`error`)}}function Le(e){if(!e.length)return;if(e.every(e=>e.name.toLowerCase().endsWith(`.json`))){Pe(e,`es`);return}let n=Re(V().import),o=r(Object.entries(se),H()?.language??`es`,()=>{});n.body.append(t(`p`,`muted`,e.map(e=>e.name).join(`, `)),a(V().textLanguage,o)),n.body.append(i(V().import,()=>{let t=o.value;n.dialog.close(),Pe(e,t)},`button primary`)),n.dialog.showModal()}function Re(e){return o(e,V().close)}function Be(){let e=Re(V().new),n=t(`form`);n.append(t(`p`,`muted`,V().newHint));let r=t(`input`);r.required=!0,r.maxLength=200,r.placeholder=V().titlePlaceholder;let o=t(`input`);o.value=`es`,o.maxLength=35,o.required=!0;let s=t(`input`);s.placeholder=`en, ru`,s.maxLength=300;let c=t(`textarea`,`import-text`);c.required=!0,c.maxLength=5e5,c.placeholder=V().textPlaceholder.replace(/\n/g,`
`),n.append(a(V().project,r),a(V().sourceLanguageCode,o),a(V().columnLanguageCodes,s),a(V().paste,c));let u=t(`p`,`error`);u.setAttribute(`role`,`alert`),n.append(u);let d=t(`div`,`actions`),f=t(`button`,`button primary`,V().create);f.type=`submit`,d.append(i(V().cancel,()=>e.dialog.close()),f),n.append(d),n.addEventListener(`submit`,t=>{t.preventDefault();try{let t=g(o.value.trim()),n=s.value.split(`,`).map(e=>e.trim()).filter(Boolean).map(g);if(n.length>7||new Set([t,...n]).size!==n.length+1)throw Error(`INVALID_FILE`);let i=ee(r.value,c.value,t);i.columnLanguages=[t,...n],l.settings.showTranslation=n.length>0,Me([i]),e.dialog.close()}catch(e){u.textContent=be(e)}}),e.body.append(n),e.dialog.showModal(),r.focus()}function Ve(){Et(l.settings.locale)}function Ue(e,n,r,i,o){let s=t(`input`);s.type=`range`,s.dataset.readingSetting=n,s.min=String(r),s.max=String(i),s.step=String(o),s.value=String(l.settings[n]);let c=t(`output`,``,s.value),u=t(`div`,`range-control`);return u.append(s,c),s.addEventListener(`input`,()=>{l.settings[n]=Number(s.value),c.value=s.value;for(let e of document.querySelectorAll(`input[data-reading-setting="`+n+`"]`)){e.value=s.value;let t=e.parentElement?.querySelector(`output`);t&&(t.value=s.value)}document.documentElement.style.setProperty(`--reading-size`,l.settings.fontSize+`px`),document.documentElement.style.setProperty(`--ipa-size`,l.settings.ipaFontSize+`px`),Y(),K(),I?Ye():z.reset()}),s.addEventListener(`change`,()=>X()),a(e,u)}function We(e){let t=Te(),n=t[t.findIndex(e=>e.id===j)+e];n?(z.reset(),j=n.id,J(I?`replace`:`push`),I&&Ye(),X(),Je(!I&&l.settings.scrollToPhrase),I&&document.querySelector(`#reader`)?.scrollIntoView({behavior:`instant`,block:`nearest`})):I&&(q(),X())}function Je(e=!0){for(let e of document.querySelectorAll(`.phrase-row`))e.classList.toggle(`selected`,e.dataset.id===j);e&&document.querySelector(`.phrase-row.selected`)?.scrollIntoView({behavior:`instant`,block:`nearest`})}function Ye(e=!1){clearTimeout(re),clearInterval(R);let t=U();if(!t||!I)return;B=ie(S(H(),t,b(H())).text,l.settings.wpm,t.pauseMs,l.settings.pauseMultiplier);let n=z.start(B,performance.now(),e);B=z.total,re=setTimeout(()=>We(1),n),R=setInterval(Xe,100),Xe()}function Xe(){let e=z.remaining(performance.now()),t=document.querySelector(`#timer-countdown`),n=document.querySelector(`#timer-progress`);t&&I&&(t.textContent=(e/1e3).toFixed(1)+` `+V().seconds),n&&I&&(n.max=B,n.value=e)}function Ze(e,t=!1){if(N||t){z.reset();let t=H()?.phrases??[];j=(e===`first`?t[0]:t.at(-1))?.id??null,N=``,M=``,J(`push`),I&&Ye(),Z(),Je(l.settings.scrollToPhrase);return}let n=Te(),r=n.findIndex(e=>e.id===j);We((e===`first`?0:n.length-1)-r)}function Qe(){I?q(!1):(`speechSynthesis`in window&&speechSynthesis.cancel(),ce=!1,I=!0,Ye(!0)),X(),document.querySelector(`#reader`)?.scrollIntoView({behavior:`instant`,block:`nearest`})}function $e(){let e=matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.querySelector(`.layout`)?.scrollIntoView({behavior:e?`instant`:`smooth`,block:`start`})}function et(e,t,n){q();let r=`speechSynthesis`in window?ht(speechSynthesis.getVoices(),t,n):void 0;if(!r){G(V().noVoice);return}let i=new SpeechSynthesisUtterance(e);i.voice=r,i.lang=r.lang,i.rate=l.settings.rate,speechSynthesis.speak(i)}function tt(){let e=U(),t=H();if(!e||!t)return;if(q(),!(`speechSynthesis`in window)){G(V().noVoice),X();return}let n=b(t);if(!S(t,e,n).text.trim()){G(V().noTranslation),X();return}let r=ht(speechSynthesis.getVoices(),n,x(t,n));if(!r){G(V().noVoice),X();return}let i=new SpeechSynthesisUtterance(S(t,e,n).text);i.voice=r,i.lang=r.lang,i.rate=l.settings.rate,ce=!0,i.onend=()=>{ce=!1,X()},i.onerror=()=>{ce=!1,G(V().noVoice),X()},speechSynthesis.speak(i),X()}function X(){let e=document.querySelector(`#reader`);if(!e)return;let t=document.activeElement,n=t instanceof HTMLInputElement&&t.closest(`.reader-pace`)!==null,r=t instanceof HTMLButtonElement&&e.contains(t)?t.getAttribute(`aria-label`):null;e.replaceChildren();let i=U(),a=H();i&&a&&(ze(e,{project:a,phrase:i,copy:V(),playing:I,timerPaused:z.paused,paceControl:Ue(V().pace+` · `+V().wpm,`wpm`,60,240,5),timerTotal:I||z.paused?B:ie(S(H(),i,b(H())).text,l.settings.wpm,i.pauseMs,l.settings.pauseMultiplier),timerRemaining:I||z.paused?z.remaining(performance.now()):void 0,voiceSpeaking:ce,focusMode:F,showTranslation:l.settings.showTranslation,locale:l.settings.locale,ipaDisplay:l.settings.ipaDisplay,move:We,jump:Ze,timer:Qe,listen:()=>{ce?(q(),X()):tt()},focus:()=>{F=!F,J(`push`),Z()}}),r&&Array.from(e.querySelectorAll(`button`)).find(e=>e.getAttribute(`aria-label`)===r)?.focus({preventScroll:!0}),n&&e.querySelector(`.reader-pace input`)?.focus({preventScroll:!0}),nt(a,i))}function nt(e,t){if(l.settings.ipaDisplay!==`above`||!v||A)return;let n=l.settings.showTranslation?y(e):[b(e)];for(let r of n){if(!_(r))continue;let n=S(e,t,r);if(!n.ipa.trim()||D(n))continue;let i=x(e,r),a={text:n.text,ipa:n.ipa,ipaStatus:n.ipaStatus},o=JSON.stringify([e.id,t.id,r,i,a]);de.has(o)||pe.has(o)||(de.add(o),me=me.then(async()=>{try{if(A||H()!==e||U()!==t||l.settings.ipaDisplay!==`above`)return;let n=await Rt(a.text,r,i),o=S(e,t,r);if(A||H()!==e||U()!==t||x(e,r)!==i||o.text!==a.text||o.ipa!==a.ipa||o.ipaStatus!==a.ipaStatus)return;C(e,t,r).wordIpa=n,K(),X()}catch{pe.add(o)}finally{de.delete(o)}}))}}async function it(){let e=H();if(!e||A)return;let t=y(e).filter(_).map(t=>{let n=e.phrases.filter(n=>{let r=S(e,n,t);return r.text.trim()&&(r.ipaStatus!==`reviewed`||!E(r))}).map(n=>({id:n.id,version:S(e,n,t)}));return{code:t,dialect:x(e,t),rows:n,words:[...new Set(n.flatMap(e=>T(e.version.text)))]}});if(!t.some(e=>e.rows.length))return;q();let n=structuredClone(e);A=!0,O=0,k=t.reduce((e,t)=>e+t.rows.filter(e=>e.version.ipaStatus!==`reviewed`).length+t.words.length,0),Z();try{let e=async(e,t,n)=>{let r=[];for(let i=0;i<e.length;i+=40){let a=e.slice(i,i+40);r.push(...await at({texts:a,language:t,dialect:n})),O+=a.length;let o=document.querySelector(`#generation-progress`);o&&(o.value=O);let s=document.querySelector(`#generation-label`);s&&(s.textContent=V().generating+` `+O+`/`+k)}return r},r=[];for(let n of t){let t=n.rows.filter(e=>e.version.ipaStatus!==`reviewed`),i=await e(t.map(e=>e.version.text),n.code,n.dialect),a=new Map(t.map((e,t)=>[e.id,i[t]])),o=await e(n.words,n.code,n.dialect),s=new Map(n.words.map((e,t)=>[e,o[t]]));for(let e of n.rows)r.push({id:e.id,code:n.code,ipa:a.get(e.id)??e.version.ipa,reviewed:e.version.ipaStatus===`reviewed`,wordIpa:T(e.version.text).map(e=>({word:e,ipa:s.get(e)}))})}let i=l.projects.find(e=>e.id===n.id);if(!i||JSON.stringify(i)!==JSON.stringify(n))throw Error(`STALE`);W();for(let e of r){let t=C(i,i.phrases.find(t=>t.id===e.id),e.code);t.ipa=e.ipa,t.ipaStatus=e.reviewed?`reviewed`:`draft`,t.wordIpa=e.wordIpa}K(),G(V().ready,`success`)}catch(e){G(be(e),`error`)}finally{A=!1,Z()}}function ot(){if(!ge)return;ge.replaceChildren(),Ee(),J();let e=H();if(!e)return;let n=document.querySelector(`.column-headings`);n&&(n.hidden=!!(e.columnLanguages&&l.settings.showTranslation));let r=Te();r.length?(He(ge,{project:e,rows:r,focusedId:j,focused:()=>j,showTranslation:l.settings.showTranslation,locale:l.settings.locale,ipaDisplay:l.settings.ipaDisplay,focusMode:F,busy:A,copy:V(),checkpoint:W,changed:K,reader:X,select:e=>{q(),j=e.id,J(`push`),X(),Je()},remove:t=>{e.phrases.length!==1&&(W(),e.phrases=e.phrases.filter(e=>e.id!==t.id),Ee(),K(),ot(),X())}}),X()):(ge.append(t(`p`,`empty-search`,V().emptySearch)),X())}function Z(){Ee();let n=document.activeElement?.closest(`.custom-select`),r=n?[...document.querySelectorAll(`.custom-select`)].indexOf(n):-1,i=document.querySelector(`details.settings`)?.open??!1,a=V();document.documentElement.lang=l.settings.locale,document.title=`Text IPA · `+a.guide;let o=document.querySelector(`meta[name="description"]`);o&&(o.content=a.tagline+` `+a.about),document.documentElement.dataset.theme=l.settings.theme,document.documentElement.style.setProperty(`--reading-size`,l.settings.fontSize+`px`),document.documentElement.style.setProperty(`--ipa-size`,l.settings.ipaFontSize+`px`),document.body.classList.toggle(`focus-mode`,F),e.setAttribute(`aria-busy`,String(A)),e.replaceChildren();let s=ue({settings:l.settings,copy:a,locale:e=>{q(),l.settings.locale=e,p=``,K(),Z()},theme:e=>{l.settings.theme=e,K(),Z()},preference:(e,t)=>{l.settings[e]=t,K(),Ke(l.settings,V()),e===`showTranslation`&&ot()},display:e=>{pe.clear(),l.settings.ipaDisplay=e,K(),J(`push`),ot()},directionColor:e=>{l.settings.stageDirectionColor=e,K(),Ke(l.settings,V())},guide:Ve});_e.update(l.settings.locale,l.settings.theme),e.append(s,_e.element),u(a.close),p&&=(G(p,c.error||f?`error`:`warning`),``);let d=t(`div`,`layout`),m=fe({library:l,copy:a,busy:A,engine:w?a.loading:v?a.localEngine:a.noEngine,toggle:()=>{l.settings.sidebarCollapsed=!l.settings.sidebarCollapsed,K(),Ke(l.settings,V())},create:Be,import:Le,activate:we,examples:()=>ft(a,Le,e=>G(be(e),`error`)),export:()=>{let e=H();e&&Ae(e.title+`.json`,JSON.stringify(e,null,2)+`
`,`application/json`)}}),h=H(),g=ae({project:h,library:l,copy:a,block:M,query:N,busy:A,engineAvailable:v,canUndo:le.length>0,generatedCount:O,generationTotal:k,create:Be,guide:Ve,columns:()=>{h&&Vt(h,a,l.settings.locale,e=>{q(),W(),l.projects=l.projects.map(t=>t.id===e.id?e:t),l.settings.showTranslation=!0,K(),Z()})},checkpoint:W,changed:K,generate:it,undo:je,range:Ue,dialectLabel:st,download:Ae,remove:()=>{h&&(q(),W(),l.projects=l.projects.filter(e=>e.id!==h.id),l.activeId=l.projects[0]?.id??null,M=``,j=null,N=``,K(),Z())},readingLanguage:e=>{h&&y(h).includes(e)&&(q(),h.readingLanguage=e,K(),Z())},dialect:e=>{if(!h)return;q(),W();let t=b(h);t===h.language?h.dialect=e:(h.pronunciations??={},h.pronunciations[t]=e),h.phrases.forEach(e=>{let n=C(h,e,t);n.ipa=``,n.ipaStatus=`empty`,delete n.wordIpa}),t===h.language&&Lt(h,It),K(),Z()},jumpBlock:e=>{if(!h)return;q(),M=e,N=``;let t=document.querySelector(`#search`);t&&(t.value=``),j=h.phrases.find(t=>!e||t.block===e)?.id??null,J(`push`),ot(),Je()},search:(e,t)=>{q(),N=e,Ee(),J(t),ot()},add:()=>{if(!h)return;W();let e={id:crypto.randomUUID(),block:M,text:a.addText,ipa:``,ipaStatus:`empty`,pauseMs:1e3,done:!1,note:``};h.phrases.push(e),j=e.id,N=``,K(),Z(),Je();let t=document.querySelector(`.phrase-row.selected`);t?.classList.add(`just-added`),t?.querySelector(`.phrase-text`)?.focus({preventScroll:!0})}});ge=g.rows;let _=g.main;d.append(m,_),e.append(d);let x=Ne(a,f,Ve,()=>{ke().then(e=>G(e?V().designCopied:V().designCopyFailed,e?`success`:`error`))});e.append(x),Ge(x);let S=Fe(a);e.append(S),Ie(S),ve();let T=document.querySelector(`details.settings`);T&&(T.open=i),Ke(l.settings,a),qe(s),h||J(),Ce(),h&&(ot(),Oe()),r>=0&&document.querySelectorAll(`.custom-select`)[r]?.querySelector(`.select-trigger`)?.focus({preventScroll:!0})}function st(e){return{"es-ES":V().esSpain,"es-419":V().esSeseo,"en-GB":V().enGb,"en-US":V().enUs,"ru-RU":V().ruRu}[e]??e}document.addEventListener(`keydown`,e=>{if(document.querySelector(`dialog[open]`)||e.target instanceof HTMLElement&&(e.target.matches(`input,textarea,select,button,summary,a`)||e.target.isContentEditable))return;let t=Bt(e);t&&H()?(e.preventDefault(),t===`toggle`?Qe():t===`previous`?We(-1):t===`next`?We(1):Ze(t,!0)):e.key===`Escape`&&F&&(F=!1,J(`push`),Z())}),window.addEventListener(`beforeunload`,e=>{(f||m)&&l.projects.length&&(e.preventDefault(),e.returnValue=``)}),window.addEventListener(`popstate`,e=>{he.restore(e.state),Se(),Z()}),Se(!0),Z(),mt(()=>l.settings.locale,e=>G(e,`warning`)),rt().then(e=>{v=e,w=!1,Z()}),`speechSynthesis`in window&&speechSynthesis.getVoices(),document.fonts.ready.then(()=>Y()),document.fonts.addEventListener(`loadingdone`,()=>Y()),window.addEventListener(`resize`,()=>Y())}Ht()})();