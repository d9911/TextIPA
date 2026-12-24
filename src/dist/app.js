(function(){var e=class{items=[];sequence=0;add(e,t){if(!e.trim())return;let n=this.items.find(n=>n.text===e&&n.kind===t);if(n)return n;let r={id:++this.sequence,text:e,kind:t};return this.items.push(r),r}remove(e){this.items=this.items.filter(t=>t.id!==e)}};function J(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var ca;function la(e,t,n){let r=J(`div`,`custom-select`),i=J(`button`,`select-trigger`);i.type=`button`,i.setAttribute(`role`,`combobox`),i.setAttribute(`aria-haspopup`,`listbox`),i.setAttribute(`aria-expanded`,`false`);let a=J(`span`,`select-value`);a.id=`select-value-`+crypto.randomUUID();let o=J(`span`,`select-arrow`,`⌄`);o.setAttribute(`aria-hidden`,`true`),i.append(a,o);let s=J(`div`,`select-options`);s.id=`select-options-`+crypto.randomUUID(),s.setAttribute(`role`,`listbox`),s.setAttribute(`popover`,`auto`),i.setAttribute(`aria-controls`,s.id);let c=e.some(([e])=>e===t)?t:e[0]?.[0]??``,l=Math.max(0,e.findIndex(([e])=>e===c)),u=!1,d=e.map(([e,t],n)=>{let r=J(`div`,`select-option`);r.id=s.id+`-`+n,r.setAttribute(`role`,`option`),r.dataset.value=e;let i=J(`span`,`select-check`,`✓`);return i.setAttribute(`aria-hidden`,`true`),r.append(J(`span`,``,t),i),r.addEventListener(`pointermove`,()=>{l=n,p()}),r.addEventListener(`click`,()=>_(n)),s.append(r),r}),f=()=>{a.textContent=e.find(([e])=>e===c)?.[1]??``,d.forEach((t,n)=>t.setAttribute(`aria-selected`,String(e[n]?.[0]===c)))},p=()=>{d.forEach((e,t)=>e.classList.toggle(`highlighted`,t===l)),i.setAttribute(`aria-activedescendant`,d[l]?.id??``),d[l]?.scrollIntoView({block:`nearest`})},m=()=>{let t=i.getBoundingClientRect(),n=window.innerHeight-t.bottom-12,r=Math.min(280,Math.max(n,t.top-12));s.style.width=Math.min(Math.max(t.width,180),window.innerWidth-24)+`px`,s.style.maxHeight=r+`px`,s.style.left=Math.min(t.left,window.innerWidth-parseFloat(s.style.width)-12)+`px`,s.style.top=(n>=Math.min(280,e.length*44+16)?t.bottom+8:Math.max(12,t.top-Math.min(r,s.scrollHeight)-8))+`px`},h=()=>{u&&s.hidePopover()},g=()=>{i.disabled||u||(ca?.(),l=Math.max(0,e.findIndex(([e])=>e===c)),s.showPopover(),u=!0,ca=h,i.setAttribute(`aria-expanded`,`true`),r.classList.add(`is-open`),m(),p())};function _(t){let r=e[t]?.[0];if(r===void 0)return;let a=c!==r;c=r,f(),h(),i.focus(),a&&n(r)}return s.addEventListener(`beforetoggle`,e=>{e.newState===`closed`&&(u=!1,i.setAttribute(`aria-expanded`,`false`),i.removeAttribute(`aria-activedescendant`),r.classList.remove(`is-open`),ca===h&&(ca=void 0))}),i.addEventListener(`click`,()=>u?h():g()),i.addEventListener(`keydown`,t=>{if([`ArrowDown`,`ArrowUp`,`Home`,`End`,`Enter`,` `,`Escape`].includes(t.key)){if(t.preventDefault(),t.key===`Escape`){h();return}if(t.key===`Enter`||t.key===` `){u?_(l):g();return}let n=u;g(),t.key===`Home`?l=0:t.key===`End`?l=e.length-1:n&&(l=(l+(t.key===`ArrowDown`?1:-1)+e.length)%e.length),p()}else if(t.key===`Tab`)h();else if(t.key.length===1){let n=e.findIndex(([,e],n)=>n>l&&e.toLocaleLowerCase().startsWith(t.key.toLocaleLowerCase())),r=e.findIndex(([,e])=>e.toLocaleLowerCase().startsWith(t.key.toLocaleLowerCase()));(n>=0||r>=0)&&(g(),l=n>=0?n:r,p())}}),i.addEventListener(`blur`,()=>{r.contains(document.activeElement)||h()}),s.addEventListener(`pointerdown`,e=>e.preventDefault()),s.addEventListener(`toggle`,()=>{if(u){let e=new AbortController,t=()=>{r.isConnected&&u?m():e.abort()};window.addEventListener(`resize`,t,{signal:e.signal}),window.addEventListener(`scroll`,t,{capture:!0,signal:e.signal}),s.addEventListener(`beforetoggle`,()=>e.abort(),{once:!0})}}),Object.defineProperties(r,{value:{get:()=>c,set:t=>{e.some(([e])=>e===t)&&(c=t,f())}},disabled:{get:()=>i.disabled,set:e=>{i.disabled=e,e&&h()}}}),r.append(i,s),f(),r}function i(e,t,n=`button`,r=e){let i=J(`button`,n,e);if(e===`×`){i.textContent=``;let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.setAttribute(`viewBox`,`0 0 24 24`),e.setAttribute(`width`,`18`),e.setAttribute(`height`,`18`),e.setAttribute(`aria-hidden`,`true`);let t=document.createElementNS(e.namespaceURI,`path`);t.setAttribute(`d`,`M6 6l12 12M18 6L6 18`),t.setAttribute(`fill`,`none`),t.setAttribute(`stroke`,`currentColor`),t.setAttribute(`stroke-width`,`2`),t.setAttribute(`stroke-linecap`,`round`),e.append(t),i.append(e)}return i.type=`button`,i.setAttribute(`aria-label`,r),i.addEventListener(`click`,t),i}function a(e,t,n=`field`){let r=t.querySelector(`.select-trigger`),i=J(r?`div`:`label`,n),a=J(`span`,`field-label`,e);return a.id=`field-`+crypto.randomUUID(),(t.matches(`input,textarea`)?t:t.querySelector(`input`))?.setAttribute(`aria-labelledby`,a.id),r&&(r.setAttribute(`aria-labelledby`,a.id+` `+t.querySelector(`.select-value`).id),t.querySelector(`[role=listbox]`)?.setAttribute(`aria-labelledby`,a.id)),i.append(a,t),i}function o(e,t){let n=J(`dialog`),r=J(`div`,`dialog-heading`),a=J(`h2`,``,e);a.id=`dialog-title`,n.setAttribute(`aria-labelledby`,a.id),r.append(a,i(`×`,()=>n.close(),`icon-button`,t));let o=J(`div`,`dialog-body`);return n.append(r,o),document.body.append(n),n.addEventListener(`close`,()=>n.remove()),n.addEventListener(`click`,e=>{if(e.target===n){let t=n.getBoundingClientRect(),r=e;(r.clientX<t.left||r.clientX>t.right||r.clientY<t.top||r.clientY>t.bottom)&&n.close()}}),{dialog:n,body:o}}var s=new e,c=J(`div`,`toast-stack`),l=`Close`;function u(e){l=e;for(let t of c.querySelectorAll(`button`))t.setAttribute(`aria-label`,e);c.isConnected||document.body.append(c)}function d(e,t){let n=s.add(e,t);if(!n||c.querySelector(`[data-notice="${n.id}"]`))return;let r=J(`div`,`toast toast-${t}`);r.dataset.notice=String(n.id),r.setAttribute(`role`,t===`error`?`alert`:`status`),r.setAttribute(`aria-atomic`,`true`);let a=J(`span`,`toast-icon`,t===`success`?`✓`:t===`warning`?`!`:`×`);a.setAttribute(`aria-hidden`,`true`);let o=t===`success`?5500:1e4,u=0,d,f=()=>{d&&(clearTimeout(d),d=void 0,o=Math.max(0,o-(Date.now()-u)))},p=()=>{f(),s.remove(n.id),r.remove()},m=()=>{t===`error`||d||r.matches(`:hover`)||r.contains(document.activeElement)||(u=Date.now(),d=setTimeout(p,o))};r.append(a,J(`span`,`toast-message`,e),i(`×`,p,`toast-close`,l)),r.addEventListener(`pointerenter`,f),r.addEventListener(`pointerleave`,m),r.addEventListener(`focusin`,f),r.addEventListener(`focusout`,()=>queueMicrotask(m)),r.addEventListener(`keydown`,e=>{e.key===`Escape`&&p()}),c.append(r),m()}var f={es:[`es-ES`,`es-419`],en:[`en-GB`,`en-US`],ru:[`ru-RU`]},p={stageDirectionColor:`#e89b44`,locale:`ru`,theme:`system`,fontSize:25,ipaFontSize:28,wpm:110,rate:.85,pauseMultiplier:1,scrollToPhrase:!1,headerSticky:!0,sidebarCollapsed:!1,showTranslation:!1,ipaDisplay:`above`};function m(e){for(let t of e){let e=t.toLowerCase().split(`-`)[0];if(e===`ru`||e===`es`||e===`en`)return e}return`ru`}function h(e=[]){return{schemaVersion:1,projects:[],activeId:null,settings:{...p,locale:m(e)}}}function g(e){if(!e||e.length>35)throw Error(`INVALID_FILE`);try{return Intl.getCanonicalLocales(e)[0]}catch{throw Error(`INVALID_FILE`)}}function _(e){return e===`es`||e===`en`||e===`ru`}function v(e,t){try{return new Intl.DisplayNames([t],{type:`language`}).of(e)??e}catch{return e}}function y(e){return[...new Set([e.language,...e.columnLanguages??(e.translationLanguage?[e.translationLanguage]:[])])]}function b(e){return y(e).includes(e.readingLanguage??``)?e.readingLanguage:e.language}function x(e,t){return t===e.language?e.dialect:e.pronunciations?.[t]??(_(t)?f[t][0]:t)}function S(e,t,n){return n===e.language?t:t.translations?.[n]??{text:n===e.translationLanguage?t.translation??``:``,ipa:``,ipaStatus:`empty`}}function C(e,t,n){if(n===e.language)return t;let r=S(e,t,n);return t.translations??={},t.translations[n]=r,r}function w(e){return(e.match(/\s+|\S+/gu)??[]).map(e=>({text:e,word:/[\p{L}\p{N}]/u.test(e)}))}function T(e){return w(e).filter(e=>e.word).map(e=>e.text)}function E(e){let t=T(e.text);return t.length>0&&e.wordIpa?.length===t.length&&t.every((t,n)=>e.wordIpa?.[n]?.word===t)}function D(e){if(E(e))return e.wordIpa;let t=/^\[([^\[\]]+)\]$/.exec(e.ipa.trim());if(!t)return;let n=t[1].trim().split(/\s+/u),r=T(e.text);if(r.length&&n.length===r.length&&!n.some(e=>!/[\p{L}\p{N}]/u.test(e)))return r.map((e,t)=>({word:e,ipa:`[`+n[t]+`]`}))}function O(e,t){let n=T(t);if(!Array.isArray(e)||e.length!==n.length||e.length>1500)throw Error(`INVALID_FILE`);return e.map((e,t)=>{if(!e||typeof e!=`object`||e.word!==n[t]||typeof e.ipa!=`string`||e.ipa.length>500||!e.ipa.trim())throw Error(`INVALID_FILE`);return{word:e.word,ipa:e.ipa}})}var k=[`ru`,`en`,`es`],A=[`empty`,`draft`,`reviewed`];function j(e){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`INVALID_FILE`);return e}function M(e,t){if(typeof e!=`string`||e.length>t)throw Error(`INVALID_FILE`);return e}function N(e){let t=j(e),n=g(M(t.language,35)),r=g(M(t.dialect,35));if((_(n)?!f[n].includes(r):r.split(`-`)[0]!==n.split(`-`)[0])||!Array.isArray(t.phrases)||t.phrases.length>1e4)throw Error(`INVALID_FILE`);let i=new Set,a=t.phrases.map(e=>{let t=j(e),r=M(t.id,150);if(!r||i.has(r)||(i.add(r),!Number.isFinite(t.pauseMs)||t.pauseMs<0||t.pauseMs>1e4||typeof t.done!=`boolean`))throw Error(`INVALID_FILE`);let a=M(t.ipaStatus,10);if(!A.includes(a))throw Error(`INVALID_FILE`);let o={};if(t.translations!==void 0){let e=j(t.translations);if(Object.keys(e).length>8)throw Error(`INVALID_FILE`);for(let[t,r]of Object.entries(e)){let e=g(t);if(e===n||Object.hasOwn(o,e))throw Error(`INVALID_FILE`);let i=j(r),a=M(i.ipaStatus,10);if(!A.includes(a))throw Error(`INVALID_FILE`);o[e]={text:M(i.text,3e3),ipa:M(i.ipa,5e3),ipaStatus:a},i.stageDirection!==void 0&&(o[e].stageDirection=M(i.stageDirection,3e3)),i.wordIpa!==void 0&&(o[e].wordIpa=O(i.wordIpa,o[e].text))}}return{id:r,...t.stageDirection===void 0?{}:{stageDirection:M(t.stageDirection,3e3)},block:M(t.block,250),text:M(t.text,1500),ipa:M(t.ipa,5e3),ipaStatus:a,pauseMs:t.pauseMs,done:t.done,note:M(t.note,3e3),...t.translation===void 0?{}:{translation:M(t.translation,3e3)},...t.translations===void 0?{}:{translations:o},...t.wordIpa===void 0?{}:{wordIpa:O(t.wordIpa,M(t.text,1500))}}});if(!a.length)throw Error(`EMPTY_TEXT`);if(!M(t.id,150).trim())throw Error(`INVALID_FILE`);let o=t.translationLanguage===void 0?void 0:g(M(t.translationLanguage,35)),s;if(t.columnLanguages!==void 0&&(!Array.isArray(t.columnLanguages)||t.columnLanguages.length>8||(s=t.columnLanguages.map(e=>g(M(e,35))),new Set(s).size!==s.length)||new Set([n,...s]).size>8))throw Error(`INVALID_FILE`);let c=t.readingLanguage===void 0?void 0:g(M(t.readingLanguage,35)),l={};if(t.pronunciations!==void 0){let e=j(t.pronunciations);if(Object.keys(e).length>8)throw Error(`INVALID_FILE`);for(let[t,n]of Object.entries(e)){let e=g(t),r=g(M(n,35));if(_(e)?!f[e].includes(r):e.split(`-`)[0]!==r.split(`-`)[0])throw Error(`INVALID_FILE`);l[e]=r}}return{id:M(t.id,150),title:M(t.title,200),language:n,dialect:r,updatedAt:M(t.updatedAt,100),phrases:a,...o===void 0?{}:{translationLanguage:o},...s===void 0?{}:{columnLanguages:s},...c===void 0?{}:{readingLanguage:c},...t.pronunciations===void 0?{}:{pronunciations:l}}}function ee(e){let t=j(e);if(t.schemaVersion!==1||!Array.isArray(t.projects)||t.projects.length>300)throw Error(`INVALID_FILE`);let n=h(),r=t.projects.map(N);if(new Set(r.map(e=>e.id)).size!==r.length)throw Error(`INVALID_FILE`);if(n.projects=r,n.activeId=r.some(e=>e.id===t.activeId)?t.activeId:r[0]?.id??null,t.settings){let e=j(t.settings);for(let t of[`scrollToPhrase`,`headerSticky`,`sidebarCollapsed`,`showTranslation`])typeof e[t]==`boolean`&&(n.settings[t]=e[t]);typeof e.stageDirectionColor==`string`&&/^#[0-9a-f]{6}$/i.test(e.stageDirectionColor)&&(n.settings.stageDirectionColor=e.stageDirectionColor),k.includes(String(e.locale))&&(n.settings.locale=e.locale),[`light`,`dark`,`system`].includes(String(e.theme))&&(n.settings.theme=e.theme),(e.ipaDisplay===`above`||e.ipaDisplay===`line`)&&(n.settings.ipaDisplay=e.ipaDisplay);for(let[t,r,i]of[[`fontSize`,18,40],[`ipaFontSize`,18,48],[`wpm`,60,240],[`rate`,.5,1.5],[`pauseMultiplier`,.5,3]])typeof e[t]==`number`&&Number.isFinite(e[t])&&(n.settings[t]=Math.min(i,Math.max(r,e[t])))}return n}function P(e){return e.split(/(?<=[,;:!?])\s+|(?<=\.)\s+|\s+(?=\|)|(?<=\|)\s+/u).flatMap(e=>{let t=e.trim().split(/\s+/),n=[];for(;t.length;)n.push(t.splice(0,24).join(` `));return n}).map(e=>e.replace(/\|/g,``).trim()).filter(Boolean)}function te(e,t,n){if(t.length>5e5)throw Error(`FILE_TOO_LARGE`);let r=[],i=``,a=0;for(let e of t.replace(/\r\n?/g,`
`).split(/\n\s*\n/)){let t=[];a++;for(let n of e.split(`
`)){let e=/^#{1,6}\s+(.+)/.exec(n);e?i=e[1]??``:t.push(n)}let o=i||({es:`Bloque`,en:`Block`,ru:`Блок`}[n]??`Block`)+` `+a;for(let e of P(t.join(` `))){let t=/[.!?]$/.test(e)?1e3:/[,;:]$/.test(e)?400:600;r.push({id:crypto.randomUUID(),block:o,text:e,ipa:``,ipaStatus:`empty`,pauseMs:t,done:!1,note:``})}r.length&&(r[r.length-1].pauseMs=2e3)}if(!r.length)throw Error(`EMPTY_TEXT`);if(r.length>1e4)throw Error(`FILE_TOO_LARGE`);return N({id:crypto.randomUUID(),title:e.trim()||n.toUpperCase(),language:n,dialect:_(n)?f[n][0]:n,updatedAt:new Date().toISOString(),phrases:r})}function ne(e,t){let n=j(e);if(!Array.isArray(n.blocks))throw Error(`INVALID_FILE`);let r=[];for(let e of n.blocks){let t=j(e);if(!Array.isArray(t.rows))throw Error(`INVALID_FILE`);for(let e of t.rows){let n=j(e);r.push({id:crypto.randomUUID(),block:M(t.title,250),text:M(n.text,1500),ipa:M(n.ipa_es??``,5e3),ipaStatus:n.ipa_es?`draft`:`empty`,pauseMs:n.pause_kind===`block`?2500:n.pause_kind===`short`?400:n.pause_kind===`breath`?650:1e3,done:!1,note:``})}}return N({id:crypto.randomUUID(),title:t,language:`es`,dialect:`es-ES`,updatedAt:new Date().toISOString(),phrases:r})}function F(e,t,n){if(new TextEncoder().encode(e).length>26214400)throw Error(`FILE_TOO_LARGE`);if(!t.toLowerCase().endsWith(`.json`))return[te(t.replace(/\.(txt|md)$/i,``),e,n)];let r;try{r=JSON.parse(e)}catch{throw Error(`INVALID_FILE`)}let i=j(r);return i.schemaVersion===1?ee(i).projects:i.blocks?[ne(i,t.replace(/\.json$/i,``))]:[N(i)]}function re(e){return JSON.stringify([e.language,e.dialect,e.translationLanguage,y(e),e.phrases.map(e=>[e.block,e.text.trim(),e.stageDirection??``,e.ipa,e.pauseMs,e.translation??``,e.wordIpa,Object.entries(e.translations??{}).sort(([e],[t])=>e.localeCompare(t))])])}function ie(e,t){let n=[...e],r=new Set(e.map(re)),i=0;for(let e of t){let t=re(e);if(r.has(t))continue;let a=n.some(t=>t.id===e.id);n.push(a?{...e,id:crypto.randomUUID(),title:e.title+` (import)`}:e),r.add(t),i++}if(n.length>300)throw Error(`FILE_TOO_LARGE`);return{projects:n,added:i}}function I(e){let t=y(e),n=e.phrases.some(n=>t.some(t=>S(e,n,t).stageDirection?.trim())),r=[`Block`,...t.flatMap(e=>[e+` text`,e+` IPA`,...n?[e+` direction (do not read aloud)`]:[]]),`Pause (s)`,`Notes`],i=[`# `+e.title,``,`Language: `+e.dialect,``,`| `+r.join(` | `)+` |`,`| `+r.map(()=>`---`).join(` | `)+` |`],a=e=>e.replace(/\|/g,`\\|`).replace(/\r?\n/g,`<br>`);for(let r of e.phrases){let o=t.flatMap(t=>{let i=S(e,r,t);return[i.text,i.ipa,...n?[i.stageDirection?.trim()?`{`+i.stageDirection.trim()+`}`:``]:[]]});i.push(`| `+[r.block,...o,String(r.pauseMs/1e3),r.note].map(a).join(` | `)+` |`)}return i.join(`
`)+`
`}function ae(e,t,n,r=1){return e.trim().split(/\s+/).filter(Boolean).length/t*6e4+n*r}var L,oe=!1;function R(e,t,n={}){oe||=(document.addEventListener(`keydown`,e=>{e.key===`Escape`&&L?.()}),document.addEventListener(`scroll`,()=>L?.(),{capture:!0,passive:!0}),window.addEventListener(`resize`,()=>L?.()),!0);let r=J(`div`,`sidebar-tooltip`);r.id=`tooltip-`+crypto.randomUUID(),r.setAttribute(`role`,`tooltip`),r.setAttribute(`popover`,`manual`),r.textContent=n.text??e.getAttribute(`aria-label`)??e.textContent,e.removeAttribute(`title`),e.setAttribute(`aria-describedby`,r.id),t.append(r);let i,a=()=>{clearTimeout(i),r.isConnected&&r.hidePopover(),L===a&&(L=void 0)},o=()=>{if(e.getAttribute(`aria-expanded`)===`true`)return;clearTimeout(i),L!==a&&L?.(),L=a,r.textContent=n.text??e.getAttribute(`aria-label`)??e.textContent,r.showPopover();let o=e.getBoundingClientRect(),s=r.offsetWidth,c=r.offsetHeight,l=n.placement===`below`?o.left+(o.width-s)/2:Math.max(o.right+10,t.getBoundingClientRect().right+8);r.style.left=Math.max(8,Math.min(l,innerWidth-s-8))+`px`;let u=n.placement===`below`?o.bottom+8:o.top+(o.height-c)/2;r.style.top=Math.max(8,Math.min(u,innerHeight-c-8))+`px`},s=()=>{i=setTimeout(()=>{document.activeElement!==e&&a()},120)};e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&o()}),e.addEventListener(`pointerleave`,s),e.addEventListener(`focus`,o),e.addEventListener(`blur`,a),e.addEventListener(`click`,a),e.addEventListener(`keydown`,e=>{(e.key===`Escape`||e.key===`Enter`||e.key===` `)&&a()}),r.addEventListener(`pointerenter`,()=>clearTimeout(i)),r.addEventListener(`pointerleave`,s),t.addEventListener(`scroll`,a,{passive:!0})}function se(e){let{copy:t,busy:n,library:r,download:o}=e,s=null,c=J(`main`,`main`),l=(e,t)=>R(e,c,{text:t,placement:`below`}),u=e.project,d=J(`nav`,`navigation-bar`);d.setAttribute(`aria-label`,t.navigation);let p=i(`← `+t.back,()=>window.history.back());p.id=`navigation-back`;let m=i(t.forward+` →`,()=>window.history.forward());m.id=`navigation-forward`;let h=J(`span`,`navigation-trail`,u?u.title+` / `+(e.block||t.allBlocks):t.library);if(h.title=h.textContent??``,d.append(p,m,h),c.append(d),u){let d=J(`div`,`project-heading`),p=J(`div`);p.append(J(`p`,`eyebrow`,t.about));let m=J(`input`,`project-title`);m.value=u.title,m.maxLength=200,m.setAttribute(`aria-label`,t.project),m.disabled=n,m.addEventListener(`focus`,e.checkpoint),m.addEventListener(`input`,()=>{u.title=m.value,e.changed()});let h=J(`p`,`stats`);h.id=`stats`;let g=J(`progress`);g.id=`practice-progress`,g.setAttribute(`aria-label`,t.practiced);let S=i(t.columnSettings+` · `+y(u).join(` / `).toUpperCase(),e.columns,`button project-columns-button`);S.disabled=n,p.append(m,S,h,g);let C=J(`div`,`project-actions`),w=i(n?t.generating:t.generate,()=>{e.generate()},`button primary`);w.disabled=n||!e.engineAvailable||!y(u).some(_),y(u).some(_)||(w.title=t.manualIpa);let T=J(`details`,`export-menu`),E=J(`summary`,`button`,t.export+` ↓`),D=J(`div`,`export-options`);D.append(i(t.projectJson,()=>o(u.title+`.json`,JSON.stringify(u,null,2)+`
`,`application/json`)),i(t.backup,()=>o(`text-ipa-library.json`,JSON.stringify(r,null,2)+`
`,`application/json`)),i(t.plainText,()=>o(u.title+`.txt`,u.phrases.map(e=>e.text).join(`

`)+`
`,`text/plain`)),i(t.markdown,()=>o(u.title+`.md`,I(u),`text/markdown`))),T.append(E,D),T.title=t.exportHint;let O=i(`↶ `+t.undo,e.undo,`button undo-action`,t.undo);O.id=`undo-button`,O.disabled=n||!e.canUndo;let k=i(`×`,e.remove,`icon-button`,t.removeProject);if(k.disabled=n,C.append(w,T,O,k),l(O,t.undoHint),l(k,t.removeProjectHint),l(w,y(u).some(_)?t.generateHint:t.manualIpa),l(E,t.exportHint),T.removeAttribute(`title`),l(S,t.columnsHint),d.append(p,C),c.append(d,J(`p`,`draft-note`,t.draftNote)),n){let n=J(`div`,`generation-state`);n.setAttribute(`role`,`status`);let r=J(`span`,``,t.generating+` `+e.generatedCount+`/`+e.generationTotal);r.id=`generation-label`;let i=J(`progress`);i.id=`generation-progress`,i.max=e.generationTotal,i.value=e.generatedCount,i.setAttribute(`aria-label`,t.generating),n.append(J(`span`,`spinner`),r,i),c.append(n)}let A=J(`details`,`settings`);A.open=!1,A.append(J(`summary`,``,t.pace+` / `+t.font));let j=J(`div`,`settings-grid`),M=b(u),N=la(y(u).map(e=>[e,v(e,r.settings.locale)]),M,e.readingLanguage);N.disabled=n;let ee=la((_(M)?f[M]:[x(u,M)]).map(t=>[t,e.dialectLabel(t)]),x(u,M),t=>e.dialect(t));ee.title=t.dialectHint,ee.disabled=n,j.append(a(t.readingLanguage,N),a(t.dialect,ee),e.range(t.font,`fontSize`,18,40,1),e.range(t.ipaFont,`ipaFontSize`,18,48,1),e.range(t.pace+` · `+t.wpm,`wpm`,60,240,5),e.range(t.speechRate,`rate`,.5,1.5,.05),e.range(t.pauseScale,`pauseMultiplier`,.5,3,.1)),A.append(j),c.append(A),l(A.querySelector(`summary`),t.settingsHint),l(N.querySelector(`.select-trigger`),t.readingLanguageHint),l(ee.querySelector(`.select-trigger`),t.dialectHint);for(let[e,n]of[...j.querySelectorAll(`input[type="range"]`)].map((e,n)=>[e,[t.fontHint,t.ipaFontHint,t.paceHint,t.speechRateHint,t.pauseScaleHint][n]]))l(e,n);let P=J(`section`,`reader`);P.id=`reader`,P.tabIndex=0,P.addEventListener(`click`,e=>{e.target instanceof HTMLElement&&!e.target.closest(`button,input,textarea,select,a,summary,[contenteditable]`)&&P.focus({preventScroll:!0})}),P.setAttribute(`aria-label`,t.focus),c.append(P);let te=J(`div`,`row-toolbar`),ne=[...new Set(u.phrases.map(e=>e.block).filter(Boolean))];te.append(a(t.blocks,la([[``,t.allBlocks],...ne.map(e=>[e,e])],e.block,e.jumpBlock),`block-select`));let F=J(`input`);F.type=`search`,F.id=`search`,F.value=e.query,F.maxLength=300,F.placeholder=t.search,F.setAttribute(`aria-label`,t.search);let re=!1;F.addEventListener(`blur`,()=>{re=!1}),F.addEventListener(`input`,()=>{e.search(F.value,re?`replace`:`push`),re=!0}),te.append(F);let ie=i(`+ `+t.addPhrase,e.add,`button`);ie.disabled=n,te.append(ie),c.append(te);let ae=J(`div`,`column-headings`);ae.hidden=!!(u.columnLanguages&&r.settings.showTranslation);let L=J(`div`,`ipa-heading`);L.append(J(`span`,``,t.ipa),i(`?`,e.guide,`inline-help`,t.guide)),ae.append(J(`span`,``,t.original),L),c.append(ae),s=J(`section`,`phrases`),c.append(s)}else{let n=J(`section`,`empty`);if(n.append(J(`div`,`empty-mark`,`[ a ]`),J(`p`,`eyebrow`,t.workshop),J(`h2`,``,t.empty),J(`p`,`muted`,t.workshopHint+` `+t.emptyHint),i(t.new,e.create,`button primary`)),c.append(n),e.canUndo){let r=i(`↶ `+t.undo,e.undo,`button`,t.undo);n.append(r),l(r,t.undoHint)}s=null}for(let e of c.querySelectorAll(`button, .select-trigger`))!e.hasAttribute(`aria-describedby`)&&!e.closest(`.export-options`)&&l(e,e.getAttribute(`aria-label`)??e.textContent??``);return{main:c,rows:s}}var ce={ru:{menuHint:`Настройки чтения и справка IPA`,ipaDisplay:`Расположение IPA`,ipaAbove:`Над каждым словом`,ipaLine:`Отдельной строкой`,wordIpaMissing:`Нет разметки по словам. Показана строка IPA; нажмите «Подготовить IPA» для разметки.`,showTranslation:`Показывать перевод при чтении`,columnSettings:`Языки и колонки`,columnsHint:`Укажите коды языков: es, en, ru, fr или pt-BR. У каждой колонки свои текст и IPA. Скрытые версии сохраняются. Автоматическая IPA доступна для испанского, английского и русского.`,sourceLanguageCode:`Код основного языка`,columnLanguageCodes:`Дополнительные колонки (коды языков через запятую)`,applyColumns:`Применить колонки`,invalidColumns:`Укажите корректные коды без повторов: до восьми колонок вместе с основной.`,manualIpa:`Для этого языка IPA вводится вручную.`,translation:`Перевод`,noTranslation:`Для этой фразы нет перевода. Добавьте его в редакторе.`,openFile:`Открыть файл`,plainText:`Текущий текст · TXT`,examplesEmpty:`В examples нет файлов TXT, MD или JSON.`,examplesHint:`Выберите файл из examples: копия сохранится в библиотеке браузера.`,examples:`Встроенные примеры`,expandSidebar:`Развернуть панель`,collapseSidebar:`Свернуть панель`,sidebarCollapsed:`Компактная левая панель`,headerSticky:`Закрепить хедер`,preferences:`Настройки рабочего пространства`,navigation:`Навигация по текстам`,back:`Назад`,forward:`Вперёд`,linkAdjusted:`В ссылке есть недоступный или некорректный выбор. Открыт доступный текст или фраза; библиотека не изменена.`,loading:`Проверяем локальную IPA…`,tagline:`Уверенная озвучка начинается с подготовленного текста.`,library:`Ваши тексты`,new:`Новый текст`,import:`Загрузить файл`,example:`Открыть пример «Кабли»`,export:`Экспорт`,backup:`Резервная копия библиотеки · JSON`,projectJson:`Текущий текст · JSON`,markdown:`Лист для чтения · Markdown`,project:`Название текста`,readingLanguage:`Язык чтения и озвучки`,textLanguage:`Язык текста`,interfaceLanguage:`Язык интерфейса`,theme:`Оформление`,light:`Светлое`,dark:`Тёмное`,system:`Системное`,saving:`Сохраняем в этом браузере…`,saved:`Сохранено в этом браузере`,unsaved:`Не сохранено. Экспортируйте копию.`,empty:`Подготовьте следующую озвучку`,emptyHint:`Вставьте текст или загрузите TXT, Markdown, JSON. Материалы остаются на этом устройстве.`,newHint:`Абзацы станут блоками, пунктуация подскажет паузы. Затем можно отредактировать каждую фразу.`,paste:`Вставьте текст`,create:`Создать текст`,cancel:`Отмена`,close:`Закрыть`,titlePlaceholder:`Название этого видео`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Подготовить IPA`,generating:`Готовлю IPA…`,draftNote:`Автоматическая IPA — черновик. Перед записью проверьте незнакомые слова, числа и названия.`,dialect:`Произношение`,esSpain:`Испанский · Испания`,esSeseo:`Испанский · seseo`,enGb:`Английский · Британия`,enUs:`Английский · США`,ruRu:`Русский`,dialectHint:`Смена варианта очищает прежнюю IPA. Правку можно отменить.`,words:`слов`,phrases:`фраз`,practiced:`отрепетировано`,blocks:`Блоки`,allBlocks:`Все блоки`,search:`Найти фразу`,original:`Текст для чтения`,ipa:`Транскрипция IPA`,pauses:`Пауза после фразы`,seconds:`с`,notes:`Ваши заметки о произношении`,notesPlaceholder:`Ударение, трудный звук, напоминание…`,checked:`IPA проверена мной`,done:`Отрепетировано`,short:`Короткая`,sentence:`Предложение`,block:`Блок`,edit:`Редактировать`,addPhrase:`Добавить фразу`,remove:`Убрать`,undoHint:`Отменить последнюю правку или вернуть удалённый текст в текущем сеансе.`,removeProjectHint:`Удалить текущий текст из библиотеки браузера. Кнопка отмены вернёт его, пока этот сеанс открыт.`,removePhraseHint:`Удалить эту фразу. Кнопка отмены вернёт её.`,settingsHint:`Выбрать язык чтения, произношение, размеры текста и темп таймера.`,readingLanguageHint:`Выбрать языковую версию текста для локального голоса и таймера репетиции.`,fontHint:`Изменить размер текста для чтения.`,ipaFontHint:`Изменить размер IPA отдельно от основного текста.`,paceHint:`Слова в минуту для таймера репетиции. Скорость голоса настраивается отдельно.`,speechRateHint:`Изменить скорость локального голоса системы.`,pauseScaleHint:`Умножить паузы после фраз. Таймер учитывает эти паузы.`,generateHint:`Подготовить черновую IPA для поддерживаемых языковых колонок локальным движком.`,pageNavigation:`Прокрутка страницы`,scrollTop:`Прокрутить страницу вверх`,scrollBottom:`Прокрутить страницу в самый низ`,undo:`Отменить правку`,removeProject:`Убрать текст`,focus:`Режим чтения`,exitFocus:`Вернуться к редактору`,first:`В начало текста`,last:`В конец текста`,timerReady:`Время на фразу`,timerRemaining:`Следующая фраза через`,voiceInfo:`Озвучка локальным голосом системы. Без платного API, токенов и аккаунта. Доступность зависит от браузера и установленных голосов.`,focusInfo:`Увеличить текст и скрыть инструменты редактирования. Все фразы остаются ниже. «Вернуться к редактору» возвращает рабочий вид.`,previous:`Предыдущая фраза`,next:`Следующая фраза`,start:`Начать автопрокрутку`,stop:`Пауза автопрокрутки`,listen:`Прослушать фразу`,stopVoice:`Остановить голос`,stageDirection:`Ремарка — не читать вслух`,stageDirectionColor:`Цвет ремарок`,stageDirectionHint:`Ремарки в {скобках} не озвучиваются и не учитываются в темпе чтения.`,stageDirectionPlaceholder:`Показать наклейку с моделью`,resetDirectionColor:`Вернуть оранжевый цвет`,pace:`Темп чтения`,wpm:`слов/мин`,font:`Размер текста`,ipaFont:`Размер IPA`,workshop:`Мастерская голоса`,workshopHint:`Подготовьте текст, прочитайте звуки, найдите свой ритм.`,scrollToPhrase:`Прокручивать к фразе при переключении`,speechRate:`Скорость голоса`,pauseScale:`Длина пауз`,timerNote:`Автопрокрутка переключает фразы и переходит в следующий блок по выбранному темпу. Учитываются паузы; после паузы чтение продолжается с оставшегося времени. Звук он не воспроизводит. Пробел или P/З: старт/пауза; ←/↑/W/A/Ц/Ф: предыдущая; →/↓/S/D/Ы/В: следующая; </>/Б/Ю: начало/конец всех блоков. Регистр букв не важен.`,guide:`Как читать IPA`,guideTitle:`Сначала звук, затем фраза`,guideHint:`Широкая учебная транскрипция. Вашу аудиозапись она не анализирует.`,guideStress:`Основное ударение — перед ударным слогом.`,guideTap:`Один короткий удар языка (испанское pero).`,guideTrill:`Вибрация кончика языка (испанское perro).`,guideTheta:`Воздух между языком и передними зубами.`,guideDh:`Голосовой звук у зубов.`,guideX:`Глухой щелевой звук, как испанская j.`,guideSh:`Английский звук sh в ship.`,guideBeta:`Сблизьте губы, не смыкая их полностью.`,guideSeseo:`Вариант seseo заменяет [θ] на [s]. Он не моделирует все латиноамериканские диалекты.`,localEngine:`IPA готова к работе`,noEngine:`Для IPA нужен веб-адрес: откройте сайт или запустите make`,privacy:`Локально · без аккаунта`,license:`Лицензия`,designCopied:`Промпт дизайна скопирован.`,designCopyFailed:`Не удалось скопировать промпт дизайна.`,noVoice:`Для этого языка нет локального голоса браузера. Его можно установить в системе.`,imported:`Загружено`,duplicate:`Этот текст уже есть в библиотеке.`,emptySearch:`Подходящих фраз нет.`,blankIpa:`Сгенерируйте IPA или впишите свою`,draft:`Черновик`,reviewed:`Проверено вами`,ready:`Можно репетировать`,error:`Не удалось выполнить действие.`,invalid:`Некорректный файл. Подойдут TXT, Markdown, JSON текста или резервная копия.`,tooLarge:`Файл или библиотека слишком велики.`,emptyText:`Сначала добавьте текст.`,storageError:`Хранилище браузера недоступно или заполнено. Не закрывайте страницу и экспортируйте JSON-копию.`,engineMissing:`Не удалось загрузить IPA. Проверьте соединение и попробуйте снова.`,engineBusy:`IPA сейчас занята. Попробуйте немного позже.`,engineError:`IPA не смогла обработать текст.`,stale:`Текст изменился во время генерации; результат не применён.`,corrupt:`Сохранённая библиотека не прочиталась. Исходные данные сохранены; загрузите JSON-копию.`,about:`Текст, звук, пауза. Одна фраза за другой.`,selected:`Выбранная фраза`,addText:`Новая фраза.`,exportHint:`JSON сохраняет редактируемые данные. Markdown — лист для чтения.`},en:{menuHint:`Reading preferences and IPA help`,ipaDisplay:`IPA placement`,ipaAbove:`Above each word`,ipaLine:`Separate line`,wordIpaMissing:`Word annotations are missing. Separate IPA is shown; prepare IPA to add annotations.`,showTranslation:`Show translation while reading`,columnSettings:`Languages and columns`,columnsHint:`Use language codes such as es, en, ru, fr or pt-BR. Each column keeps its own text and IPA. Changing columns preserves hidden versions. Automatic IPA supports Spanish, English and Russian.`,sourceLanguageCode:`Source language code`,columnLanguageCodes:`Additional columns (comma-separated language codes)`,applyColumns:`Apply columns`,invalidColumns:`Enter valid, unique language codes; maximum eight columns including the source.`,manualIpa:`Automatic IPA is unavailable for this language. You can enter IPA manually.`,translation:`Translation`,noTranslation:`This phrase has no translation. Add one in the editor.`,openFile:`Open file`,plainText:`Current script · TXT`,examplesEmpty:`No supported example files found.`,examplesHint:`Choose a file from examples to copy into your browser library.`,examples:`Built-in examples`,expandSidebar:`Expand sidebar`,collapseSidebar:`Collapse sidebar`,sidebarCollapsed:`Compact sidebar`,headerSticky:`Pin the header`,preferences:`Workspace settings`,navigation:`Script navigation`,back:`Back`,forward:`Forward`,linkAdjusted:`This link contains an unavailable or invalid selection. Showing an available script or phrase; your library is unchanged.`,loading:`Checking local IPA…`,tagline:`A clear voice starts with a well-prepared text.`,library:`Your scripts`,new:`New script`,import:`Import file`,example:`Open cable example`,export:`Export`,backup:`Library backup · JSON`,projectJson:`Current script · JSON`,markdown:`Reading sheet · Markdown`,project:`Script title`,readingLanguage:`Reading and playback language`,textLanguage:`Text language`,interfaceLanguage:`Interface language`,theme:`Appearance`,light:`Light`,dark:`Dark`,system:`System`,saving:`Saving in this browser…`,saved:`Saved in this browser`,unsaved:`Not saved. Export a backup.`,empty:`Prepare your next voiceover`,emptyHint:`Paste a script or import TXT, Markdown or JSON. Text stays on this device.`,newHint:`Paragraphs become blocks; punctuation suggests pauses. You can edit every phrase afterwards.`,paste:`Paste your text`,create:`Create script`,cancel:`Cancel`,close:`Close`,titlePlaceholder:`A name for this video`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Generate IPA`,generating:`Preparing IPA…`,draftNote:`Automatic IPA is a draft. Check unfamiliar words, numbers and names before recording.`,dialect:`Pronunciation`,esSpain:`Spanish · Spain`,esSeseo:`Spanish · seseo`,enGb:`English · UK`,enUs:`English · US`,ruRu:`Russian`,dialectHint:`Changing pronunciation clears previous IPA. Undo is available.`,words:`words`,phrases:`phrases`,practiced:`rehearsed`,blocks:`Blocks`,allBlocks:`All blocks`,search:`Find a phrase`,original:`Text to read`,ipa:`IPA transcription`,pauses:`Pause after phrase`,seconds:`s`,notes:`Your pronunciation notes`,notesPlaceholder:`Stress, a difficult sound, a reminder…`,checked:`IPA checked by me`,done:`Rehearsed`,short:`Short`,sentence:`Sentence`,block:`Block`,edit:`Edit`,addPhrase:`Add a phrase`,remove:`Remove`,undoHint:`Undo the latest edit or restore a removed script in this session.`,removeProjectHint:`Remove the current script from your browser library. Undo restores it while this session remains open.`,removePhraseHint:`Remove this phrase. Undo restores it.`,settingsHint:`Choose the reading language, pronunciation, text sizes and timer pace.`,readingLanguageHint:`Choose the text version used for the local voice and rehearsal timer.`,fontHint:`Change the reading text size.`,ipaFontHint:`Change IPA size independently of the reading text.`,paceHint:`Words per minute for the rehearsal timer; it does not change the voice speed.`,speechRateHint:`Change the speed of the local system voice.`,pauseScaleHint:`Multiply the pauses after phrases; the timer includes these pauses.`,generateHint:`Prepare draft IPA for supported language columns using the local engine.`,pageNavigation:`Page scrolling`,scrollTop:`Scroll to the top of the page`,scrollBottom:`Scroll to the bottom of the page`,undo:`Undo last edit`,removeProject:`Remove script`,focus:`Focus mode`,exitFocus:`Back to editor`,first:`First phrase of the text`,last:`Last phrase of the text`,timerReady:`Phrase time`,timerRemaining:`Next phrase in`,voiceInfo:`Playback uses a local system voice. No paid API, tokens or account. Availability depends on the browser and installed voices.`,focusInfo:`Enlarge the reading text and hide editing controls. All phrases remain below. Back to editor restores the workspace.`,previous:`Previous phrase`,next:`Next phrase`,start:`Start auto-advance`,stop:`Pause auto-advance`,listen:`Listen to phrase`,stopVoice:`Stop voice`,stageDirection:`Direction — do not read aloud`,stageDirectionColor:`Direction color`,stageDirectionHint:`Directions in {braces} are not spoken and do not count toward reading pace.`,stageDirectionPlaceholder:`Show the model label`,resetDirectionColor:`Reset direction color`,pace:`Reading pace`,wpm:`words/min`,font:`Text size`,ipaFont:`IPA size`,workshop:`A voice workshop`,workshopHint:`Shape your script, read the sounds, find your rhythm.`,scrollToPhrase:`Scroll to the phrase when switching`,speechRate:`Voice speed`,pauseScale:`Pause length`,timerNote:`Auto-advance follows phrases across blocks at your reading pace, including phrase pauses. Pausing preserves the remaining time. It does not play audio. Space or P: start/pause; ←/↑/W/A: previous; →/↓/S/D: next; </>: first/last phrase across all blocks. Shortcuts use physical keys in either keyboard layout and ignore letter case.`,guide:`IPA guide`,guideTitle:`Read the sounds, then the phrase`,guideHint:`Broad learning transcription. It does not analyse your recorded voice.`,guideStress:`Primary stress, before the stressed syllable.`,guideTap:`A single tongue tap (Spanish pero).`,guideTrill:`A tongue trill (Spanish perro).`,guideTheta:`Air between the tongue and front teeth.`,guideDh:`Voiced sound near the teeth.`,guideX:`A voiceless friction sound, like Spanish j.`,guideSh:`The sh sound in English ship.`,guideBeta:`Bring the lips close without sealing them.`,guideSeseo:`Seseo replaces [θ] with [s]. This setting does not model every Latin American dialect.`,localEngine:`IPA engine ready`,noEngine:`IPA needs a web address: open the site or run make`,privacy:`Local workspace · no account`,license:`License`,designCopied:`Design prompt copied.`,designCopyFailed:`Could not copy the design prompt.`,noVoice:`No local browser voice for this language. Install one in your system.`,imported:`Imported`,duplicate:`This script is already in your library.`,emptySearch:`No matching phrases.`,blankIpa:`Generate IPA or enter your own`,draft:`Draft`,reviewed:`Checked by you`,ready:`Ready to rehearse`,error:`Could not complete the action.`,invalid:`Invalid file. Import TXT, Markdown, a project JSON or a library backup.`,tooLarge:`The file or library is too large.`,emptyText:`Add some text first.`,storageError:`Browser storage is unavailable or full. Keep this page open and export a JSON backup.`,engineMissing:`The IPA engine did not load. Check the connection and try again.`,engineBusy:`IPA engine is busy. Try again shortly.`,engineError:`The IPA engine could not process the text.`,stale:`The text changed during generation; results were not applied.`,corrupt:`The saved library could not be read. Its original data was preserved; import a JSON backup.`,about:`Text, sound, pause. One phrase at a time.`,selected:`Selected phrase`,addText:`A new phrase.`,exportHint:`JSON keeps editable data. Markdown gives you a reading sheet.`},es:{menuHint:`Preferencias de lectura y ayuda IPA`,ipaDisplay:`Posición de IPA`,ipaAbove:`Sobre cada palabra`,ipaLine:`En una línea separada`,wordIpaMissing:`Faltan anotaciones por palabra. Se muestra IPA separada; prepara IPA para añadirlas.`,showTranslation:`Mostrar traducción al leer`,columnSettings:`Idiomas y columnas`,columnsHint:`Usa códigos como es, en, ru, fr o pt-BR. Cada columna conserva su texto e IPA; las versiones ocultas se guardan. IPA automática: español, inglés y ruso.`,sourceLanguageCode:`Código del idioma principal`,columnLanguageCodes:`Columnas adicionales (códigos separados por comas)`,applyColumns:`Aplicar columnas`,invalidColumns:`Introduce códigos válidos sin duplicados: hasta ocho columnas con la principal.`,manualIpa:`Introduce IPA manualmente para este idioma.`,translation:`Traducción`,noTranslation:`Esta frase no tiene traducción. Añádela en el editor.`,openFile:`Abrir archivo`,plainText:`Guion actual · TXT`,examplesEmpty:`No hay archivos TXT, MD o JSON en examples.`,examplesHint:`Elige un archivo de examples para guardar una copia en el navegador.`,examples:`Ejemplos incluidos`,expandSidebar:`Ampliar panel`,collapseSidebar:`Contraer panel`,sidebarCollapsed:`Panel lateral compacto`,headerSticky:`Fijar la cabecera`,preferences:`Ajustes del espacio`,navigation:`Navegación de guiones`,back:`Atrás`,forward:`Adelante`,linkAdjusted:`El enlace contiene una selección no disponible o inválida. Se muestra un guion o una frase disponible; la biblioteca no ha cambiado.`,loading:`Comprobando IPA local…`,tagline:`Una voz segura empieza con un texto bien preparado.`,library:`Tus guiones`,new:`Nuevo guion`,import:`Importar archivo`,example:`Abrir ejemplo de cables`,export:`Exportar`,backup:`Copia de la biblioteca · JSON`,projectJson:`Guion actual · JSON`,markdown:`Hoja de lectura · Markdown`,project:`Título del guion`,readingLanguage:`Idioma de lectura y reproducción`,textLanguage:`Idioma del texto`,interfaceLanguage:`Idioma de la interfaz`,theme:`Aspecto`,light:`Claro`,dark:`Oscuro`,system:`Sistema`,saving:`Guardando en este navegador…`,saved:`Guardado en este navegador`,unsaved:`No guardado. Exporta una copia.`,empty:`Prepara tu próxima narración`,emptyHint:`Pega un guion o importa TXT, Markdown o JSON. Los textos se quedan en este dispositivo.`,newHint:`Los párrafos serán bloques y la puntuación sugerirá pausas. Después puedes editar cada frase.`,paste:`Pega tu texto`,create:`Crear guion`,cancel:`Cancelar`,close:`Cerrar`,titlePlaceholder:`El nombre de este vídeo`,textPlaceholder:`Hola a todos.

Hoy vamos a…`,generate:`Generar IPA`,generating:`Preparando IPA…`,draftNote:`La IPA automática es un borrador. Comprueba las palabras desconocidas, cifras y nombres antes de grabar.`,dialect:`Pronunciación`,esSpain:`Español · España`,esSeseo:`Español · seseo`,enGb:`Inglés · Reino Unido`,enUs:`Inglés · EE. UU.`,ruRu:`Ruso`,dialectHint:`Cambiar la pronunciación borra la IPA anterior. Puedes deshacerlo.`,words:`palabras`,phrases:`frases`,practiced:`ensayadas`,blocks:`Bloques`,allBlocks:`Todos los bloques`,search:`Buscar una frase`,original:`Texto para leer`,ipa:`Transcripción IPA`,pauses:`Pausa después de la frase`,seconds:`s`,notes:`Tus notas de pronunciación`,notesPlaceholder:`Acento, un sonido difícil, un recordatorio…`,checked:`IPA comprobada por mí`,done:`Ensayada`,short:`Breve`,sentence:`Oración`,block:`Bloque`,edit:`Editar`,addPhrase:`Añadir frase`,remove:`Quitar`,undoHint:`Deshacer la última edición o recuperar un texto eliminado durante esta sesión.`,removeProjectHint:`Eliminar el texto de la biblioteca del navegador. Deshacer lo recupera mientras la sesión siga abierta.`,removePhraseHint:`Eliminar esta frase. Deshacer la recupera.`,settingsHint:`Elegir idioma, pronunciación, tamaños y ritmo del temporizador.`,readingLanguageHint:`Elegir la versión del texto para la voz local y el temporizador.`,fontHint:`Cambiar el tamaño del texto de lectura.`,ipaFontHint:`Cambiar el tamaño de IPA independientemente del texto.`,paceHint:`Palabras por minuto del temporizador. La velocidad de voz se configura aparte.`,speechRateHint:`Cambiar la velocidad de la voz local del sistema.`,pauseScaleHint:`Multiplicar las pausas entre frases. El temporizador incluye estas pausas.`,generateHint:`Preparar IPA provisional para los idiomas compatibles con el motor local.`,pageNavigation:`Desplazamiento de la página`,scrollTop:`Ir al inicio de la página`,scrollBottom:`Ir al final de la página`,undo:`Deshacer`,removeProject:`Quitar guion`,focus:`Modo de lectura`,exitFocus:`Volver al editor`,first:`Primera frase del texto`,last:`Última frase del texto`,timerReady:`Tiempo de la frase`,timerRemaining:`Siguiente frase en`,voiceInfo:`La reproducción usa una voz local del sistema. Sin API de pago, tokens ni cuenta. Depende del navegador y las voces instaladas.`,focusInfo:`Ampliar el texto y ocultar los controles de edición. Las frases permanecen debajo. Volver al editor restaura el espacio de trabajo.`,previous:`Frase anterior`,next:`Frase siguiente`,start:`Iniciar avance automático`,stop:`Pausar avance automático`,listen:`Escuchar la frase`,stopVoice:`Detener voz`,stageDirection:`Indicación — no leer en voz alta`,stageDirectionColor:`Color de las indicaciones`,stageDirectionHint:`Las indicaciones entre {llaves} no se reproducen ni cuentan para el ritmo de lectura.`,stageDirectionPlaceholder:`Mostrar la etiqueta del modelo`,resetDirectionColor:`Restablecer el color`,pace:`Ritmo de lectura`,wpm:`palabras/min`,font:`Tamaño del texto`,ipaFont:`Tamaño de IPA`,workshop:`Taller de voz`,workshopHint:`Prepara el guion, lee los sonidos, encuentra tu ritmo.`,scrollToPhrase:`Desplazar hasta la frase al cambiar`,speechRate:`Velocidad de voz`,pauseScale:`Duración de pausas`,timerNote:`El avance automático recorre las frases y los bloques al ritmo elegido, incluidas las pausas. Al pausar se conserva el tiempo restante. No reproduce audio. Espacio o P: iniciar/pausar; ←/↑/W/A: anterior; →/↓/S/D: siguiente; </>: primera/última frase de todos los bloques. Se usan las teclas físicas sin distinguir mayúsculas.`,guide:`Guía de IPA`,guideTitle:`Primero el sonido, después la frase`,guideHint:`Transcripción amplia de aprendizaje. No analiza tu grabación.`,guideStress:`Acento principal, antes de la sílaba tónica.`,guideTap:`Un solo golpe de lengua (pero).`,guideTrill:`Vibración de la punta de la lengua (perro).`,guideTheta:`Aire entre la lengua y los dientes delanteros.`,guideDh:`Sonido con voz junto a los dientes.`,guideX:`Fricción sin voz, como la j española.`,guideSh:`El sonido sh de ship en inglés.`,guideBeta:`Acerca los labios sin cerrarlos del todo.`,guideSeseo:`El seseo sustituye [θ] por [s]. Esta opción no representa todos los dialectos de Latinoamérica.`,localEngine:`Motor IPA listo`,noEngine:`La IPA necesita una dirección web: abre el sitio o ejecuta make`,privacy:`Local · sin cuenta`,license:`Licencia`,designCopied:`Prompt de diseño copiado.`,designCopyFailed:`No se pudo copiar el prompt de diseño.`,noVoice:`No hay una voz local del navegador para este idioma. Puedes instalarla en el sistema.`,imported:`Importado`,duplicate:`Este guion ya está en tu biblioteca.`,emptySearch:`No hay frases coincidentes.`,blankIpa:`Genera IPA o escribe la tuya`,draft:`Borrador`,reviewed:`Comprobado por ti`,ready:`Listo para ensayar`,error:`No se pudo completar la acción.`,invalid:`Archivo incorrecto. Importa TXT, Markdown, JSON de un guion o una copia de la biblioteca.`,tooLarge:`El archivo o la biblioteca es demasiado grande.`,emptyText:`Añade texto primero.`,storageError:`El almacenamiento no está disponible o está lleno. Mantén la página abierta y exporta una copia JSON.`,engineMissing:`El motor IPA no se ha cargado. Comprueba la conexión e inténtalo de nuevo.`,engineBusy:`El motor IPA está ocupado. Inténtalo de nuevo.`,engineError:`El motor IPA no pudo procesar el texto.`,stale:`El texto cambió durante la generación; no se aplicaron los resultados.`,corrupt:`No se pudo leer la biblioteca guardada. Se conservan sus datos originales; importa una copia JSON.`,about:`Texto, sonido, pausa. Una frase tras otra.`,selected:`Frase seleccionada`,addText:`Una nueva frase.`,exportHint:`JSON conserva los datos editables. Markdown crea una hoja de lectura.`}},le={es:`Español`,en:`English`,ru:`Русский`};function ue(e,t,n=`icon-button`){let r=J(`div`,`preferences-popover`);r.id=`popover-`+crypto.randomUUID(),r.popover=`auto`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,e),r.append(t);let a=()=>{let e=o.getBoundingClientRect(),t=Math.min(350,innerWidth-24);r.style.width=t+`px`,r.style.left=Math.max(12,Math.min(e.right-t,innerWidth-t-12))+`px`,r.style.top=Math.min(e.bottom+10,innerHeight-100)+`px`,r.style.maxHeight=Math.max(80,innerHeight-Math.min(e.bottom+10,innerHeight-100)-12)+`px`},o=i(`?`,()=>r.matches(`:popover-open`)?r.hidePopover():r.showPopover(),n,e);o.setAttribute(`aria-haspopup`,`dialog`),o.setAttribute(`aria-controls`,r.id),o.setAttribute(`aria-expanded`,`false`);let s;return r.addEventListener(`beforetoggle`,e=>{e.newState===`open`&&a()}),r.addEventListener(`toggle`,()=>{let e=r.matches(`:popover-open`);o.setAttribute(`aria-expanded`,String(e)),s?.abort(),e&&(s=new AbortController,window.addEventListener(`resize`,a,{signal:s.signal}),window.addEventListener(`scroll`,a,{capture:!0,signal:s.signal}))}),{trigger:o,panel:r}}function de(e,t,n,r,o,s){let c=J(`div`,`preferences-content`),l=J(`div`,`preferences-heading`);l.append(J(`h2`,``,t.preferences)),c.append(l,J(`p`,`muted small`,t.menuHint));for(let r of[`headerSticky`,`sidebarCollapsed`,`scrollToPhrase`,`showTranslation`]){let i=J(`label`,`preference-switch`),a=J(`input`);a.type=`checkbox`,a.checked=e[r],a.dataset.preference=r,a.addEventListener(`change`,()=>n(r,a.checked)),i.append(J(`span`,``,t[r]),a),c.append(i)}c.append(a(t.ipaDisplay,la([[`above`,t.ipaAbove],[`line`,t.ipaLine]],e.ipaDisplay,e=>o(e))));let u=J(`input`);u.type=`color`,u.value=e.stageDirectionColor,u.addEventListener(`input`,()=>s(u.value));let d=a(t.stageDirectionColor,u);d.append(J(`p`,`muted small`,t.stageDirectionHint)),d.append(i(t.resetDirectionColor,()=>{u.value=p.stageDirectionColor,s(u.value)})),c.append(d);let f=i(t.guide,()=>{h.hidePopover(),r()},`button full`);c.append(f);let{trigger:m,panel:h}=ue(t.preferences,c);l.append(i(`×`,()=>{h.hidePopover(),m.focus({preventScroll:!0})},`icon-button preferences-close`,t.close)),m.classList.add(`settings-trigger`),m.textContent=``;let g=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);g.setAttribute(`viewBox`,`0 0 24 24`),g.setAttribute(`width`,`20`),g.setAttribute(`height`,`20`),g.setAttribute(`aria-hidden`,`true`);let _=document.createElementNS(g.namespaceURI,`path`);return _.setAttribute(`d`,`M9.5 3h5l.6 2.4 2 .9 2.3-.7 2.5 4.3-1.7 1.7v2.4l1.7 1.7-2.5 4.3-2.3-.7-2 .9-.6 2.4h-5l-.6-2.4-2-.9-2.3.7-2.5-4.3 1.7-1.7v-2.4L2.1 9.9l2.5-4.3 2.3.7 2-.9L9.5 3Z M15.5 12.8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z`),_.setAttribute(`fill`,`none`),_.setAttribute(`stroke`,`currentColor`),_.setAttribute(`stroke-width`,`1.5`),_.setAttribute(`stroke-linejoin`,`round`),g.append(_),m.append(g),[m,h]}function et(e){let{settings:t,copy:n}=e,r=J(`header`,`header`),i=J(`div`,`brand`),o=J(`img`);o.src=`src/public/favicon.svg`,o.alt=``,o.width=36,o.height=36;let s=J(`div`);s.append(J(`strong`,`brand-name`,`Text IPA`)),i.append(o,s);let c=J(`div`,`header-tools`);c.append(a(n.interfaceLanguage,la(Object.entries(le),t.locale,t=>e.locale(t)),`compact-field`),a(n.theme,la([[`light`,n.light],[`dark`,n.dark],[`system`,n.system]],t.theme,t=>e.theme(t)),`compact-field`),...de(t,n,e.preference,e.guide,e.display,e.directionColor));for(let e of c.querySelectorAll(`.compact-field`)){let t=e.querySelector(`.field-label`)?.textContent??``,n=e.querySelector(`.select-trigger`);n&&R(n,r,{text:t,placement:`below`}),e.querySelector(`.field-label`)?.classList.add(`sr-only`)}let l=c.querySelector(`button[aria-haspopup="dialog"]`);return l&&R(l,r,{text:n.settingsHint,placement:`below`}),r.append(i,c),r}function tt(e,t,n,r=``){let a=i(``,n,`button sidebar-action `+r,t),o=J(`span`,`sidebar-symbol`,e),s={"‹":`M14 7l-5 5 5 5`,"+":`M12 5v14M5 12h14`,"↑":`M12 19V5M5 12l7-7 7 7`,"↓":`M12 5v14M5 12l7 7 7-7`,"≡":`M5 6h14M5 12h14M5 18h14`};if(s[e]){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`width`,`20`),t.setAttribute(`height`,`20`);let n=document.createElementNS(t.namespaceURI,`path`);n.setAttribute(`d`,s[e]),n.setAttribute(`fill`,`none`),n.setAttribute(`stroke`,`currentColor`),n.setAttribute(`stroke-width`,`1.8`),n.setAttribute(`stroke-linecap`,`round`),n.setAttribute(`stroke-linejoin`,`round`),t.append(n),o.replaceChildren(t)}return o.setAttribute(`aria-hidden`,`true`),a.append(o,J(`span`,`sidebar-label`,t)),a}function nt(e){let{library:t,copy:n}=e,r=J(`aside`,`sidebar`);r.id=`library-sidebar`,r.setAttribute(`aria-label`,n.library);let a=J(`div`,`sidebar-heading`),o=tt(`‹`,t.settings.sidebarCollapsed?n.expandSidebar:n.collapseSidebar,e.toggle,`sidebar-toggle`);o.setAttribute(`aria-expanded`,String(!t.settings.sidebarCollapsed)),o.setAttribute(`aria-controls`,`library-sidebar`);let s=i(n.library,e.toggle,`eyebrow sidebar-heading-label`);s.setAttribute(`aria-expanded`,String(!t.settings.sidebarCollapsed)),s.setAttribute(`aria-controls`,`library-sidebar`),a.append(s,o);let c=J(`input`);c.type=`file`,c.accept=`.txt,.md,.json,text/plain,application/json`,c.multiple=!0,c.hidden=!0,c.addEventListener(`change`,()=>{e.import(Array.from(c.files??[])),c.value=``});let l=tt(`↓`,n.projectJson,e.export);l.disabled=!t.activeId,r.append(a,tt(`+`,n.new,e.create,`primary`),tt(`↑`,n.import,()=>c.click()),c,l);let u=J(`nav`,`project-list`);u.setAttribute(`aria-label`,n.library);let d=new Map;for(let r of t.projects){let a=i(``,()=>e.activate(r),`project-entry`+(r.id===t.activeId?` active`:``),r.title);r.id===t.activeId&&a.setAttribute(`aria-current`,`page`);let o=J(`span`,`project-lang`,r.language.toUpperCase()),s=[...r.title.trim().split(/[\s·|/]+/u)[0]||r.language.toUpperCase()].slice(0,3).join(``),c=(d.get(s.toLocaleLowerCase())??0)+1;d.set(s.toLocaleLowerCase(),c);let l=J(`span`,`project-short`,c===1?s:[...s].slice(0,2).join(``)+c);l.setAttribute(`aria-hidden`,`true`),a.append(o,J(`strong`,``,r.title),J(`small`,``,r.phrases.length+` `+n.phrases),l),u.append(a)}r.append(u,tt(`≡`,n.examples,e.examples));let f=J(`div`,`sidebar-footer`),p=J(`a`,`text-link`,n.license);p.href=`LICENSE`,p.target=`_blank`,p.rel=`noopener`,f.append(J(`span`,`engine-state`,e.engine),J(`span`,`muted small`,n.privacy),p),r.append(f);for(let t of r.querySelectorAll(`.sidebar-action:not(.sidebar-toggle)`))t.disabled||=e.busy;for(let e of r.querySelectorAll(`.sidebar-action, .project-entry`))R(e,r);return r}var rt={i:[280,2250,2900],ɪ:[400,1950,2550],y:[300,1800,2300],e:[430,2050,2600],ɛ:[580,1800,2500],æ:[690,1700,2400],a:[750,1400,2500],ɐ:[650,1450,2450],ʌ:[640,1200,2400],ə:[500,1500,2450],ɜ:[520,1350,2400],ɑ:[720,1100,2450],ɒ:[600,950,2400],ɔ:[540,850,2400],o:[450,850,2400],ʊ:[420,1050,2250],u:[310,800,2250]},it={m:[250,1100,2100],n:[260,1500,2500],ɲ:[260,2e3,2700],ŋ:[260,1900,2300],l:[340,1250,2700],ɭ:[360,900,2600],ʎ:[290,2050,2800],r:[430,1350,1900],ɾ:[430,1450,2300],ɹ:[340,1150,1650],j:[290,2200,2950],w:[300,700,2200],β:[320,1e3,2250],ð:[320,1450,2550],ɣ:[320,1500,2300],ʝ:[290,2150,2900]},at={s:[4300,5e3],z:[4200,4900],ʃ:[2700,3500],ʒ:[2600,3400],ɕ:[3100,3900],f:[3300,4700],v:[3e3,4500],θ:[3900,4800],x:[1500,2900],h:[1400,2500]},z={p:[900],b:[900],t:[3400],d:[3200],k:[1900],g:[1800],ɡ:[1800]},B=new Set([`z`,`ʒ`,`v`,`b`,`d`,`g`,`ɡ`]);function V(e,t,n){let r={symbol:e,word:t,stressed:n};if(rt[e])return{...r,kind:`vowel`,formants:rt[e],length:n?1.7:1.15,voiced:!0};if(it[e])return{...r,kind:`sonorant`,formants:it[e],length:.85,voiced:!0};if(at[e])return{...r,kind:`fricative`,formants:at[e],length:1.05,voiced:B.has(e)};if(z[e])return{...r,kind:`stop`,formants:z[e],length:.8,voiced:B.has(e)}}function H(e){let t=[];return e.forEach((n,r)=>{let i=!1;for(let e of n.normalize(`NFD`)){let n=t.at(-1);if(e===`ˈ`)i=!0;else if(e===`ː`&&n)n.length*=1.4;else{let a=V(e,r,i);a?(t.push(a),a.kind===`vowel`&&(i=!1)):n?.word===r&&/[ʲʰʷ̯]/u.test(e)&&(n.symbol+=e)}}t.push({symbol:``,word:r,kind:`pause`,formants:[],length:r===e.length-1?3:.45,voiced:!1,stressed:!1})}),t}var U=120,W=5400,ot=e=>e>900?.63:.5,st={light:[[0,205,236,210,0],[.18,190,230,200,.55],[.45,84,188,122,.85],[.72,11,122,71,.95],[.84,104,164,60,1],[1,246,211,74,1]],dark:[[0,20,60,42,0],[.18,20,78,53,.6],[.45,18,128,80,.85],[.75,74,196,125,.95],[1,250,224,120,1]]},ct=e=>U*(1-Math.min(1,e/W)**.62);function G(e){let t=new Uint8ClampedArray(1024);for(let n=0;n<256;n++){let r=n/255,i=Math.max(1,e.findIndex(e=>e[0]>=r)),a=e[i-1],o=e[i],s=(r-a[0])/(o[0]-a[0]);for(let e=0;e<3;e++)t[n*4+e]=a[e+1]+(o[e+1]-a[e+1])*s;t[n*4+3]=255*(a[4]+(o[4]-a[4])*s)}return t}function lt(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function K(e,t){let n=H(e),r=[],i=0;for(let e of n)r.push(i),i+=Math.round(e.length*26);let a=J(`canvas`);a.width=i,a.height=U;let o=a.getContext(`2d`),s=o.createImageData(i,U),c=G(st[t]);n.forEach((e,t)=>{let a=r[t],o=(r[t+1]??i)-a,l=n[t-1],u=n[t+1];for(let t=0;t<o;t++){let n=(t+.5)/o,r=a+t,d=n<.5?l:u,f=d?.voiced&&e.voiced&&d.formants.length===3&&e.formants.length===3?Math.max(0,Math.abs(n-.5)-.18)/.64:0,p=Math.min(1,Math.min(n,1-n)*7),m=.75+.25*Math.sin(Math.PI*n),h=e.voiced?.74+.26*Math.cos(r*Math.PI*2/4.5):1;for(let t=0;t<U;t++){let a=0;if(e.kind===`vowel`||e.kind===`sonorant`){let n=e.kind===`vowel`?e.stressed?1.12:.86:.55;e.formants.forEach((e,n)=>{let r=ct(e+((d?.formants[n]??e)-e)*f),i=5.2+n*1.1;a+=[1,.82,.5][n]*Math.exp(-(((t-r)/i)**2))}),a*=n*m*h*(d?.voiced?1:p)}else if(e.kind===`fricative`){for(let n of e.formants)a+=.62*Math.exp(-(((t-ct(n))/11)**2));a*=(.45+.75*lt(r,t))*p,e.voiced&&(a+=.4*Math.exp(-(((t-ct(220))/5)**2))*h)}else if(e.kind===`stop`&&n>.55){let i=Math.exp(-((n-.62)*9));a=(.25+.6*Math.exp(-(((t-ct(e.formants[0]))/16)**2)))*i*(.5+.6*lt(r,t))}else e.kind===`stop`&&e.voiced&&(a=.42*Math.exp(-(((t-ct(200))/4)**2))*h);let o=Math.min(255,Math.max(0,Math.round(a*(.9+.16*lt(t,r))*262)))*4,l=(t*i+r)*4;for(let e=0;e<4;e++)s.data[l+e]=c[o+e]}}}),o.putImageData(s,0,0);let l=[];return n.forEach((e,t)=>l[e.word]??=r[t]*2.3),{image:a,words:l,width:i*2.3,marks:n.flatMap((e,t)=>e.symbol?[{sound:e,x:(r[t]+e.length*26/2)*2.3}]:[])}}function ut(e){let t=J(`canvas`,`spectrogram`);t.setAttribute(`aria-hidden`,`true`);let n=t.getContext(`2d`),r=matchMedia(`(prefers-reduced-motion: reduce)`),i,a=0,o=-1,s=0,c=0,l=!1,u=!1,d,f=()=>{let e=t.clientWidth,r=t.clientHeight;if(!i||!e)return;let o=Math.min(2,devicePixelRatio);(t.width!==Math.round(e*o)||t.height!==Math.round(r*o))&&(t.width=Math.round(e*o),t.height=Math.round(r*o)),n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,e,r);let s=getComputedStyle(t),c=Math.round(e*ot(e)),l=r-46,u=c-a;for(;u>0;)u-=i.width;n.textAlign=`center`;for(let[t,a,o]of[[0,c,1],[c,e,.38]]){n.save(),n.beginPath(),n.rect(t,0,a-t,r),n.clip(),n.globalAlpha=o;for(let t=u;t<e;t+=i.width)n.drawImage(i.image,t,0,i.width,l);n.restore()}n.font=`21px 'Charis', serif`;for(let t=u;t<e;t+=i.width)for(let{x:a,sound:o}of i.marks){let i=t+a;i<-30||i>e+30||(n.fillStyle=i>c?s.getPropertyValue(`--muted`):s.getPropertyValue(`--ink`),n.fillText((o.stressed&&o.kind===`vowel`?`ˈ`:``)+o.symbol,i,r-16))}n.fillStyle=s.getPropertyValue(`--marker`),n.fillRect(c-1.5,0,3,r-40),n.beginPath(),n.arc(c,r-40,7,0,Math.PI*2),n.fill()},p=()=>{if(!i)return;let t=i.words.findLastIndex(e=>e<=a);t!==o&&e(o=t)},m=e=>{c=0,i&&d===void 0&&(a=(a+Math.min(60,e-s)/1e3*84)%i.width),s=e,p(),f(),h()},h=()=>{c||!l||u||r.matches||document.hidden||(c=requestAnimationFrame(m))},g=()=>{p(),f(),h()};new IntersectionObserver(([e])=>{l=e?.isIntersecting??!1,s=performance.now(),l?g():(cancelAnimationFrame(c),c=0)}).observe(t),new ResizeObserver(f).observe(t),document.addEventListener(`visibilitychange`,()=>{s=performance.now(),h()}),r.addEventListener(`change`,h),document.fonts.load(`21px 'Charis'`).then(f),t.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button||(d=e.clientX,t.setPointerCapture(e.pointerId))}),t.addEventListener(`pointermove`,e=>{d!==void 0&&i&&(a=((a+d-e.clientX)%i.width+i.width)%i.width,d=e.clientX,g())});for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,()=>d=void 0);return{element:t,show(e,t){i=K(e,t),a=Math.min(a,i.width-1),o=-1,g()},toggle(){return u=!u,s=performance.now(),u?(cancelAnimationFrame(c),c=0):h(),u},seek(e){a=i?.words[e]??0,g()}}}var dt={en:{title:`Sound first, then record`,story:`Paste a script and see how every word sounds in Spanish, English or Russian. Then rehearse it phrase by phrase, pauses included.`,create:`Paste your text`,rehearse:`Rehearse the example`,hint:`Press a word to hear it`,pause:`Pause the movement`,resume:`Resume the movement`,skip:`Skip to your scripts`,language:`Language of the phrase`},ru:{title:`Сначала звук, потом запись`,story:`Вставьте текст и посмотрите, как звучит каждое слово на испанском, английском или русском. Потом отрепетируйте его по фразам, вместе с паузами.`,create:`Вставить свой текст`,rehearse:`Репетировать на примере`,hint:`Нажмите на слово, чтобы услышать его`,pause:`Остановить движение`,resume:`Продолжить движение`,skip:`Перейти к текстам`,language:`Язык фразы`},es:{title:`Primero el sonido, luego la grabación`,story:`Pega un guion y mira cómo suena cada palabra en español, inglés o ruso. Después ensáyalo frase por frase, con sus pausas.`,create:`Pegar tu texto`,rehearse:`Ensayar con el ejemplo`,hint:`Pulsa una palabra para oírla`,pause:`Detener el movimiento`,resume:`Reanudar el movimiento`,skip:`Ir a tus guiones`,language:`Idioma de la frase`}},en={es:{name:`Español`,dialect:`es-ES`},en:{name:`English`,dialect:`en-GB`},ru:{name:`Русский`,dialect:`ru-RU`}};function tn(e){let t=J(`section`,`landing`);t.setAttribute(`aria-labelledby`,`landing-title`);let n=J(`h1`,`landing-title`);n.id=`landing-title`;let r=J(`p`,`landing-story`),a=i(``,e.create,`button primary`),o=i(``,e.rehearse,`button`),s=J(`div`,`landing-actions`);s.append(a,o);let c=J(`div`,`landing-text`);c.append(n,r,s);let l=J(`div`,`landing-languages`);l.setAttribute(`role`,`group`);let u=J(`p`,`landing-phrase`),d=J(`p`,`landing-hint`),f=J(`div`,`landing-demo`),p=dt.en,m=!1,h=i(``,()=>{m=y.toggle(),g()},`landing-motion`),g=()=>{h.textContent=m?p.resume:p.pause,h.setAttribute(`aria-label`,h.textContent)},_=J(`div`,`landing-foot`);_.append(d,h),f.append(l,u,_);let v=i(``,e.skip,`landing-skip`),y=ut(e=>{[...u.children].forEach((t,n)=>t.classList.toggle(`is-read`,n===e))}),b=J(`div`,`landing-inner`);b.append(c,f),t.append(v,y.element,b);let x=matchMedia(`(prefers-color-scheme: dark)`),C=`es`,w=`system`,T=``,E=()=>{let t=w===`dark`||w===`system`&&x.matches,n=C+t;if(n===T)return;T=n;let{dialect:r}=en[C],a=D(S(e.example,e.example.phrases[3],C))??[];u.lang=C,u.replaceChildren(...a.map(({word:t,ipa:n},a)=>{let o=i(``,()=>{y.seek(a),e.speak(t,C,r)},`landing-word`,t),s=J(`span`,`landing-ipa`,n.replace(/[[\]]/g,``));return s.lang=`und-fonipa`,o.append(s,J(`span`,``,t)),o}));for(let e of l.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.language===C));y.show(a.map(({ipa:e})=>e),t?`dark`:`light`)};for(let e of Object.keys(en)){let t=i(en[e].name,()=>{C=e,E(),y.seek(0)},`landing-language`);t.dataset.language=e,t.lang=e,l.append(t)}return x.addEventListener(`change`,E),{element:t,update(e,t){p=dt[e],g(),n.textContent=p.title,r.textContent=p.story;for(let[e,t]of[[v,p.skip],[a,p.create],[o,p.rehearse]])e.textContent=t,e.setAttribute(`aria-label`,t);d.textContent=p.hint,l.setAttribute(`aria-label`,p.language),w=t,E()}}}async function nn(){try{return await navigator.clipboard.writeText(`# Design: a voice you can see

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
`),!0}catch{return!1}}var rn=2026;function an(e){let t=J(`span`,`footer-icon`),n=J(`img`);n.src=`src/public/favicon.svg`,n.alt=``,n.width=40,n.height=40,n.draggable=!1;let r=-1/0;return t.addEventListener(`click`,({timeStamp:t})=>{let n=t-r<600;r=n?-1/0:t,n&&e()}),t.append(n),t}function on(e,t,n,r){let a=J(`footer`,`footer`),o=J(`span`,t?`failure`:``,t?e.unsaved:e.saved);o.id=`save-status`;let s=Math.max(rn,new Date().getFullYear()),c=J(`div`,`footer-brand`),l=J(`a`,`text-link`,`Denis Gutsuliak`);l.href=`https://d9911.org/`;let u=J(`small`,`copyright`,`© ${s===rn?rn:`${rn}–${s}`} `);u.append(l),c.append(J(`span`,``,e.about),u);let d=J(`div`,`footer-tools`),f=J(`a`,`text-link`,e.license);f.href=`LICENSE`,f.target=`_blank`,f.rel=`noopener`;let p=J(`a`,`text-link`,`GitHub`);return p.href=`https://github.com/d9911/TextIPA`,d.append(o,i(e.guide,n,`text-button`),f,p),a.append(c,an(r),d),a}var sn;function cn(e){let t=J(`nav`,`page-scroll-controls`);t.setAttribute(`aria-label`,e.pageNavigation);let n=e=>window.scrollTo({top:e?Math.max(0,document.documentElement.scrollHeight-innerHeight):0,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}),r=i(`↑`,()=>n(!1),`page-scroll-button`,e.scrollTop),a=i(`↓`,()=>n(!0),`page-scroll-button`,e.scrollBottom);return t.append(r,a),R(r,t,{placement:`below`}),R(a,t,{placement:`below`}),t}function ln(e){sn?.();let[t,n]=Array.from(e.querySelectorAll(`.page-scroll-button`)),r=0,i=()=>{r=0;let i=Math.max(0,document.documentElement.scrollHeight-innerHeight),a=document.documentElement.scrollTop;e.hidden=i<=4,t.disabled=a<=4,n.disabled=a>=i-4},a=()=>{r||=requestAnimationFrame(i)},o=new ResizeObserver(a);o.observe(document.body),window.addEventListener(`scroll`,a,{passive:!0}),window.addEventListener(`resize`,a,{passive:!0}),i(),sn=()=>{cancelAnimationFrame(r),o.disconnect(),window.removeEventListener(`scroll`,a),window.removeEventListener(`resize`,a)}}function un(e,t,n,r){let i=J(`p`,`reader-text`,e.text||r.noTranslation);i.lang=t;let a=n===`above`?D(e):void 0;if(a){i.classList.add(`annotated-text`),i.replaceChildren();let t=0;for(let n of w(e.text)){if(!n.word){i.append(document.createTextNode(n.text));continue}let e=J(`ruby`,`ipa-word`),r=J(`span`,`word-text`,n.text),o=J(`rt`,``,a[t++].ipa);o.lang=`und-fonipa`,e.append(r,o),i.append(e)}return[i]}let o=J(`p`,`reader-ipa`,e.ipa||r.blankIpa);return o.lang=`und-fonipa`,n===`above`&&e.ipa?[i,o,J(`p`,`word-ipa-note`,r.wordIpaMissing)]:[i,o]}function dn(e,t){if(!e?.trim())return;let n=J(`aside`,`stage-direction`);return n.append(J(`span`,`stage-direction-label`,t.stageDirection),J(`p`,``,`{`+e.trim()+`}`)),n}function er(e,t){let{project:n,phrase:r,copy:a,playing:o,voiceSpeaking:s,focusMode:c}=t,l=n.phrases.indexOf(r)+1,u=b(n),d=J(`div`,`reader-heading`);d.append(J(`span`,`eyebrow`,a.selected+` · `+String(l).padStart(2,`0`)+`/`+n.phrases.length),J(`span`,`pause-badge`,r.pauseMs/1e3+` `+a.seconds)),d.append(J(`span`,`reader-current-language`,a.readingLanguage+`: `+v(u,t.locale))),d.querySelector(`.pause-badge`)?.setAttribute(`aria-label`,a.pauses+`: `+r.pauseMs/1e3+` `+a.seconds);let f=J(`div`,`reader-content`);if(y(n).length>1&&t.showTranslation){let e=y(n);f.classList.add(`reader-language-columns`),f.style.setProperty(`--language-columns`,String(e.length));for(let i of e){let e=S(n,r,i),o=J(`div`,i===n.language?`reader-language-column`:`reader-language-column reader-translation`);o.append(J(`span`,`eyebrow`,v(i,t.locale)),...un(e,i,t.ipaDisplay,a)),f.append(o)}}else if(f.append(...un(S(n,r,u),u,t.ipaDisplay,a)),t.showTranslation){let e=J(`div`,`reader-translation`);e.append(J(`span`,`eyebrow`,a.translation));let t=J(`p`,``,r.translation?.trim()||a.noTranslation);r.translation?.trim()&&n.translationLanguage&&(t.lang=n.translationLanguage),e.append(t),f.append(e)}let p=dn(S(n,r,u).stageDirection??r.stageDirection,a);p&&f.prepend(p);let m=J(`div`,`reader-controls`),h=i(`⇤`,()=>t.jump(`first`),`icon-button`,a.first),g=i(`⇥`,()=>t.jump(`last`),`icon-button`,a.last);h.disabled=l===1,g.disabled=l===n.phrases.length;let _=i(o?a.stop:a.start,t.timer,`button primary`);_.setAttribute(`aria-pressed`,String(o)),m.append(h,i(`←`,()=>t.move(-1),`icon-button`,a.previous),_,i(`→`,()=>t.move(1),`icon-button`,a.next),g,i(s?a.stopVoice:a.listen,t.listen),i(c?a.exitFocus:a.focus,t.focus));let x=J(`div`,`rehearsal-clock`),C=J(`span`,``,((t.timerRemaining??t.timerTotal)/1e3).toFixed(1)+` `+a.seconds);C.id=`timer-countdown`;let w=J(`progress`);w.id=`timer-progress`,w.max=t.timerTotal,w.value=o||t.timerPaused?t.timerRemaining??t.timerTotal:t.timerTotal,w.setAttribute(`aria-label`,a.timerRemaining),x.append(J(`span`,``,o?a.timerRemaining:a.timerReady),C,w),t.paceControl.classList.add(`reader-pace`);for(let e of f.querySelectorAll(`.reader-ipa`))e.textContent===a.blankIpa&&e.remove();e.append(d,f,x,m,t.paceControl,J(`p`,`timer-note`,a.timerNote),J(`p`,`voice-note`,a.voiceInfo));for(let t of m.querySelectorAll(`button`)){let n=t.getAttribute(`aria-label`);R(t,e,{placement:`below`,text:n===a.focus||n===a.exitFocus?a.focusInfo:n===a.listen?a.voiceInfo:void 0})}}function q(e=document){for(let t of e.querySelectorAll(`.phrase-text, .phrase-ipa, .phrase-translation`))t.style.height=`auto`,t.style.height=t.scrollHeight+4+`px`}var tr;function nr(e){if(tr?.disconnect(),!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&`IntersectionObserver`in window){tr=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add(`revealed`),tr?.unobserve(t.target))},{threshold:.03});for(let t of e.querySelectorAll(`.phrase-row`))t.classList.add(`reveal-ready`),tr.observe(t)}}function rr(e,t){let{project:n,rows:r,focusedId:o,busy:s,copy:c}=t,l=new Map(n.phrases.map((e,t)=>[e.id,t+1])),u=null;for(let d of r){d.block&&d.block!==u&&(e.append(J(`h3`,`block-heading`,d.block)),u=d.block);let r=J(`article`,`phrase-row`+(d.id===o?` selected`:``));r.dataset.id=d.id;let f=i(String(l.get(d.id)).padStart(2,`0`),()=>t.select(d),`phrase-number`,c.selected+`: `+d.text);r.append(f);let p=J(`div`,`phrase-columns`),m=J(`textarea`,`phrase-text`);m.value=d.text,m.lang=n.language,m.rows=Math.max(2,Math.ceil(d.text.length/60)),m.maxLength=1500,m.disabled=s,m.setAttribute(`aria-label`,c.original+` `+l.get(d.id));let h=J(`textarea`,`phrase-ipa`);h.value=d.ipa,h.rows=m.rows,h.maxLength=5e3,h.disabled=s,h.placeholder=c.blankIpa,h.setAttribute(`aria-label`,c.ipa+` `+l.get(d.id));let g=J(`span`,`ipa-status`,d.ipaStatus===`reviewed`?c.reviewed:c.draft),_=J(`input`);_.type=`checkbox`,_.checked=d.ipaStatus===`reviewed`,_.disabled=s||!d.ipa,m.addEventListener(`focus`,t.checkpoint),m.addEventListener(`input`,()=>{d.text=m.value,delete d.wordIpa,q(r),d.ipa=``,d.ipaStatus=`empty`,d.done=!1,k.checked=!1,h.value=``,_.checked=!1,_.disabled=!0,g.textContent=c.draft,t.changed(),t.focused()===d.id&&t.reader()}),h.addEventListener(`focus`,t.checkpoint),h.addEventListener(`input`,()=>{d.ipa=h.value,delete d.wordIpa,q(r),d.ipaStatus=h.value.trim()?`draft`:`empty`,_.checked=!1,_.disabled=!h.value.trim(),g.textContent=c.draft,t.changed(),t.focused()===d.id&&t.reader()}),_.addEventListener(`change`,()=>{t.checkpoint(),d.ipaStatus=_.checked?`reviewed`:`draft`,g.textContent=_.checked?c.reviewed:c.draft,t.changed()});let b=J(`div`,`phrase-cell`);b.append(m);let x=J(`div`,`phrase-cell`);x.append(h,g),p.append(b,x);let C=t.focusMode&&t.ipaDisplay===`above`,w=(e,n,r)=>{if(!C)return;e.classList.add(`word-preview-cell`);let i=J(`div`,`phrase-word-preview`);i.append(...un(n,r,t.ipaDisplay,c)),e.prepend(i)},T=(e,r,i)=>{let o=J(`textarea`,`stage-direction-input`);o.value=r.stageDirection??``,o.rows=2,o.maxLength=3e3,o.disabled=s,o.lang=i,o.placeholder=c.stageDirectionPlaceholder,o.addEventListener(`focus`,t.checkpoint),o.addEventListener(`input`,()=>{r.stageDirection=o.value,i!==n.language&&(d.translations??={},d.translations[i]=r),t.changed(),t.focused()===d.id&&t.reader()});let u=a(c.stageDirection+` · `+v(i,t.locale)+` `+l.get(d.id),o,`stage-direction-field`);if(e.append(u),t.focusMode){u.hidden=!0;let t=dn(r.stageDirection,c);t&&e.prepend(t)}};if(T(b,d,n.language),w(b,d,n.language),C&&!(t.showTranslation&&n.columnLanguages)&&(x.hidden=!0,p.classList.add(`inline-reading-columns`)),t.showTranslation&&n.columnLanguages){let e=y(n);p.classList.add(`phrase-language-columns`),p.style.setProperty(`--language-columns`,String(e.length)),b.prepend(J(`span`,`field-label`,v(n.language,t.locale))),b.append(h,g),x.remove();for(let i of e.filter(e=>e!==n.language)){let e=S(n,d,i),a=J(`div`,`phrase-cell`),o=J(`textarea`,`phrase-text phrase-version-text`);o.value=e.text,o.lang=i,o.rows=2,o.maxLength=3e3,o.disabled=s,o.setAttribute(`aria-label`,v(i,t.locale)+` `+l.get(d.id));let u=J(`textarea`,`phrase-ipa`);u.value=e.ipa,u.rows=2,u.placeholder=c.blankIpa,u.maxLength=5e3,u.disabled=s,u.setAttribute(`aria-label`,c.ipa+` · `+v(i,t.locale)+` `+l.get(d.id));for(let e of[o,u])e.addEventListener(`focus`,t.checkpoint);o.addEventListener(`input`,()=>{d.translations??={},d.translations[i]=e,e.text=o.value,delete e.wordIpa,e.ipa=``,e.ipaStatus=`empty`,u.value=``,i===n.translationLanguage&&(d.translation=e.text),q(r),t.changed(),t.focused()===d.id&&t.reader()}),u.addEventListener(`input`,()=>{d.translations??={},d.translations[i]=e,e.ipa=u.value,delete e.wordIpa,e.ipaStatus=e.ipa.trim()?`draft`:`empty`,q(r),t.changed(),t.focused()===d.id&&t.reader()}),a.append(J(`span`,`field-label`,v(i,t.locale)),o,u),T(a,e,i),w(a,e,i),p.append(a)}}else if(t.showTranslation){let e=J(`textarea`,`phrase-translation`);e.value=d.translation??``,e.placeholder=c.noTranslation,e.rows=1,e.maxLength=3e3,e.disabled=s,e.setAttribute(`aria-label`,c.translation+` `+l.get(d.id)),n.translationLanguage&&(e.lang=n.translationLanguage),e.addEventListener(`focus`,t.checkpoint),e.addEventListener(`input`,()=>{d.translation=e.value,q(r),t.changed(),t.focused()===d.id&&t.reader()}),p.append(a(c.translation+` `+l.get(d.id),e,`translation-field`))}r.append(p);let E=J(`div`,`phrase-meta`),D=J(`input`);D.type=`number`,D.min=`0`,D.max=`10`,D.step=`.1`,D.value=String(d.pauseMs/1e3),D.disabled=s,D.addEventListener(`change`,()=>{let e=Number(D.value);Number.isFinite(e)&&e>=0&&e<=10?(t.checkpoint(),d.pauseMs=Math.round(e*1e3),t.changed(),t.reader()):D.value=String(d.pauseMs/1e3)});let O=J(`input`,`notes`);O.value=d.note,O.maxLength=3e3,O.placeholder=c.notesPlaceholder,O.disabled=s,O.setAttribute(`aria-label`,c.notes),O.addEventListener(`focus`,t.checkpoint),O.addEventListener(`input`,()=>{d.note=O.value,t.changed()});let k=J(`input`);k.type=`checkbox`,k.checked=d.done,k.disabled=s,k.addEventListener(`change`,()=>{t.checkpoint(),d.done=k.checked,t.changed()});let A=i(`×`,()=>t.remove(d),`icon-button subdued`,c.remove);R(A,r,{text:c.removePhraseHint,placement:`below`}),A.disabled=s||n.phrases.length===1,E.append(a(c.pauses+` (`+c.seconds+`)`,D,`inline-field`),a(c.checked,_,`check-field`),a(c.done,k,`check-field`),O,A),r.append(E),e.append(r)}q(e),nr(e)}var ir,ar;function or(e){ar?.disconnect(),document.body.classList.remove(`footer-visible`),(ar=new IntersectionObserver(([e])=>{if(!e)return;document.body.classList.toggle(`footer-visible`,e.isIntersecting);let t=document.querySelector(`.sidebar-footer`);t&&(t.inert=e.isIntersecting)})).observe(e)}function sr(e,t){document.documentElement.style.setProperty(`--stage-direction-color`,e.stageDirectionColor),document.body.classList.toggle(`header-sticky`,e.headerSticky),document.body.classList.toggle(`sidebar-collapsed`,e.sidebarCollapsed);for(let t of[`headerSticky`,`sidebarCollapsed`,`scrollToPhrase`,`showTranslation`]){let n=document.querySelector(`[data-preference="${t}"]`);n&&(n.checked=e[t])}let n=document.querySelector(`.sidebar-toggle`),r=e.sidebarCollapsed?t.expandSidebar:t.collapseSidebar;n?.setAttribute(`aria-expanded`,String(!e.sidebarCollapsed)),n?.setAttribute(`aria-label`,r),document.querySelector(`.sidebar-heading-label`)?.setAttribute(`aria-expanded`,String(!e.sidebarCollapsed)),n&&(n.querySelector(`.sidebar-label`).textContent=r)}function cr(e){ir?.disconnect();let t=()=>document.documentElement.style.setProperty(`--header-height`,e.offsetHeight+`px`);t(),(ir=new ResizeObserver(t)).observe(e)}var t=`{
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
`;function lr(e,t){return e===`en`?t===`en-US`?`en-us`:`en-gb`:e}function ur(e){e=e.replace(/ˌ/g,``).replace(/ɛ/g,`e`).replace(/ɪ/g,`i`).replace(/ʊ/g,`u`).replace(/ʎ/g,`ʝ`).replace(/g/g,`ɡ`).replace(/uˈe/g,`wˈe`);let t=new Set([`pɾ`,`bɾ`,`βɾ`,`tɾ`,`dɾ`,`ðɾ`,`kɾ`,`ɡɾ`,`ɣɾ`,`fɾ`,`pl`,`bl`,`βl`,`kl`,`ɡl`,`ɣl`,`fl`,`tʃ`]);for(;e.includes(`ˈ`);){let n=e.indexOf(`ˈ`),r=e.slice(0,n)+e.slice(n+1),i=n;for(;i>0&&!`aeiouəɑ`.includes(r[i-1]);)i--;let a=r.slice(i,n),o=0;if(i!==0){let e=/[jw]$/.test(a)?a.slice(-1):``,r=e?a.slice(0,-1):a;o=n-(t.has(r.slice(-2))?r.slice(-2):r.slice(-1)).length-e.length}e=r.slice(0,o)+`§`+r.slice(o)}return e.replace(/§/g,`ˈ`).replace(/tʃ/g,`t͡ʃ`).replace(/([aeou])i(?![aeiou])/g,`$1i̯`).replace(/([aeio])u(?![aeiou])/g,`$1u̯`)}function dr(e,t,n){let r=e.replace(/[​-‍﻿]/g,``).replace(/\s+/g,` `).trim();return t===`es`&&(r=r.split(` `).map(ur).join(` `),n===`es-419`&&(r=r.replace(/θ/g,`s`))),`[`+r+`]`}var Y=new Map,X,ei=0,ti=!1;async function ni(){if(ri())try{let e=await fetch(`/api/health`,{signal:AbortSignal.timeout(1e4)});ti=e.ok&&(await e.json()).engineAvailable===!0}catch{ti=!1}return ti||location.protocol.startsWith(`http`)&&typeof Worker<`u`&&typeof WebAssembly<`u`}function ri(){return location.protocol===`http:`&&/^(127\.0\.0\.1|localhost)$/.test(location.hostname)}async function ii(e){let t=ti?await ai(e):await ci(e);if(!Array.isArray(t)||t.length!==e.texts.length||t.some(e=>typeof e!=`string`))throw Error(`ENGINE_FAILED`);return t}async function ai(e){let t=await fetch(`/api/ipa`,{signal:AbortSignal.timeout(45e3),method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)}),n=await t.json();if(!t.ok)throw Error(n.error??`ENGINE_FAILED`);return n.ipa}function oi(e){X?.terminate(),X=void 0;for(let{reject:t}of Y.values())t(Error(e));Y.clear()}function si(){return X||((X=new Worker(new URL(`src/public/espeak/worker.js`,document.baseURI),{type:`module`})).addEventListener(`message`,({data:e})=>{let t=Y.get(e.id);Y.delete(e.id),e.ipa?t?.resolve(e.ipa):t?.reject(Error(e.error??`ENGINE_FAILED`))}),X.addEventListener(`error`,()=>oi(`ENGINE_MISSING`)),X)}async function ci({texts:e,language:t,dialect:n}){let r=++ei,i;try{return(await new Promise((a,o)=>{Y.set(r,{resolve:a,reject:o}),i=setTimeout(()=>oi(`ENGINE_TIMEOUT`),9e4),si().postMessage({id:r,voice:lr(t,n),texts:e})})).map(e=>dr(e,t,n))}finally{clearTimeout(i)}}var Z=new Map([[`hello-multilingual.json`,`{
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
`],[`kolobok-es-ru.json`,t]]);async function li(e){if(ri())try{let t=await fetch(`/api/examples`,{signal:e});if(t.ok)return await t.json()}catch(t){if(e.aborted)throw t}return[...Z].map(([e,t])=>({name:e,size:t.length}))}async function ui(e,t){let n=Z.get(e);if(n!==void 0)return n;let r=await fetch(`/api/examples/file?name=`+encodeURIComponent(e),{signal:t});if(!r.ok)throw Error(`INVALID_FILE`);return r.text()}function di(e,t,n){let r=o(e.examples,e.close);r.dialog.classList.add(`examples-dialog`);let a=J(`p`,`muted`,e.loading),s=J(`div`,`example-list`);r.body.append(J(`p`,`muted`,e.examplesHint),a,s),r.dialog.showModal();let c=new AbortController;r.dialog.addEventListener(`close`,()=>c.abort()),li(c.signal).then(o=>{a.textContent=o.length?``:e.examplesEmpty,a.hidden=o.length>0;for(let a of o){let o=i(``,()=>{o.disabled=!0,ui(a.name,c.signal).then(e=>{r.dialog.close(),t([new File([e],a.name,{type:a.name.endsWith(`.json`)?`application/json`:`text/plain`})])}).catch(e=>{c.signal.aborted||(o.disabled=!1,n(e))})},`example-entry`,e.openFile+`: `+a.name);o.append(J(`strong`,``,a.name),J(`span`,`muted small`,a.name.split(`.`).pop().toUpperCase()),J(`span`,``,`↑`)),s.append(o)}}).catch(t=>{c.signal.aborted||(a.textContent=e.error,n(t))})}var ea={ru:{offline:`Без подключения: тексты доступны. Новая IPA доступна для языков, которые уже загружались.`,update:`Есть обновление приложения. Закройте все окна Text IPA и откройте снова.`,failed:`Офлайн-режим не подготовлен. Перезагрузите страницу, когда будет соединение.`},en:{offline:`Offline: your texts are available. New IPA works for languages already used on this device.`,update:`An app update is ready. Close all Text IPA windows and reopen.`,failed:`Offline mode is not ready. Reload the page when you are online.`},es:{offline:`Sin conexión: tus textos están disponibles. La nueva IPA funciona con los idiomas ya usados en este dispositivo.`,update:`Hay una actualización. Cierra todas las ventanas de Text IPA y vuelve a abrir.`,failed:`El modo sin conexión no está preparado. Recarga la página cuando tengas conexión.`}};function ta(e,t){`serviceWorker`in navigator&&location.protocol.startsWith(`http`)&&(window.addEventListener(`offline`,()=>t(ea[e()].offline)),navigator.onLine||t(ea[e()].offline),navigator.serviceWorker.register(`sw.js`,{updateViaCache:`none`}).then(n=>{let r=()=>{n.waiting&&navigator.serviceWorker.controller&&t(ea[e()].update)};r(),n.addEventListener(`updatefound`,()=>{n.installing?.addEventListener(`statechange`,r)}),window.addEventListener(`focus`,()=>{n.update().catch(()=>{})})}).catch(()=>t(ea[e()].failed)))}function na(e,t,n){let r=e.filter(e=>e.localService&&e.lang.toLowerCase().split(`-`)[0]===t.toLowerCase().split(`-`)[0]);return r.find(e=>e.lang.toLowerCase()===n.toLowerCase())??r[0]}var Q={project:150,block:250,phrase:150,q:300,focus:1,ipa:5};function ra(e,t){if([`project`,`block`,`phrase`,`q`,`focus`].some(t=>e.has(t)))return e;let n=new URLSearchParams(t);if(e.has(`ipa`)){n.delete(`ipa`);for(let t of e.getAll(`ipa`))n.append(`ipa`,t)}return n}function ia(e,t,n){return e.filter(e=>n?(e.text+` `+e.ipa+` `+e.note).toLocaleLowerCase().includes(n.toLocaleLowerCase()):!t||e.block===t)}function aa(e,t){let n=!1,r=t=>{let r=e.getAll(t),i=r[0]??``;return r.length>1||i.length>Q[t]||/[\u0000-\u001f\u007f]/u.test(i)||t===`focus`&&i&&i!==`1`?(n=!0,``):i},i=r(`project`),a=r(`block`),o=r(`phrase`),s=r(`q`),c=r(`focus`)===`1`,l=r(`ipa`);l&&l!==`above`&&l!==`line`&&(n=!0);let u=l===`above`||l===`line`?l:t.settings.ipaDisplay,d=t.projects.find(e=>e.id===i),f=d??t.projects.find(e=>e.id===t.activeId)??t.projects[0];if(i&&!d&&(n=!0),!f)return(a||o||s||c)&&(n=!0),{state:{projectId:null,block:``,phraseId:null,query:``,focus:!1,ipaDisplay:u},corrected:n};i&&!d&&(a=``),a&&!f.phrases.some(e=>e.block===a)&&(a=``,n=!0);let p=!i||d?f.phrases.find(e=>e.id===o):void 0;o&&!p&&(n=!0),!s&&p&&a&&p.block!==a&&(a=p.block,n=!0);let m=ia(f.phrases,``,s),h=m.find(e=>e.block===a),g=m.find(e=>e.id===p?.id)??h??m[0];return o&&g?.id!==o&&(n=!0),c&&!g&&(n=!0),{state:{projectId:f.id,block:a,phraseId:g?.id??null,query:s,focus:c&&!!g,ipaDisplay:u},corrected:n}}function oa(e,t){let n=new URL(e);for(let e of Object.keys(Q))n.searchParams.delete(e);return t.ipaDisplay&&n.searchParams.set(`ipa`,t.ipaDisplay),t.projectId&&(n.searchParams.set(`project`,t.projectId),t.block&&n.searchParams.set(`block`,t.block),t.phraseId&&n.searchParams.set(`phrase`,t.phraseId),t.query&&n.searchParams.set(`q`,t.query),t.focus&&n.searchParams.set(`focus`,`1`)),n.pathname+n.search+n.hash}var sa=class{index=0;last=0;session=crypto.randomUUID();storageKey=`espanol-text-ipa:navigation-session:v1`;browser;constructor(e){this.browser=e;try{let t=JSON.parse(e.sessionStorage.getItem(this.storageKey)??`null`),n=e.history.state?.textIpaNavigation;t&&typeof t.session==`string`&&n?.session===t.session&&Number.isInteger(t.last)&&Number.isInteger(n.index)&&n.index>=0&&n.index<=t.last&&(this.session=t.session,this.index=n.index,this.last=t.last)}catch{}this.remember(),this.replace(this.browser.location.pathname+this.browser.location.search+this.browser.location.hash)}remember(){try{this.browser.sessionStorage.setItem(this.storageKey,JSON.stringify({session:this.session,last:this.last}))}catch{}}get canBack(){return this.index>0}get canForward(){return this.index<this.last}entry(){let e=this.browser.history.state;return{...e&&typeof e==`object`?e:{},textIpaNavigation:{session:this.session,index:this.index}}}replace(e){this.browser.history.replaceState(this.entry(),``,e)}write(e,t){this.browser.location.pathname+this.browser.location.search+this.browser.location.hash!==e&&(t===`push`?(this.index++,this.last=this.index,this.remember(),this.browser.history.pushState(this.entry(),``,e)):this.replace(e))}restore(e){let t=e?.textIpaNavigation;t?.session===this.session&&Number.isInteger(t.index)&&t.index>=0&&t.index<=this.last?this.index=t.index:(this.index=0,this.last=0)}};function n(e,t,n,r,i,a,o,s){return{symbol:e,languages:t,spelling:n,example:r,russian:i,tip:{ru:a,en:o,es:s}}}var r=[`es`,`en`],ua=[n(`ˈ`,r,`—`,`cable [ˈkaβle]`,`ударение перед слогом`,`Следующий слог ударный.`,`The following syllable is stressed.`,`La sílaba siguiente es tónica.`),n(`ˌ`,r,`—`,`pronunciation [prəˌnʌnsiˈeɪʃən]`,`второстепенное ударение`,`Слабее основного ударения.`,`Weaker than primary stress.`,`Más débil que el acento principal.`),n(`ː`,[`en`],`—`,`see [siː]`,`долгий звук`,`Удлиняет предшествующий звук.`,`Lengthens the preceding sound.`,`Alarga el sonido anterior.`),n(`͡`,r,`ch / ch`,`chico · cheese [t͡ʃ]`,`два знака, один слитный звук`,`Связка объединяет два элемента.`,`A tie bar joins two elements.`,`La ligadura une dos elementos.`),n(`̯`,[`es`],`i, u в дифтонге`,`hoy [oi̯]`,`не отдельный слог`,`Гласный не образует отдельный слог.`,`The vowel does not form a separate syllable.`,`La vocal no forma una sílaba propia.`),n(`a`,[`es`],`a`,`casa`,`ориентир: «а»`,`Открытый гласный.`,`Open vowel.`,`Vocal abierta.`),n(`e`,[`es`],`e`,`mesa`,`ориентир: «э»`,`Не добавляйте «й».`,`Avoid adding a y glide.`,`No añadas una deslizada.`),n(`i`,[`es`],`i`,`sí`,`ориентир: «и»`,`Гласный переднего ряда.`,`Front vowel.`,`Vocal anterior.`),n(`o`,[`es`],`o`,`como`,`ориентир: «о»`,`Округлите губы.`,`Round the lips.`,`Redondea los labios.`),n(`u`,[`es`],`u`,`tú`,`ориентир: «у»`,`Губы округлены.`,`Rounded lips.`,`Labios redondeados.`),n(`ɾ`,[`es`],`r`,`pero`,`короткое «р»`,`Один удар кончика языка.`,`One tongue-tip tap.`,`Un golpe de la punta de la lengua.`),n(`r`,[`es`],`rr; r в начале`,`perro · rojo`,`раскатистое «р»`,`Вибрация кончика языка.`,`Tongue-tip vibration.`,`Vibración de la punta de la lengua.`),n(`β`,[`es`],`b, v в контексте`,`cable · la vida`,`между «б» и «в»; не русское «в»`,`Сблизьте губы без полного смыкания.`,`Bring lips close without sealing them.`,`Acerca los labios sin cerrarlos.`),n(`ð`,r,`d / th`,`cada · this`,`точного русского аналога нет`,`Легко приблизьте язык к передним зубам; пропускайте воздух с голосом.`,`Voiced dental sound.`,`Sonido dental sonoro.`),n(`θ`,r,`z, c перед e/i / th`,`cinco · think`,`точного русского аналога нет`,`Расположите кончик языка у передних зубов или между ними; выдувайте воздух без голоса.`,`Voiceless dental sound.`,`Sonido dental sordo.`),n(`ɣ`,[`es`],`g в контексте`,`amigo`,`мягкое по смыканию «г», не «гь»`,`Задняя часть языка не смыкается полностью.`,`No complete closure at the back of the tongue.`,`Sin cierre completo en la parte posterior de la lengua.`),n(`x`,[`es`],`j; g перед e/i`,`jamón · gente`,`ориентир: «х»`,`Глухое трение в задней части рта.`,`Voiceless friction at the back of the mouth.`,`Fricción sorda en la parte posterior de la boca.`),n(`ɲ`,[`es`],`ñ`,`niño`,`ориентир: «нь»`,`Нёбный носовой звук.`,`Palatal nasal.`,`Nasal palatal.`),n(`ʝ`,[`es`],`y; ll при yeísmo`,`yo · calle`,`ориентир: «й» с более тесным проходом`,`Звонкий нёбный звук; зависит от региона.`,`Voiced palatal sound; varies by region.`,`Sonido palatal sonoro; varía según la región.`),n(`j`,r,`i / y`,`pie · yes`,`ориентир: «й»`,`Короткий переход к гласному.`,`A brief glide into a vowel.`,`Deslizamiento breve hacia una vocal.`),n(`w`,r,`u / w`,`puerta · we`,`краткое «у», не «в»`,`Начните с округлённых губ.`,`Start with rounded lips.`,`Empieza con los labios redondeados.`),n(`ŋ`,r,`n перед k/g / ng`,`banco · sing`,`носовой звук без отдельного «г»`,`Задняя часть языка касается мягкого нёба.`,`Back of tongue contacts the soft palate.`,`La parte posterior de la lengua toca el velo.`),n(`t͡ʃ`,r,`ch`,`chico · cheese`,`ориентир: «ч»`,`Один слитный звук.`,`One joined sound.`,`Un sonido unido.`),n(`ʃ`,[`en`],`sh`,`ship`,`ориентир: «ш»`,`Глухой шипящий.`,`Voiceless postalveolar fricative.`,`Fricativa postalveolar sorda.`),n(`ʒ`,[`en`],`s в контексте`,`vision`,`ориентир: «ж»`,`Звонкая пара к [ʃ].`,`Voiced counterpart of [ʃ].`,`Pareja sonora de [ʃ].`),n(`d͡ʒ`,[`en`],`j; g в контексте`,`job · giant`,`ориентир: слитное «дж»`,`Одна аффриката.`,`One affricate.`,`Una africada.`),n(`ɹ`,[`en`],`r`,`red`,`не раскатывайте русское «р»`,`Без удара кончика языка.`,`No tongue-tip tap.`,`Sin golpe de la punta de la lengua.`),n(`h`,[`en`],`h`,`hello`,`лёгкий выдох, не сильное «х»`,`Гортанный звук.`,`Glottal sound.`,`Sonido glotal.`),n(`ɪ`,[`en`],`i в контексте`,`ship`,`краткий звук между «и» и «ы»`,`Отличайте от [iː].`,`Distinguish it from [iː].`,`Distingue este sonido de [iː].`),n(`iː`,[`en`],`ee; ea`,`sheep · see`,`долгое «и» как ориентир`,`Отличайте от [ɪ].`,`Distinguish it from [ɪ].`,`Distingue este sonido de [ɪ].`),n(`æ`,[`en`],`a в контексте`,`cat`,`открытый звук между «э» и «а»`,`Раскройте рот шире, чем для [e].`,`Open wider than for [e].`,`Abre más la boca que para [e].`),n(`ə`,[`en`],`безударные гласные`,`about`,`очень краткий нейтральный гласный`,`Schwa, обычно без ударения.`,`Schwa, usually unstressed.`,`Schwa, normalmente átona.`),n(`ʌ`,[`en`],`u; o в контексте`,`cup · love`,`ориентир: короткое открытое «а»`,`Не округляйте губы.`,`Do not round the lips.`,`No redondees los labios.`),n(`ʊ`,[`en`],`oo; u в контексте`,`book · put`,`короткое ненапряжённое «у»`,`Отличайте от [uː].`,`Distinguish it from [uː].`,`Distingue este sonido de [uː].`),n(`uː`,[`en`],`oo в контексте`,`food`,`долгое «у» как ориентир`,`Отличайте от [ʊ].`,`Distinguish it from [ʊ].`,`Distingue este sonido de [ʊ].`),n(`eɪ`,[`en`],`a; ay`,`day`,`ориентир: «эй»`,`Два качества в одном слоге.`,`Two vowel qualities in one syllable.`,`Dos cualidades vocálicas en una sílaba.`),n(`aɪ`,[`en`],`i; y`,`my`,`ориентир: «ай»`,`Один слог.`,`One syllable.`,`Una sílaba.`),n(`əʊ / oʊ`,[`en`],`o; oa`,`go · boat`,`ориентир: переход к «у»`,`Британский / американский вариант.`,`British / American variant.`,`Variante británica / estadounidense.`),n(`ɒ / ɑː`,[`en`],`o в контексте`,`lot`,`открытое «о» / открытое долгое «а»`,`Вариант зависит от акцента.`,`The variant depends on the accent.`,`La variante depende del acento.`),n(`ɔː`,[`en`],`aw; or`,`law`,`долгое открытое «о»`,`Округлённый гласный.`,`Rounded vowel.`,`Vocal redondeada.`),n(`ɜː / ɝ`,[`en`],`ir; ur; er`,`bird`,`точного русского аналога нет`,`Британский / американский вариант с r-окраской.`,`British / American r-coloured variant.`,`Variante británica / estadounidense con coloración de r.`)],$=[`ru`,`es`,`en`];ua.push(n(`b`,$,`RU: б · ES: b, v · EN: b`,`был · boca / vaca (после паузы) · book`,`звонкое «б»`,`Сомкните губы, затем откройте их с голосом. В испанском b/v в других позициях часто произносятся без полного смыкания.`,`Close both lips, then release with voicing. Spanish b/v often have no complete closure in other positions.`,`Cierra los labios y ábrelos con voz. En otras posiciones, b/v suelen pronunciarse sin cierre completo.`),n(`p`,$,`RU: п · ES: p · EN: p`,`папа · pan · spin`,`глухое «п»`,`Сомкните и разомкните губы без голоса. Придыхание зависит от языка и позиции.`,`Close and release both lips without voicing. Aspiration depends on language and position.`,`Cierra y abre los labios sin voz. La aspiración depende del idioma y la posición.`),n(`t`,$,`RU: т · ES: t · EN: t`,`там · todo · stop`,`глухое «т»`,`Смычка передней части языка; место контакта и придыхание зависят от языка.`,`Make a closure with the front of the tongue; contact position and aspiration depend on language.`,`Haz un cierre con la parte anterior de la lengua; el contacto y la aspiración dependen del idioma.`),n(`d`,$,`RU: д · ES: d · EN: d`,`дом · dos (после паузы) · day`,`звонкое «д»`,`Смычка передней части языка с голосом. В испанском между гласными смыкание обычно неполное.`,`Make a voiced closure with the front of the tongue. Spanish d usually has incomplete closure between vowels.`,`Haz un cierre con la parte anterior de la lengua y voz. Entre vocales, la d española suele tener un cierre incompleto.`),n(`k`,$,`RU: к · ES: c, qu · EN: k, c`,`кот · casa / queso · skin`,`глухое «к»`,`Сомкните заднюю часть языка с мягким нёбом, затем отпустите без голоса.`,`Close the back of the tongue against the soft palate, then release without voicing.`,`Cierra la parte posterior de la lengua contra el velo y suelta sin voz.`),n(`ɡ`,$,`RU: г · ES: g, gu · EN: g`,`год · gato (после паузы) · go`,`звонкое «г»`,`Смычка задней части языка с мягким нёбом и голосом.`,`Make a voiced closure with the back of the tongue against the soft palate.`,`Haz un cierre con la parte posterior de la lengua contra el velo, con voz.`),n(`m`,$,`RU: м · ES: m · EN: m`,`мама · mano · man`,`носовое «м»`,`Губы сомкнуты; воздух проходит через нос с голосом.`,`Close the lips; voiced air passes through the nose.`,`Cierra los labios; el aire pasa por la nariz con voz.`),n(`n`,$,`RU: н · ES: n · EN: n`,`нос · no · no`,`носовое «н»`,`Сомкните переднюю часть языка; пропускайте воздух через нос с голосом.`,`Make a closure with the front of the tongue; pass voiced air through the nose.`,`Cierra con la parte anterior de la lengua; deja pasar el aire por la nariz con voz.`),n(`f`,$,`RU: ф · ES: f · EN: f`,`факт · foto · fine`,`глухое «ф»`,`Приблизьте нижнюю губу к верхним зубам и выдувайте воздух без голоса.`,`Bring the lower lip close to the upper teeth and pass air without voicing.`,`Acerca el labio inferior a los dientes superiores y deja pasar aire sin voz.`),n(`v`,[`ru`,`en`],`RU: в · EN: v`,`вот · very`,`звонкое «в»`,`Нижняя губа у верхних зубов; воздух идёт с голосом. Испанская буква v обычно не обозначает этот звук.`,`Lower lip near the upper teeth, with voicing. Spanish letter v normally does not represent this sound.`,`Labio inferior cerca de los dientes superiores, con voz. La letra v española normalmente no representa este sonido.`),n(`s`,$,`RU: с · ES: s, z/c при seseo · EN: s`,`сад · sol · see`,`глухое «с»`,`Создайте узкий проход передней частью языка; выдувайте воздух без голоса.`,`Make a narrow channel with the front of the tongue and pass air without voicing.`,`Forma un canal estrecho con la parte anterior de la lengua y deja pasar aire sin voz.`),n(`z`,[`ru`,`en`],`RU: з · EN: z, s`,`зал · zoo / roses`,`звонкое «з»`,`Произнесите щелевой звук с голосом; передняя часть языка образует узкий проход.`,`Use voicing with a narrow channel formed by the front of the tongue.`,`Usa la voz con un canal estrecho formado por la parte anterior de la lengua.`),n(`l`,$,`RU: л ([ɫ], [lʲ]) · ES: l · EN: l`,`RU: [ɫ]/[lʲ] · ES: lado · EN: leaf`,`боковое «л»`,`Передняя часть языка смыкается; воздух идёт по бокам. Тёмное [ɫ] и мягкое [lʲ] требуют дополнительных знаков.`,`Make a front tongue closure and pass air along the sides. Dark [ɫ] and palatalized [lʲ] need additional symbols.`,`Haz un cierre con la parte anterior de la lengua y deja pasar aire por los lados. [ɫ] y [lʲ] requieren signos adicionales.`),n(`ʲ`,[`ru`],`смягчение согласной`,`мел [mʲel]`,`палатализация`,`Дополнительный знак: поднимите среднюю часть языка к твёрдому нёбу при произнесении согласного.`,`An additional mark: raise the tongue body towards the hard palate while making the consonant.`,`Signo adicional: eleva el cuerpo de la lengua hacia el paladar duro al pronunciar la consonante.`));function da(e){let t=e.trim().toLocaleLowerCase();return ua.filter(e=>!t||[e.symbol,e.spelling,e.example,e.russian,...Object.values(e.tip)].join(` `).toLocaleLowerCase().includes(t))}var eo={ru:{language:`Язык подсказок`,search:`Найти символ, букву или пример`,symbol:`Символ IPA`,spelling:`Буквы в слове`,example:`Пример`,hint:`Как произнести`,intro:`IPA обозначает звуки независимо от языка. Символы, написания и примеры ниже — общая база; язык подсказок меняет только объяснение произношения. Это краткая справка, полный алфавит доступен по ссылке. Русские аналоги приблизительны.`,practice:`Прочитайте пример → проверьте положение языка и губ → произнесите фразу целиком. Для звучания отдельных символов откройте интерактивную таблицу IPA.`,sources:`Источники и звучание`,empty:`Нет подходящих символов. Попробуйте другой запрос или язык.`},en:{language:`Hint language`,search:`Find a symbol, spelling or example`,symbol:`IPA symbol`,spelling:`Spelling`,example:`Example`,hint:`How to pronounce`,intro:`IPA represents sounds across languages. Symbols, spellings and examples stay the same; hint language changes only the pronunciation explanation. This is a short guide; the full alphabet is linked below. Russian equivalents are approximate.`,practice:`Read the example → check your tongue and lips → say the whole phrase. Use the interactive IPA chart to hear individual symbols.`,sources:`Sources and sounds`,empty:`No matching symbols. Try another search or language.`},es:{language:`Idioma de las pistas`,search:`Buscar símbolo, letras o ejemplo`,symbol:`Símbolo IPA`,spelling:`Letras`,example:`Ejemplo`,hint:`Cómo pronunciar`,intro:`La IPA representa sonidos independientemente del idioma. Los símbolos, letras y ejemplos permanecen; el idioma de las pistas cambia solo la explicación. Esta guía es breve; la tabla completa está enlazada abajo. Los equivalentes rusos son aproximados.`,practice:`Lee el ejemplo → comprueba la lengua y los labios → pronuncia la frase entera. Abre la tabla IPA interactiva para escuchar símbolos individuales.`,sources:`Fuentes y sonidos`,empty:`No hay símbolos coincidentes. Prueba otra búsqueda o idioma.`}};function to(e){let t=()=>ce[e],n=eo[e],r=o(t().guideTitle,t().close);r.dialog.classList.add(`guide-dialog`),r.body.append(J(`p`,`guide-intro`,n.intro),J(`p`,`guide-practice muted`,n.practice));let i=e,s=J(`input`);s.type=`search`,s.placeholder=n.search,s.setAttribute(`aria-label`,n.search);let c=J(`div`,`guide-controls`),l=J(`table`,`guide-table`),u=J(`caption`,`sr-only`,t().guideTitle),d=J(`thead`),f=J(`tr`);for(let e of[n.symbol,n.spelling,n.example,n.hint]){let t=J(`th`,``,e);t.scope=`col`,f.append(t)}d.append(f);let p=J(`tbody`),m=J(`p`,`muted`,n.empty),h=J(`p`,`muted`,t().guideSeseo),g=()=>{p.replaceChildren();let e=da(s.value);m.hidden=e.length>0;for(let t of e){let e=J(`tr`),r=J(`th`,`sound`,t.symbol===`͡`?`◌͡◌`:t.symbol===`̯`?`◌̯`:t.symbol);r.scope=`row`;let a=J(`td`);i===`ru`&&a.append(J(`strong`,``,t.russian)),a.append(J(`p`,`muted`,t.tip[i])),a.lang=i,a.dataset.label=n.hint;let o=J(`td`,``,t.spelling);o.dataset.label=n.spelling;let s=J(`td`,`guide-example`,t.example),c=t.example.match(/^(.*?)(\[[^\]]+\])$/u);c?.[1]!==void 0&&c[2]!==void 0&&s.replaceChildren(document.createTextNode(c[1]),J(`span`,`guide-transcription`,c[2])),s.dataset.label=n.example,e.append(r,o,s,a),p.append(e)}};c.append(a(n.language,la(Object.entries(le),i,e=>{i=e,g()})),a(n.search,s,`field guide-search`)),s.addEventListener(`input`,g),l.append(u,d,p);let _=J(`div`,`guide-overflow`);_.append(l),r.body.append(c,_,m,h,J(`h3`,``,n.sources));let v=J(`div`,`guide-sources`);for(let[e,t]of[[`International Phonetic Association · interactive sounds`,`https://www.internationalphoneticassociation.org/IPAcharts/IPA_charts_TI/IPA_charts_TI.html`],[`Cambridge Dictionary · English symbols`,`https://dictionary.cambridge.org/help/phonetics.html`],[`FundéuRAE · b, v, w`,`https://www.fundeu.es/recomendacion/bvw-pronunciacion/`],[`JIPA · Russian`,`https://doi.org/10.1017/S0025100300005090`],[`JIPA · Mexico City Spanish`,`https://doi.org/10.1017/S0025100316000232`]]){let n=J(`a`,`guide-source`,e);n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`,v.append(n)}r.body.append(v),g(),r.dialog.showModal()}var no=`espanol-text-ipa:library:v1`,ro=`espanol-text-ipa:reading-position:v1`;function io(e){try{let t=e.getItem(ro);return new URLSearchParams(t&&t.length<=5e3?t:``)}catch{return new URLSearchParams}}function ao(e,t){try{return e.setItem(ro,t.toString()),!0}catch{return!1}}function oo(e,t=[]){try{let n=e.getItem(no);return{library:n?ee(JSON.parse(n)):h(t),error:!1}}catch{return{library:h(t),error:!0}}}function so(e,t){try{return e.setItem(no,JSON.stringify(t)),!0}catch{return!1}}var co=`espanol-text-ipa:preferences:v1`,lo=class{queue=Promise.resolve(!0);local;database;constructor(e,t){this.local=e,this.database=t}async load(e=[]){if(this.database){let t;try{t=await this.database.read()}catch{return{...oo(this.local,e),error:!0,existing:this.hasLegacy()}}if(t!==void 0)try{return{library:ee(t),error:!1,existing:!0}}catch{return{...oo(this.local,e),error:!0,existing:!0}}}let t=oo(this.local,e),n=this.hasLegacy();return!t.error&&n&&this.database&&await this.save(t.library),{...t,existing:n}}save(e){let t=structuredClone(e);return this.queue=this.queue.then(async()=>{if(!this.database)return so(this.local,t);try{await this.database.write(t);try{this.local.removeItem?.(no)}catch{}try{this.local.setItem(co,JSON.stringify({settings:t.settings,activeId:t.activeId}))}catch{}return!0}catch{return!1}}),this.queue}hasLegacy(){try{return this.local.getItem(no)!==null}catch{return!1}}};function uo(e){let t,n=()=>t??=new Promise((n,r)=>{let i=e.open(`text-ipa`,1);i.onupgradeneeded=()=>i.result.createObjectStore(`library`),i.onerror=()=>r(i.error),i.onblocked=()=>r(Error(`STORAGE_BLOCKED`)),i.onsuccess=()=>{let e=i.result;e.onversionchange=()=>{e.close(),t=void 0},n(e)}}).catch(e=>{throw t=void 0,e});return{async read(){let e=await n();return new Promise((t,n)=>{let r=e.transaction(`library`,`readonly`),i=r.objectStore(`library`).get(`current`);r.oncomplete=()=>t(i.result),r.onabort=()=>n(r.error),r.onerror=()=>n(r.error)})},async write(e){let t=await n();await new Promise((n,r)=>{let i=t.transaction(`library`,`readwrite`);i.objectStore(`library`).put(e,`current`),i.oncomplete=()=>n(),i.onabort=()=>r(i.error),i.onerror=()=>r(i.error)})}}}var es=N(JSON.parse(t));function ts(e,t){if(e.id!==t.id||e.language!==t.language)return!1;let n=e.language===`es`&&t.dialect===`es-ES`&&e.dialect===`es-419`;if(e.dialect!==t.dialect&&!n)return!1;let r=!1,i=(e,t)=>{e.text===t.text&&e.ipaStatus!==`reviewed`&&(!e.ipa.trim()&&t.ipa&&(e.ipa=t.ipa,e.ipaStatus=`draft`,r=!0),e.ipa===t.ipa&&!E(e)&&E(t)&&(e.wordIpa=structuredClone(t.wordIpa),r=!0))};for(let r of e.phrases){let a=t.phrases.find(e=>e.id===r.id);if(a){i(r,n?{...a,ipa:a.ipa.replace(/θ/g,`s`),wordIpa:a.wordIpa?.map(e=>({...e,ipa:e.ipa.replace(/θ/g,`s`)}))}:a);for(let n of y(t)){if(n!==e.language&&x(e,n)!==x(t,n))continue;let o=r.translations?.[n];o&&i(o,S(t,a,n))}}}return r}async function ns(e,t,n){let r=T(e),i=[...new Set(r)],a=new Map;for(let e=0;e<i.length;e+=40){let r=i.slice(e,e+40),o=await ii({texts:r,language:t,dialect:n});if(o.some(e=>!e.trim()))throw Error(`ENGINE_FAILED`);r.forEach((e,t)=>a.set(e,o[t]))}return O(r.map(e=>({word:e,ipa:a.get(e)})),e)}var rs=class{deadline=0;pausedRemaining;total=0;running=!1;get paused(){return this.pausedRemaining!==void 0}remaining(e){return this.running?Math.max(0,this.deadline-e):this.pausedRemaining??this.total}start(e,t,n=!1){let r=n&&this.paused?this.pausedRemaining:e;return n&&this.paused||(this.total=e),this.pausedRemaining=void 0,this.deadline=t+r,this.running=!0,r}pause(e){this.running&&=(this.pausedRemaining=this.remaining(e),!1)}reset(){this.deadline=0,this.pausedRemaining=void 0,this.total=0,this.running=!1}};function is(e){if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return null;let t=e.key.toLowerCase();return[`ArrowLeft`,`ArrowUp`,`KeyW`,`KeyA`].includes(e.code)||[`arrowleft`,`arrowup`,`w`,`a`,`ц`,`ф`].includes(t)?`previous`:[`ArrowRight`,`ArrowDown`,`KeyS`,`KeyD`].includes(e.code)||[`arrowright`,`arrowdown`,`s`,`d`,`ы`,`в`].includes(t)?`next`:[`Comma`,`Home`].includes(e.code)||[`<`,`,`,`б`,`home`].includes(t)?`first`:[`Period`,`End`].includes(e.code)||[`>`,`.`,`ю`,`end`].includes(t)?`last`:[`KeyP`,`Space`].includes(e.code)||[`p`,`з`,` `].includes(t)?e.repeat?null:`toggle`:null}function as(e,t,n,r){let s=o(t.columnSettings,t.close),c=J(`form`),l=J(`input`);l.value=e.language,l.maxLength=35,l.required=!0;let u=J(`input`);u.value=y(e).filter(t=>t!==e.language).join(`, `),u.maxLength=300,u.placeholder=`en, ru, fr`;let d=J(`p`,`error`);d.setAttribute(`role`,`alert`),c.append(J(`p`,`muted`,t.columnsHint),a(t.sourceLanguageCode,l),a(t.columnLanguageCodes,u),d);let p=i(t.applyColumns,()=>{});p.type=`submit`,c.append(p),c.addEventListener(`submit`,n=>{n.preventDefault();try{let t=g(l.value.trim()),n=u.value.split(`,`).map(e=>e.trim()).filter(Boolean).map(g);if(n.length>7||new Set([t,...n]).size!==n.length+1)throw Error(`INVALID_FILE`);let i=structuredClone(e);if(i.columnLanguages=[t,...n],t!==e.language){i.language=t,i.dialect=_(t)?f[t][0]:t;for(let[n,r]of i.phrases.entries()){let i=e.phrases[n],a=S(e,i,t);r.translations??={},r.translations[e.language]={text:i.text,ipa:i.ipa,ipaStatus:i.ipaStatus,...i.wordIpa?{wordIpa:i.wordIpa}:{}},delete r.translations[t],r.text=a.text,r.ipa=a.ipa,r.ipaStatus=a.ipaStatus,a.wordIpa?r.wordIpa=a.wordIpa:delete r.wordIpa}}s.dialog.close(),r(i)}catch{d.textContent=t.invalidColumns}}),c.lang=n,s.body.append(c),s.dialog.showModal()}(async function(){let e=document.querySelector(`#app`),t={getItem:e=>window.localStorage.getItem(e),setItem:(e,t)=>window.localStorage.setItem(e,t),removeItem:e=>window.localStorage.removeItem(e)},n=new lo(t,typeof indexedDB>`u`?void 0:uo(indexedDB)),r=await n.load(navigator.languages),s=r.library,c=r.error;if(!r.error){let e=!1,t=new URL(window.location.href).searchParams.get(`project`);(!r.existing||t===es.id)&&s.projects.length<300&&!s.projects.some(e=>e.id===es.id)&&(s.projects.push(structuredClone(es)),s.activeId??=es.id,e=!0);for(let t of s.projects)e=ts(t,es)||e;e&&(c=!await n.save(s))}let l=r.error?ce[s.settings.locale].corrupt:c?ce[s.settings.locale].storageError:``,f=!1,p=0,m=!1,h=!0,v=0,w=0,O=!1,k=null,A=``,j=``,M=!1,N=!1,P,ne,I=new rs,L=0,oe=!1,R=[],ue=new Set,de=new Set,tt=Promise.resolve(),rt=new sa(window),it=null,at=tn({example:es,create:lr,rehearse:()=>{let e=s.projects.find(e=>e.id===es.id);e&&s.activeId!==e.id&&en(e),oi()},skip:()=>{oi(),document.querySelector(`.sidebar button`)?.focus({preventScroll:!0})},speak:(e,t,n)=>si(e,t,n)}),z=()=>ce[s.settings.locale],B=()=>s.projects.find(e=>e.id===s.activeId),V=()=>B()?.phrases.find(e=>e.id===k);function H(){R.push(JSON.stringify(s)),R.length>20&&R.shift()}function U(e,t=`warning`){d(e,t)}function W(){let e=B();e&&(e.updatedAt=new Date().toISOString()),st();let t=document.querySelector(`#undo-button`);t&&(t.disabled=O||!R.length),sn()}function ot(){let e=document.querySelector(`#save-status`);e&&(e.textContent=f?z().saving:c?z().unsaved:z().saved,e.classList.toggle(`failure`,c&&!f))}function st(){let e=++p;f=!0,ot(),n.save(s).then(t=>{e===p&&(f=!1,c=!t,ot(),t||U(z().storageError,`error`))})}function ct(e){let t=e instanceof Error?e.message:``,n=z();return{INVALID_FILE:n.invalid,FILE_TOO_LARGE:n.tooLarge,EMPTY_TEXT:n.emptyText,ENGINE_MISSING:n.engineMissing,ENGINE_BUSY:n.engineBusy,ENGINE_TIMEOUT:n.engineError,ENGINE_FAILED:n.engineError,STALE:n.stale}[t]??n.error}function G(e=!0){clearTimeout(P),clearInterval(ne),e?I.reset():I.pause(performance.now()),N=!1,`speechSynthesis`in window&&speechSynthesis.cancel(),oe=!1}function lt(){return{projectId:s.activeId,block:A,phraseId:k,query:j,focus:M,ipaDisplay:s.settings.ipaDisplay}}function K(e=`replace`){if(!j&&A&&V()&&V().block!==A){A=V().block;let e=document.querySelector(`.block-select .custom-select`);e&&(e.value=A)}if(rt.write(oa(new URL(window.location.href),lt()),e),!r.error){let e=new URL(oa(new URL(window.location.origin),lt()),window.location.origin).searchParams;ao(t,e)||(c=!0,U(z().storageError,`error`)),st()}dt()}function ut(e=!1){G();let n=new URL(window.location.href).searchParams,r=aa(e?ra(n,io(t)):n,s);s.activeId=r.state.projectId,A=r.state.block,k=r.state.phraseId,j=r.state.query,M=r.state.focus,r.state.ipaDisplay!==s.settings.ipaDisplay&&(s.settings.ipaDisplay=r.state.ipaDisplay,st()),r.corrected&&(l=z().linkAdjusted),K()}function dt(){let e=document.querySelector(`#navigation-back`),t=document.querySelector(`#navigation-forward`);e&&(e.disabled=!rt.canBack),t&&(t.disabled=!rt.canForward);let n=document.querySelector(`.navigation-trail`),r=B(),i=V();n&&r&&(n.textContent=[r.title,A||z().allBlocks,i?z().selected+` `+(r.phrases.indexOf(i)+1):``].filter(Boolean).join(` / `),n.title=n.textContent)}function en(e){G(),s.activeId=e.id,k=e.phrases[0]?.id??null,A=``,j=``,K(`push`),Q()}function rn(){return ia(B()?.phrases??[],``,j)}function an(){A&&!B()?.phrases.some(e=>e.block===A)&&(A=``);let e=rn();e.some(e=>e.id===k)||(k=e[0]?.id??null),k||(M=!1)}function sn(){let e=B();if(!e)return;let t=e.phrases.filter(e=>e.done).length,n=e.phrases.reduce((e,t)=>e+t.text.trim().split(/\s+/).filter(Boolean).length,0),r=document.querySelector(`#stats`);r&&(r.textContent=n+` `+z().words+` · `+e.phrases.length+` `+z().phrases+` · `+t+`/`+e.phrases.length+` `+z().practiced);let i=document.querySelector(`#practice-progress`);i&&(i.max=e.phrases.length,i.value=t)}function un(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=J(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function dn(){let e=R.pop();e&&(G(),s=JSON.parse(e),k=B()?.phrases[0]?.id??null,A=``,j=``,W(),Q())}function tr(e,t,n){let r=ie(s.projects,e);if(!r.added&&!t){let t=s.projects.find(t=>e.some(e=>re(e)===re(t)));t&&en(t),U(z().duplicate);return}H(),s.projects=r.projects,t&&(s.settings=t);let i=r.projects.find(e=>e.id===n)??r.projects[r.projects.length-1];i?(en(i),W()):(G(),s.activeId=null,W(),Q()),U(z().imported+`: `+r.added,`success`)}async function nr(e,t){try{let n=[],r,i;for(let a of e){if(a.size>26214400)throw Error(`FILE_TOO_LARGE`);let e=await a.text();if(n.push(...F(e,a.name,t)),a.name.toLowerCase().endsWith(`.json`)){let t=JSON.parse(e);if(t.schemaVersion===1){let e=ee(t);r=e.settings,i=e.activeId}}}tr(n,r,i)}catch(e){U(ct(e),`error`)}}function ir(e){if(!e.length)return;if(e.every(e=>e.name.toLowerCase().endsWith(`.json`))){nr(e,`es`);return}let t=ar(z().import),n=la(Object.entries(le),B()?.language??`es`,()=>{});t.body.append(J(`p`,`muted`,e.map(e=>e.name).join(`, `)),a(z().textLanguage,n)),t.body.append(i(z().import,()=>{let r=n.value;t.dialog.close(),nr(e,r)},`button primary`)),t.dialog.showModal()}function ar(e){return o(e,z().close)}function lr(){let e=ar(z().new),t=J(`form`);t.append(J(`p`,`muted`,z().newHint));let n=J(`input`);n.required=!0,n.maxLength=200,n.placeholder=z().titlePlaceholder;let r=J(`input`);r.value=`es`,r.maxLength=35,r.required=!0;let o=J(`input`);o.placeholder=`en, ru`,o.maxLength=300;let c=J(`textarea`,`import-text`);c.required=!0,c.maxLength=5e5,c.placeholder=z().textPlaceholder.replace(/\n/g,`
`),t.append(a(z().project,n),a(z().sourceLanguageCode,r),a(z().columnLanguageCodes,o),a(z().paste,c));let l=J(`p`,`error`);l.setAttribute(`role`,`alert`),t.append(l);let u=J(`div`,`actions`),d=J(`button`,`button primary`,z().create);d.type=`submit`,u.append(i(z().cancel,()=>e.dialog.close()),d),t.append(u),t.addEventListener(`submit`,t=>{t.preventDefault();try{let t=g(r.value.trim()),i=o.value.split(`,`).map(e=>e.trim()).filter(Boolean).map(g);if(i.length>7||new Set([t,...i]).size!==i.length+1)throw Error(`INVALID_FILE`);let a=te(n.value,c.value,t);a.columnLanguages=[t,...i],s.settings.showTranslation=i.length>0,tr([a]),e.dialog.close()}catch(e){l.textContent=ct(e)}}),e.body.append(t),e.dialog.showModal(),n.focus()}function ur(){to(s.settings.locale)}function dr(e,t,n,r,i){let o=J(`input`);o.type=`range`,o.dataset.readingSetting=t,o.min=String(n),o.max=String(r),o.step=String(i),o.value=String(s.settings[t]);let c=J(`output`,``,o.value),l=J(`div`,`range-control`);return l.append(o,c),o.addEventListener(`input`,()=>{s.settings[t]=Number(o.value),c.value=o.value;for(let e of document.querySelectorAll(`input[data-reading-setting="`+t+`"]`)){e.value=o.value;let t=e.parentElement?.querySelector(`output`);t&&(t.value=o.value)}document.documentElement.style.setProperty(`--reading-size`,s.settings.fontSize+`px`),document.documentElement.style.setProperty(`--ipa-size`,s.settings.ipaFontSize+`px`),q(),W(),N?ei():I.reset()}),o.addEventListener(`change`,()=>Z()),a(e,l)}function Y(e){let t=rn(),n=t[t.findIndex(e=>e.id===k)+e];n?(I.reset(),k=n.id,K(N?`replace`:`push`),N&&ei(),Z(),X(!N&&s.settings.scrollToPhrase),N&&document.querySelector(`#reader`)?.scrollIntoView({behavior:`instant`,block:`nearest`})):N&&(G(),Z())}function X(e=!0){for(let e of document.querySelectorAll(`.phrase-row`))e.classList.toggle(`selected`,e.dataset.id===k);e&&document.querySelector(`.phrase-row.selected`)?.scrollIntoView({behavior:`instant`,block:`nearest`})}function ei(e=!1){clearTimeout(P),clearInterval(ne);let t=V();if(!t||!N)return;L=ae(S(B(),t,b(B())).text,s.settings.wpm,t.pauseMs,s.settings.pauseMultiplier);let n=I.start(L,performance.now(),e);L=I.total,P=setTimeout(()=>Y(1),n),ne=setInterval(ti,100),ti()}function ti(){let e=I.remaining(performance.now()),t=document.querySelector(`#timer-countdown`),n=document.querySelector(`#timer-progress`);t&&N&&(t.textContent=(e/1e3).toFixed(1)+` `+z().seconds),n&&N&&(n.max=L,n.value=e)}function ri(e,t=!1){if(j||t){I.reset();let t=B()?.phrases??[];k=(e===`first`?t[0]:t.at(-1))?.id??null,j=``,A=``,K(`push`),N&&ei(),Q(),X(s.settings.scrollToPhrase);return}let n=rn(),r=n.findIndex(e=>e.id===k);Y((e===`first`?0:n.length-1)-r)}function ai(){N?G(!1):(`speechSynthesis`in window&&speechSynthesis.cancel(),oe=!1,N=!0,ei(!0)),Z(),document.querySelector(`#reader`)?.scrollIntoView({behavior:`instant`,block:`nearest`})}function oi(){let e=matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.querySelector(`.layout`)?.scrollIntoView({behavior:e?`instant`:`smooth`,block:`start`})}function si(e,t,n){G();let r=`speechSynthesis`in window?na(speechSynthesis.getVoices(),t,n):void 0;if(!r){U(z().noVoice);return}let i=new SpeechSynthesisUtterance(e);i.voice=r,i.lang=r.lang,i.rate=s.settings.rate,speechSynthesis.speak(i)}function ci(){let e=V(),t=B();if(!e||!t)return;if(G(),!(`speechSynthesis`in window)){U(z().noVoice),Z();return}let n=b(t);if(!S(t,e,n).text.trim()){U(z().noTranslation),Z();return}let r=na(speechSynthesis.getVoices(),n,x(t,n));if(!r){U(z().noVoice),Z();return}let i=new SpeechSynthesisUtterance(S(t,e,n).text);i.voice=r,i.lang=r.lang,i.rate=s.settings.rate,oe=!0,i.onend=()=>{oe=!1,Z()},i.onerror=()=>{oe=!1,U(z().noVoice),Z()},speechSynthesis.speak(i),Z()}function Z(){let e=document.querySelector(`#reader`);if(!e)return;let t=document.activeElement,n=t instanceof HTMLInputElement&&t.closest(`.reader-pace`)!==null,r=t instanceof HTMLButtonElement&&e.contains(t)?t.getAttribute(`aria-label`):null;e.replaceChildren();let i=V(),a=B();i&&a&&(er(e,{project:a,phrase:i,copy:z(),playing:N,timerPaused:I.paused,paceControl:dr(z().pace+` · `+z().wpm,`wpm`,60,240,5),timerTotal:N||I.paused?L:ae(S(B(),i,b(B())).text,s.settings.wpm,i.pauseMs,s.settings.pauseMultiplier),timerRemaining:N||I.paused?I.remaining(performance.now()):void 0,voiceSpeaking:oe,focusMode:M,showTranslation:s.settings.showTranslation,locale:s.settings.locale,ipaDisplay:s.settings.ipaDisplay,move:Y,jump:ri,timer:ai,listen:()=>{oe?(G(),Z()):ci()},focus:()=>{M=!M,K(`push`),Q()}}),r&&Array.from(e.querySelectorAll(`button`)).find(e=>e.getAttribute(`aria-label`)===r)?.focus({preventScroll:!0}),n&&e.querySelector(`.reader-pace input`)?.focus({preventScroll:!0}),li(a,i))}function li(e,t){if(s.settings.ipaDisplay!==`above`||!m||O)return;let n=s.settings.showTranslation?y(e):[b(e)];for(let r of n){if(!_(r))continue;let n=S(e,t,r);if(!n.ipa.trim()||D(n))continue;let i=x(e,r),a={text:n.text,ipa:n.ipa,ipaStatus:n.ipaStatus},o=JSON.stringify([e.id,t.id,r,i,a]);ue.has(o)||de.has(o)||(ue.add(o),tt=tt.then(async()=>{try{if(O||B()!==e||V()!==t||s.settings.ipaDisplay!==`above`)return;let n=await ns(a.text,r,i),o=S(e,t,r);if(O||B()!==e||V()!==t||x(e,r)!==i||o.text!==a.text||o.ipa!==a.ipa||o.ipaStatus!==a.ipaStatus)return;C(e,t,r).wordIpa=n,W(),Z()}catch{de.add(o)}finally{ue.delete(o)}}))}}async function ui(){let e=B();if(!e||O)return;let t=y(e).filter(_).map(t=>{let n=e.phrases.filter(n=>{let r=S(e,n,t);return r.text.trim()&&(r.ipaStatus!==`reviewed`||!E(r))}).map(n=>({id:n.id,version:S(e,n,t)}));return{code:t,dialect:x(e,t),rows:n,words:[...new Set(n.flatMap(e=>T(e.version.text)))]}});if(!t.some(e=>e.rows.length))return;G();let n=structuredClone(e);O=!0,v=0,w=t.reduce((e,t)=>e+t.rows.filter(e=>e.version.ipaStatus!==`reviewed`).length+t.words.length,0),Q();try{let e=async(e,t,n)=>{let r=[];for(let i=0;i<e.length;i+=40){let a=e.slice(i,i+40);r.push(...await ii({texts:a,language:t,dialect:n})),v+=a.length;let o=document.querySelector(`#generation-progress`);o&&(o.value=v);let s=document.querySelector(`#generation-label`);s&&(s.textContent=z().generating+` `+v+`/`+w)}return r},r=[];for(let n of t){let t=n.rows.filter(e=>e.version.ipaStatus!==`reviewed`),i=await e(t.map(e=>e.version.text),n.code,n.dialect),a=new Map(t.map((e,t)=>[e.id,i[t]])),o=await e(n.words,n.code,n.dialect),s=new Map(n.words.map((e,t)=>[e,o[t]]));for(let e of n.rows)r.push({id:e.id,code:n.code,ipa:a.get(e.id)??e.version.ipa,reviewed:e.version.ipaStatus===`reviewed`,wordIpa:T(e.version.text).map(e=>({word:e,ipa:s.get(e)}))})}let i=s.projects.find(e=>e.id===n.id);if(!i||JSON.stringify(i)!==JSON.stringify(n))throw Error(`STALE`);H();for(let e of r){let t=C(i,i.phrases.find(t=>t.id===e.id),e.code);t.ipa=e.ipa,t.ipaStatus=e.reviewed?`reviewed`:`draft`,t.wordIpa=e.wordIpa}W(),U(z().ready,`success`)}catch(e){U(ct(e),`error`)}finally{O=!1,Q()}}function ea(){if(!it)return;it.replaceChildren(),an(),K();let e=B();if(!e)return;let t=document.querySelector(`.column-headings`);t&&(t.hidden=!!(e.columnLanguages&&s.settings.showTranslation));let n=rn();n.length?rr(it,{project:e,rows:n,focusedId:k,focused:()=>k,showTranslation:s.settings.showTranslation,locale:s.settings.locale,ipaDisplay:s.settings.ipaDisplay,focusMode:M,busy:O,copy:z(),checkpoint:H,changed:W,reader:Z,select:e=>{G(),k=e.id,K(`push`),Z(),X()},remove:t=>{e.phrases.length!==1&&(H(),e.phrases=e.phrases.filter(e=>e.id!==t.id),an(),W(),ea(),Z())}}):it.append(J(`p`,`empty-search`,z().emptySearch)),Z()}function Q(){an();let t=document.activeElement?.closest(`.custom-select`),n=t?[...document.querySelectorAll(`.custom-select`)].indexOf(t):-1,i=document.querySelector(`details.settings`)?.open??!1,a=z();document.documentElement.lang=s.settings.locale,document.title=`Text IPA · `+a.guide;let o=document.querySelector(`meta[name="description"]`);o&&(o.content=a.tagline+` `+a.about),document.documentElement.dataset.theme=s.settings.theme,document.documentElement.style.setProperty(`--reading-size`,s.settings.fontSize+`px`),document.documentElement.style.setProperty(`--ipa-size`,s.settings.ipaFontSize+`px`),document.body.classList.toggle(`focus-mode`,M),e.setAttribute(`aria-busy`,String(O)),e.replaceChildren();let d=et({settings:s.settings,copy:a,locale:e=>{G(),s.settings.locale=e,l=``,W(),Q()},theme:e=>{s.settings.theme=e,W(),Q()},preference:(e,t)=>{s.settings[e]=t,W(),sr(s.settings,z()),e===`showTranslation`&&ea()},display:e=>{de.clear(),s.settings.ipaDisplay=e,W(),K(`push`),ea()},directionColor:e=>{s.settings.stageDirectionColor=e,W(),sr(s.settings,z())},guide:ur});at.update(s.settings.locale,s.settings.theme),e.append(d,at.element),u(a.close),l&&=(U(l,r.error||c?`error`:`warning`),``);let f=J(`div`,`layout`),p=nt({library:s,copy:a,busy:O,engine:h?a.loading:m?a.localEngine:a.noEngine,toggle:()=>{s.settings.sidebarCollapsed=!s.settings.sidebarCollapsed,W(),sr(s.settings,z())},create:lr,import:ir,activate:en,examples:()=>di(a,ir,e=>U(ct(e),`error`)),export:()=>{let e=B();e&&un(e.title+`.json`,JSON.stringify(e,null,2)+`
`,`application/json`)}}),g=B(),_=se({project:g,library:s,copy:a,block:A,query:j,busy:O,engineAvailable:m,canUndo:R.length>0,generatedCount:v,generationTotal:w,create:lr,guide:ur,columns:()=>{g&&as(g,a,s.settings.locale,e=>{G(),H(),s.projects=s.projects.map(t=>t.id===e.id?e:t),s.settings.showTranslation=!0,W(),Q()})},checkpoint:H,changed:W,generate:ui,undo:dn,range:dr,dialectLabel:ca,download:un,remove:()=>{g&&(G(),H(),s.projects=s.projects.filter(e=>e.id!==g.id),s.activeId=s.projects[0]?.id??null,A=``,k=null,j=``,W(),Q())},readingLanguage:e=>{g&&y(g).includes(e)&&(G(),g.readingLanguage=e,W(),Q())},dialect:e=>{if(!g)return;G(),H();let t=b(g);t===g.language?g.dialect=e:(g.pronunciations??={},g.pronunciations[t]=e),g.phrases.forEach(e=>{let n=C(g,e,t);n.ipa=``,n.ipaStatus=`empty`,delete n.wordIpa}),t===g.language&&ts(g,es),W(),Q()},jumpBlock:e=>{if(!g)return;G(),A=e,j=``;let t=document.querySelector(`#search`);t&&(t.value=``),k=g.phrases.find(t=>!e||t.block===e)?.id??null,K(`push`),ea(),X()},search:(e,t)=>{G(),j=e,an(),K(t),ea()},add:()=>{if(!g)return;H();let e={id:crypto.randomUUID(),block:A,text:a.addText,ipa:``,ipaStatus:`empty`,pauseMs:1e3,done:!1,note:``};g.phrases.push(e),k=e.id,j=``,W(),Q(),X();let t=document.querySelector(`.phrase-row.selected`);t?.classList.add(`just-added`),t?.querySelector(`.phrase-text`)?.focus({preventScroll:!0})}});it=_.rows;let x=_.main;f.append(p,x),e.append(f);let S=on(a,c,ur,()=>{nn().then(e=>U(e?z().designCopied:z().designCopyFailed,e?`success`:`error`))});e.append(S),or(S);let T=cn(a);e.append(T),ln(T),ot();let E=document.querySelector(`details.settings`);E&&(E.open=i),sr(s.settings,a),cr(d),g||K(),dt(),g&&(ea(),sn()),n>=0&&document.querySelectorAll(`.custom-select`)[n]?.querySelector(`.select-trigger`)?.focus({preventScroll:!0})}function ca(e){return{"es-ES":z().esSpain,"es-419":z().esSeseo,"en-GB":z().enGb,"en-US":z().enUs,"ru-RU":z().ruRu}[e]??e}document.addEventListener(`keydown`,e=>{if(document.querySelector(`dialog[open]`)||e.target instanceof HTMLElement&&(e.target.matches(`input,textarea,select,button,summary,a`)||e.target.isContentEditable))return;let t=is(e);t&&B()?(e.preventDefault(),t===`toggle`?ai():t===`previous`?Y(-1):t===`next`?Y(1):ri(t,!0)):e.key===`Escape`&&M&&(M=!1,K(`push`),Q())}),window.addEventListener(`beforeunload`,e=>{(c||f)&&s.projects.length&&(e.preventDefault(),e.returnValue=``)}),window.addEventListener(`popstate`,e=>{rt.restore(e.state),ut(),Q()}),ut(!0),Q(),ta(()=>s.settings.locale,e=>U(e,`warning`)),ni().then(e=>{m=e,h=!1,Q()}),`speechSynthesis`in window&&speechSynthesis.getVoices(),document.fonts.ready.then(()=>q()),document.fonts.addEventListener(`loadingdone`,()=>q()),window.addEventListener(`resize`,()=>q())})()})();