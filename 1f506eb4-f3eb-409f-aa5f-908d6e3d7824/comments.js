/* Comments: triple-click any word to add a comment, style the word, and see
   every comment and highlight in a minimizable panel on the right. */
(()=>{
if(window.__gsCm)return;window.__gsCm=1;
const K='gs-cm',KP='gs-cmpanel';
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C=J(K,{});if(typeof C!=='object'||Array.isArray(C))C={};let cdb=null;
const save=()=>S(K,C);
const NAME={};document.querySelectorAll('#mdrop [data-p]:not(.sub)').forEach(b=>{NAME[b.dataset.p]=((b.firstChild&&b.firstChild.textContent)||'').trim()});NAME.tech='Tech';
const clean=el=>{if(!el)return'';const c=el.cloneNode(true);c.querySelectorAll('.rdbox,.enh,.ewhi,.cz,.en,input').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()};
const box=n=>n&&(n.nodeType===1?n:n.parentElement).closest('.pane article[id], .pane .aai, .pane');
const boxId=b=>b.id||(b.closest('.pane').id+'-aai');

/* ---------- looks ---------- */
const HLC={y:'#fff176',g:'#a5f0bf',b:'#b3d4ff',p:'#ffc1dc',o:'#ffd29e',r:'#ffadad'};
const HLN={y:'Yellow',g:'Green',b:'Blue',p:'Pink',o:'Orange',r:'Red'};
const FC={k:'#1f2033',r:'#c62828',b:'#1e5bd6',g:'#1a7f45',p:'#8e24aa',o:'#d35400'};
const FCN={k:'Black',r:'Red',b:'Blue',g:'Green',p:'Purple',o:'Orange'};
const FF={serif:'Georgia,"Times New Roman",serif',sans:'"Segoe UI",system-ui,sans-serif',mono:'Consolas,ui-monospace,Menlo,monospace',hand:'"Segoe Print","Comic Sans MS","Bradley Hand",cursive',hi:'"Noto Sans Devanagari","Nirmala UI",sans-serif'};
const FFN={'':'Default font',serif:'Serif',sans:'Sans',mono:'Monospace',hand:'Handwriting',hi:'Hindi (Devanagari)'};
const FS={'':'Default size','.85em':'Small','1.15em':'Large','1.35em':'Larger','1.6em':'Huge'};
const styleOf=st=>{st=st||{};let s='';if(HLC[st.bg])s+='background:'+HLC[st.bg]+';';if(FC[st.fc])s+='color:'+FC[st.fc]+';';if(FF[st.ff])s+='font-family:'+FF[st.ff]+';';
 if(st.fs&&FS[st.fs]&&st.fs)s+='font-size:'+st.fs+';';if(st.b)s+='font-weight:700;';if(st.i)s+='font-style:italic;';if(st.u)s+='text-decoration:underline;';return s};
const styled=st=>!!(st&&(st.bg||st.fc||st.ff||st.fs||st.b||st.i||st.u));

document.head.insertAdjacentHTML('beforeend',`<style id="cmcss">
:root{--cpw:min(360px,92vw)}
.pane{touch-action:manipulation}
.ucm{border-radius:3px;box-shadow:inset 0 -2px 0 #7b7bea;cursor:pointer;transition:outline .2s}
.ucm.nonote{box-shadow:none}
.ucm.last.note::after{content:"💬";font-size:.62em;vertical-align:super;margin-left:1px;font-style:normal;font-weight:400}
.ucm.flash{outline:3px solid #ffb300;outline-offset:2px}
#cmbox{position:fixed;z-index:95;width:min(380px,calc(100vw - 16px));max-height:calc(100vh - 20px);overflow:auto;background:#fff;color:#1f2033;border:1px solid #dcdcea;border-radius:14px;box-shadow:0 14px 40px rgba(20,22,40,.28);font:14px/1.45 "Segoe UI",system-ui,sans-serif}
#cmbox[hidden],#cmchip[hidden],#cmpanel[hidden],#cptab[hidden]{display:none!important}
#cmbox.sheet{left:0!important;right:0;bottom:0;top:auto!important;width:auto;max-height:78vh;border-radius:16px 16px 0 0}
#cmbox .cmh{display:flex;align-items:center;gap:6px;padding:10px 10px 10px 14px;border-bottom:1px solid #eee;cursor:move;user-select:none;position:sticky;top:0;background:#fff;z-index:1;border-radius:14px 14px 0 0}
#cmbox .cmt{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#cmbox .cmt q{font-weight:600;color:#5b5bd6}
#cmbox .ib{width:30px;height:30px;border:0;border-radius:8px;background:#f1f1f7;color:#333;font:700 15px/1 system-ui;cursor:pointer;flex:none}
#cmbox .ib:hover{background:#e3e3f0}
#cmbox .cmsec{padding:10px 14px;border-bottom:1px solid #f0f0f5}
#cmbox .cml{font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6b6f86;margin-bottom:6px}
#cmbox .cmrow{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:5px 0}
#cmbox .lab{width:64px;font-size:12.5px;color:#555}
#cmbox .sw{width:24px;height:24px;border-radius:50%;border:2px solid #fff;outline:1px solid #ccd;padding:0;cursor:pointer;font:700 12px/1 system-ui;color:#999;background:#fff}
#cmbox .sw.on{outline:2px solid #1f2033}
#cmbox .tb{min-width:30px;height:30px;border:1px solid #dcdcea;border-radius:7px;background:#fff;cursor:pointer;font:14px/1 system-ui;color:#222;padding:0 7px}
#cmbox .tb.on{background:#1f2033;color:#fff;border-color:#1f2033}
#cmbox select{height:30px;border:1px solid #dcdcea;border-radius:7px;background:#fff;font:13px system-ui;padding:0 4px;max-width:140px}
#cmbox .cmed{min-height:90px;max-height:40vh;overflow:auto;border:1px solid #dcdcea;border-radius:10px;padding:9px 11px;margin-top:6px;outline:none;font:15px/1.55 "Segoe UI",system-ui,"Noto Sans Devanagari",sans-serif;background:#fcfcff}
#cmbox .cmed:focus{border-color:#7b7bea;box-shadow:0 0 0 3px rgba(91,91,214,.15)}
#cmbox .cmed:empty::before{content:attr(data-ph);color:#9a9db0}
#cmbox .cmf{display:flex;align-items:center;gap:8px;padding:10px 14px}
#cmbox .cmst{flex:1;font-size:12.5px;color:#1a8f4c}
#cmbox .bt{border:0;border-radius:99px;padding:8px 16px;font:600 13.5px system-ui;cursor:pointer}
#cmbox .pri{background:#5b5bd6;color:#fff}#cmbox .dang{background:#fbe9e9;color:#a33}
#cmchip{position:fixed;z-index:94;right:16px;bottom:calc(84px + env(safe-area-inset-bottom,0px));max-width:min(260px,70vw);border:0;border-radius:99px;background:#5b5bd6;color:#fff;font:600 13.5px/1.2 system-ui;padding:10px 16px;box-shadow:0 6px 18px rgba(40,40,120,.35);cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.cpon #cmchip{right:calc(var(--cpw) + 16px)}
#cptab{position:fixed;z-index:84;right:0;top:50%;transform:translateY(-50%);border:1px solid #dcdcea;border-right:0;border-radius:12px 0 0 12px;background:#fff;color:#1f2033;box-shadow:-3px 3px 12px rgba(20,22,40,.15);padding:10px 7px;font:600 13px/1.5 system-ui;cursor:pointer;text-align:center}
#cptab:hover{background:#f4f4fb}
#cmpanel{position:fixed;z-index:85;top:0;right:0;bottom:0;width:var(--cpw);background:#fff;color:#1f2033;border-left:1px solid #dcdcea;box-shadow:-8px 0 28px rgba(20,22,40,.14);display:flex;flex-direction:column;font:14px/1.45 "Segoe UI",system-ui,"Noto Sans Devanagari",sans-serif}
@media(min-width:1100px){html.cpon body{margin-right:var(--cpw)}}
#cmpanel .cph{display:flex;align-items:center;gap:8px;padding:12px 12px 8px 16px}
#cmpanel .cph b{flex:1;font-size:16px}
#cmpanel .ib{width:32px;height:32px;border:0;border-radius:8px;background:#f1f1f7;font:700 16px/1 system-ui;cursor:pointer;color:#333}
#cmpanel .ib:hover{background:#e3e3f0}
#cmpanel .cptabs{display:flex;gap:6px;padding:0 12px}
#cmpanel .cptabs button{flex:1;border:1px solid #dcdcea;background:#fff;border-radius:99px;padding:7px 8px;font:600 13px system-ui;cursor:pointer;color:#444}
#cmpanel .cptabs button.on{background:#1f2033;color:#fff;border-color:#1f2033}
#cmpanel .cps{margin:10px 12px 6px;padding:8px 12px;border:1px solid #dcdcea;border-radius:10px;font:14px system-ui}
#cmpanel .cpl{flex:1;overflow:auto;padding:4px 12px 12px}
#cmpanel .cpg{font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6b6f86;margin:12px 2px 6px}
#cmpanel .cpi{border:1px solid #e6e6f0;border-radius:12px;padding:9px 11px;margin:0 0 8px;cursor:pointer;background:#fff}
#cmpanel .cpi:hover{border-color:#b9b9e8;background:#fafaff}
#cmpanel .cpw{font-weight:600;margin-bottom:3px;word-break:break-word}
#cmpanel .cpn{font-size:13.5px;color:#333;max-height:7.4em;overflow:hidden;word-break:break-word}
#cmpanel .cpn p,#cmpanel .cpn div{margin:0}
#cmpanel .cpm{font-size:11.5px;color:#7a7d92;margin-top:5px}
#cmpanel .cpb{display:flex;gap:6px;margin-top:6px}
#cmpanel .cpb button{border:1px solid #dcdcea;background:#fff;border-radius:99px;padding:4px 11px;font:600 12px system-ui;cursor:pointer;color:#333}
#cmpanel .cpb button.rm{color:#a33}
#cmpanel .hq{display:block;border-radius:4px;padding:1px 4px;word-break:break-word}
#cmpanel .note{color:#6b6f86;font-size:13.5px;padding:10px 2px}
#cmpanel .cpf{display:flex;align-items:center;gap:6px;padding:9px 12px;border-top:1px solid #eee;font-size:12px;color:#6b6f86}
#cmpanel .cpf small{flex:1}
#cmpanel .cpf button{border:1px solid #dcdcea;background:#fff;border-radius:99px;padding:5px 10px;font:600 12px system-ui;cursor:pointer}
@media print{#cmpanel,#cptab,#cmbox,#cmchip{display:none!important}html.cpon body{margin-right:0}}
</style>`);

/* ---------- placing comments in the text ---------- */
const cont=x=>document.getElementById(x.c)||(()=>{try{return document.querySelector('#'+CSS.escape(String(x.c).replace(/-aai$/,''))+' .aai')}catch(e){return null}})();
function locate(c,x){const txt=c.textContent;if(txt.substr(x.s,x.t.length)===x.t)return x.s;
 if(x.pre){const k=txt.indexOf(x.pre+x.t);if(k>=0)return k+x.pre.length}
 let best=-1,bd=1e15,i=txt.indexOf(x.t);while(i>=0){const d=Math.abs(i-x.s);if(d<bd){bd=d;best=i}i=txt.indexOf(x.t,i+1)}return best}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent.replace(/\s+/g,' ').trim()};
function unwrap(id){document.querySelectorAll('.ucm[data-cm="'+id+'"]').forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m);p.normalize()})}
function wrap(x){if(!x||!x.t)return;const c=cont(x);if(!c)return;unwrap(x.id);const s=locate(c,x);if(s<0)return;const e=s+x.t.length;
 const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let pos=0,n,parts=[];
 while(n=w.nextNode()){const L=n.data.length,a=Math.max(s,pos),b=Math.min(e,pos+L);if(a<b&&n.data.slice(a-pos,b-pos).trim()&&!n.parentElement.closest('svg,button,summary,script,style'))parts.push([n,a-pos,b-pos]);pos+=L;if(pos>=e)break}
 const note=plain(x.html);
 parts.forEach(([n,a,b],k)=>{let t=n;if(a>0)t=t.splitText(a);if(b-a<t.data.length)t.splitText(b-a);const m=document.createElement('span');
  m.className='ucm'+(note?' note':' nonote')+(k===parts.length-1?' last':'');m.dataset.cm=x.id;m.setAttribute('style',styleOf(x.st));if(note)m.title=note.slice(0,160);
  t.parentNode.insertBefore(m,t);m.appendChild(t)})}

/* ---------- comment box ---------- */
const sw=(attr,map,names,none)=>(none?'<button type="button" class="sw" data-'+attr+'="" title="'+none+'" aria-label="'+none+'">⃠</button>':'')+Object.keys(map).map(k=>'<button type="button" class="sw" data-'+attr+'="'+k+'" style="background:'+map[k]+'" title="'+names[k]+'" aria-label="'+names[k]+'"></button>').join('');
const opts=m=>Object.keys(m).map(k=>'<option value="'+esc(k)+'">'+esc(m[k])+'</option>').join('');
const NF={'':'Font',Georgia:'Serif','Segoe UI':'Sans',Consolas:'Monospace','Comic Sans MS':'Handwriting','Noto Sans Devanagari':'Hindi'};
const NS={'':'Size','2':'Small','3':'Normal','5':'Large','6':'Huge'};
const NOTEC={'#1f2033':'Black','#c62828':'Red','#1e5bd6':'Blue','#1a7f45':'Green','#8e24aa':'Purple'};
const NOTEH={'#fff176':'Yellow','#a5f0bf':'Green','#b3d4ff':'Blue','#ffc1dc':'Pink','#ffd29e':'Orange'};
const bx=document.createElement('div');bx.id='cmbox';bx.hidden=true;bx.setAttribute('role','dialog');bx.setAttribute('aria-label','Comment');
bx.innerHTML=`<div class="cmh"><span class="cmt">💬 <q></q></span><button type="button" class="ib" data-a="min" title="Minimize" aria-label="Minimize">–</button><button type="button" class="ib" data-a="close" title="Close (saved automatically)" aria-label="Close">✕</button></div>
<div class="cmsec"><div class="cml">Word on the page</div>
 <div class="cmrow"><span class="lab">Highlight</span>${sw('bg',HLC,HLN,'No highlight')}</div>
 <div class="cmrow"><span class="lab">Text colour</span>${sw('fc',FC,FCN,'Default colour')}</div>
 <div class="cmrow"><span class="lab">Font</span><select data-k="ff" aria-label="Font of the word">${opts(FFN)}</select><select data-k="fs" aria-label="Size of the word">${opts(FS)}</select><button type="button" class="tb" data-t="b" title="Bold"><b>B</b></button><button type="button" class="tb" data-t="i" title="Italic"><i>I</i></button><button type="button" class="tb" data-t="u" title="Underline"><u>U</u></button></div>
</div>
<div class="cmsec"><div class="cml">Your comment</div>
 <div class="cmrow"><select data-x="fontName" aria-label="Font">${opts(NF)}</select><select data-x="fontSize" aria-label="Size">${opts(NS)}</select><button type="button" class="tb" data-x="bold" title="Bold"><b>B</b></button><button type="button" class="tb" data-x="italic" title="Italic"><i>I</i></button><button type="button" class="tb" data-x="underline" title="Underline"><u>U</u></button><button type="button" class="tb" data-x="strikeThrough" title="Strike through"><s>S</s></button><button type="button" class="tb" data-x="insertUnorderedList" title="Bullet list">•</button><button type="button" class="tb" data-x="removeFormat" title="Clear formatting">⌫</button></div>
 <div class="cmrow"><span class="lab">Colour</span>${Object.keys(NOTEC).map(k=>'<button type="button" class="sw" data-xc="'+k+'" style="background:'+k+'" title="'+NOTEC[k]+'"></button>').join('')}</div>
 <div class="cmrow"><span class="lab">Highlight</span><button type="button" class="sw" data-xh="transparent" title="No highlight">⃠</button>${Object.keys(NOTEH).map(k=>'<button type="button" class="sw" data-xh="'+k+'" style="background:'+k+'" title="'+NOTEH[k]+'"></button>').join('')}</div>
 <div class="cmed" contenteditable="true" role="textbox" aria-multiline="true" data-ph="Write your comment… (select text in here to change its font or highlight it)"></div>
</div>
<div class="cmf"><button type="button" class="bt dang" data-a="del">Delete</button><span class="cmst"></span><button type="button" class="bt pri" data-a="done">Done</button></div>`;
document.body.appendChild(bx);
const ed=bx.querySelector('.cmed'),stl=bx.querySelector('.cmst');
const chip=document.createElement('button');chip.type='button';chip.id='cmchip';chip.hidden=true;document.body.appendChild(chip);
let cur=null,savedRange=null,tmr=null;

const ALLOW={B:1,I:1,U:1,S:1,STRIKE:1,STRONG:1,EM:1,SPAN:1,FONT:1,DIV:1,P:1,BR:1,UL:1,OL:1,LI:1,SUB:1,SUP:1,MARK:1,BLOCKQUOTE:1,CODE:1};
function sanitize(h){const root=new DOMParser().parseFromString('<div>'+(h||'')+'</div>','text/html').body.firstChild;if(!root)return'';
 (function walk(n){[...n.childNodes].forEach(ch=>{if(ch.nodeType===3)return;if(ch.nodeType!==1){ch.remove();return}
  if(!ALLOW[ch.tagName]){if(/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|svg|SVG|MATH|TEMPLATE)$/.test(ch.tagName)){ch.remove();return}walk(ch);while(ch.firstChild)n.insertBefore(ch.firstChild,ch);ch.remove();return}
  [...ch.attributes].forEach(a=>{const k=a.name.toLowerCase();if(!['style','color','face','size'].includes(k)||/url\(|expression|javascript:/i.test(a.value))ch.removeAttribute(a.name)});walk(ch)})})(root);
 return root.innerHTML}
const status=t=>{stl.textContent=t};
function paintCtl(){const st=cur.st||{};
 bx.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('on',(st.bg||'')===b.dataset.bg));
 bx.querySelectorAll('[data-fc]').forEach(b=>b.classList.toggle('on',(st.fc||'')===b.dataset.fc));
 bx.querySelector('[data-k="ff"]').value=st.ff||'';bx.querySelector('[data-k="fs"]').value=st.fs||'';
 bx.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',!!st[b.dataset.t]))}
function commit(){if(!cur)return;clearTimeout(tmr);const html=sanitize(ed.innerHTML);const has=!!plain(html);
 if(!has&&!styled(cur.st)){if(C[cur.id]){delete C[cur.id];save();if(cdb)cdb.collection('comments').doc(cur.id).delete().catch(()=>{});render()}wrap(cur);status('');return}
 cur.html=has?html:'';cur.up=Date.now();C[cur.id]=JSON.parse(JSON.stringify(cur));save();if(cdb)cdb.collection('comments').doc(cur.id).set(C[cur.id]).catch(()=>{});
 wrap(cur);render();status('Saved ✓')}
const later=()=>{status('…');clearTimeout(tmr);tmr=setTimeout(commit,500)};
function place(rect){if(innerWidth<600){bx.classList.add('sheet');bx.style.left='';bx.style.top='';return}bx.classList.remove('sheet');
 const W=bx.offsetWidth||380,h=Math.min(bx.offsetHeight||460,innerHeight-20);const pw=document.documentElement.classList.contains('cpon')?Math.min(360,innerWidth*.92):0;
 let top=rect?rect.bottom+10:80;if(top+h>innerHeight-10)top=rect?Math.max(10,rect.top-h-10):10;if(top+h>innerHeight-10)top=Math.max(10,innerHeight-h-10);
 const left=Math.max(8,Math.min(rect?rect.left-20:innerWidth/2-W/2,innerWidth-W-8-pw));bx.style.top=top+'px';bx.style.left=left+'px'}
function open(x,rect){if(cur&&cur.id!==x.id)close();cur=JSON.parse(JSON.stringify(x));cur.st=cur.st||{};
 bx.querySelector('.cmt q').textContent=cur.t;ed.innerHTML=sanitize(cur.html||'');status(C[cur.id]?'':'New comment');paintCtl();chip.hidden=true;bx.hidden=false;wrap(cur);
 place(rect);setTimeout(()=>{ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)},30)}
function close(){if(!cur)return;commit();if(!C[cur.id])unwrap(cur.id);cur=null;bx.hidden=true;chip.hidden=true}
function minimize(){if(!cur)return;commit();bx.hidden=true;chip.textContent='💬 “'+cur.t+'” ▴';chip.title='Open your comment again';chip.hidden=false}
chip.onclick=()=>{if(!cur)return;chip.hidden=true;bx.hidden=false;const m=document.querySelector('.ucm[data-cm="'+cur.id+'"]');place(m?m.getBoundingClientRect():null);ed.focus()};
/* keep the selection inside the editor while using the toolbar */
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.getRangeAt(0).commonAncestorContainer))savedRange=s.getRangeAt(0).cloneRange()});
const restore=()=>{ed.focus();if(savedRange){const s=getSelection();s.removeAllRanges();s.addRange(savedRange)}};
const exec=(cmd,val)=>{restore();try{document.execCommand('styleWithCSS',false,true)}catch(e){}
 if(cmd==='hiliteColor'){if(!document.execCommand('hiliteColor',false,val))document.execCommand('backColor',false,val)}else document.execCommand(cmd,false,val==null?null:val);later()};
bx.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
bx.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();close()}});
ed.addEventListener('input',later);
ed.addEventListener('paste',e=>{const t=e.clipboardData&&e.clipboardData.getData('text/plain');if(t!=null){e.preventDefault();document.execCommand('insertText',false,t)}});
bx.addEventListener('change',e=>{const t=e.target;if(!cur)return;
 if(t.dataset.k){cur.st[t.dataset.k]=t.value;if(!t.value)delete cur.st[t.dataset.k];paintCtl();commit()}
 if(t.dataset.x){if(t.value)exec(t.dataset.x,t.value);t.value=''}});
bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!cur)return;
 if(b.dataset.a==='min')return minimize();if(b.dataset.a==='close'||b.dataset.a==='done')return close();
 if(b.dataset.a==='del'){if(!C[cur.id]&&!plain(ed.innerHTML)&&!styled(cur.st)){unwrap(cur.id);cur=null;bx.hidden=true;return}
  if(confirm('Delete this comment and the word’s styling?'))remove(cur.id);return}
 if('bg' in b.dataset){cur.st.bg=b.dataset.bg;if(!b.dataset.bg)delete cur.st.bg;paintCtl();commit();return}
 if('fc' in b.dataset){cur.st.fc=b.dataset.fc;if(!b.dataset.fc)delete cur.st.fc;paintCtl();commit();return}
 if(b.dataset.t){cur.st[b.dataset.t]=!cur.st[b.dataset.t];if(!cur.st[b.dataset.t])delete cur.st[b.dataset.t];paintCtl();commit();return}
 if(b.dataset.x)return exec(b.dataset.x);if(b.dataset.xc)return exec('foreColor',b.dataset.xc);if(b.dataset.xh)return exec('hiliteColor',b.dataset.xh)});
/* drag the box by its title bar */
(()=>{const h=bx.querySelector('.cmh');let d=null;h.addEventListener('pointerdown',e=>{if(e.target.closest('button')||bx.classList.contains('sheet'))return;d={x:e.clientX-bx.offsetLeft,y:e.clientY-bx.offsetTop};h.setPointerCapture(e.pointerId)});
 h.addEventListener('pointermove',e=>{if(!d)return;bx.style.left=Math.max(0,Math.min(innerWidth-60,e.clientX-d.x))+'px';bx.style.top=Math.max(0,Math.min(innerHeight-40,e.clientY-d.y))+'px'});
 h.addEventListener('pointerup',()=>{d=null})})();
function remove(id){delete C[id];save();unwrap(id);if(cdb)cdb.collection('comments').doc(id).delete().catch(()=>{});if(cur&&cur.id===id){cur=null;bx.hidden=true;chip.hidden=true}render()}

/* ---------- triple-click a word ---------- */
const SKIP='input,textarea,select,button,a,label,summary,svg,#tabs,#mdrop,#cmbox,#cmpanel,#cptab,#cmchip,#hlbtn,#hlpen,#hlrm,[contenteditable],.chnav,.rdend,#prog';
const inContent=t=>t&&t.nodeType===1&&t.closest('.pane')&&!t.closest(SKIP);
const WCH=/[\p{L}\p{M}\p{N}_'’\-]/u;
function wordAt(x,y){let r=null;if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset)}}
 if(!r||!r.startContainer||r.startContainer.nodeType!==3)return null;const n=r.startContainer,t=n.data;let i=r.startOffset,j=i;
 while(i>0&&WCH.test(t[i-1]))i--;while(j<t.length&&WCH.test(t[j]))j++;while(i<j&&/['’\-]/.test(t[i]))i++;while(j>i&&/['’\-]/.test(t[j-1]))j--;if(i===j)return null;
 const w=document.createRange();w.setStart(n,i);w.setEnd(n,j);return w}
function startNew(range){const pe=range.startContainer.parentElement;const ex=pe&&pe.closest('.ucm');if(ex&&C[ex.dataset.cm])return open(C[ex.dataset.cm],ex.getBoundingClientRect());
 const c=box(range.startContainer);if(!c)return;const pre=document.createRange();pre.selectNodeContents(c);pre.setEnd(range.startContainer,range.startOffset);
 const s=pre.toString().length,t=range.toString(),txt=c.textContent,pane=c.closest('.pane')||c,art=document.getElementById(boxId(c));
 const x={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),c:boxId(c),s,t,pre:txt.slice(Math.max(0,s-24),s),html:'',st:{},sec:NAME[pane.id]||'',pane:pane.id,
  title:art&&art.tagName==='ARTICLE'?clean(art.querySelector('h2')):clean(pane.querySelector('.band h2')),at:new Date().toISOString(),up:Date.now()};
 const rect=range.getBoundingClientRect();try{getSelection().removeAllRanges()}catch(e){}open(x,rect)}
let clk={n:0,t:0,x:0,y:0},single=null;
document.addEventListener('mousedown',e=>{if(e.detail>=3&&e.button===0&&inContent(e.target))e.preventDefault()},true);
document.addEventListener('click',e=>{if(e.button!==0)return;const now=Date.now();
 clk.n=(now-clk.t<550&&Math.hypot(e.clientX-clk.x,e.clientY-clk.y)<30)?clk.n+1:1;clk.t=now;clk.x=e.clientX;clk.y=e.clientY;clearTimeout(single);
 if(clk.n===3){clk.n=0;if(!inContent(e.target))return;const r=wordAt(e.clientX,e.clientY);if(!r)return;e.preventDefault();e.stopPropagation();startNew(r);return}
 if(clk.n===1){const u=e.target.closest&&e.target.closest('.ucm');if(u&&C[u.dataset.cm]&&!getSelection().toString())single=setTimeout(()=>{if(clk.n===1)open(C[u.dataset.cm],u.getBoundingClientRect())},420)}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur&&!bx.hidden)close()});

/* ---------- right-hand panel ---------- */
const pn=document.createElement('aside');pn.id='cmpanel';pn.setAttribute('aria-label','Comments and highlights');
pn.innerHTML=`<div class="cph"><b>📝 My notes</b><button type="button" class="ib" data-a="pmin" title="Minimize panel" aria-label="Minimize panel">»</button></div>
<div class="cptabs" role="tablist"><button type="button" data-tab="c" class="on">💬 Comments <span></span></button><button type="button" data-tab="h">🖍 Highlights <span></span></button></div>
<input class="cps" type="search" placeholder="Search your notes…" aria-label="Search comments and highlights">
<div class="cpl"></div>
<div class="cpf"><small>Triple-click any word to comment.</small><button type="button" data-a="exp" title="Download your comments">Export</button><button type="button" data-a="imp" title="Load comments from a file">Import</button><input type="file" accept=".json,application/json" hidden></div>`;
const tab=document.createElement('button');tab.type='button';tab.id='cptab';tab.title='Open comments & highlights';tab.setAttribute('aria-label','Open comments and highlights panel');
document.body.appendChild(pn);document.body.appendChild(tab);
let TAB='c',Q='';const L=pn.querySelector('.cpl'),srch=pn.querySelector('.cps');
const HL=()=>{const h=J('gs-hl',{});return h&&typeof h==='object'?Object.values(h).filter(x=>x&&x.t):[]};
const HLCOL={y:'#ffe95c',g:'#7fe0a0',b:'#8ec2ff',p:'#ff9cc6',o:'#ffb866'};
const when=t=>{try{return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'})}catch(e){return''}};
const meta=x=>esc([x.sec,x.title].filter(Boolean).join(' · '));
const hit=(...a)=>!Q||a.join(' ').toLowerCase().includes(Q);
function setPanel(open){pn.hidden=!open;tab.hidden=open;document.documentElement.classList.toggle('cpon',open);S(KP,open?'open':'min');if(open)render()}
function render(){const cs=Object.values(C).sort((a,b)=>(b.up||0)-(a.up||0)),hs=HL().sort((a,b)=>a.at<b.at?1:-1),sts=cs.filter(x=>styled(x.st)&&HLC[x.st.bg]);
 const nc=cs.filter(x=>plain(x.html)).length,nh=hs.length+sts.length;
 tab.innerHTML='💬 '+nc+'<br>🖍 '+nh;pn.querySelector('[data-tab="c"] span').textContent='('+nc+')';pn.querySelector('[data-tab="h"] span').textContent='('+nh+')';
 pn.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===TAB));if(pn.hidden)return;let out='';
 if(TAB==='c'){const v=cs.filter(x=>hit(x.t,plain(x.html),x.title,x.sec));
  if(!cs.length)out='<p class="note">No comments yet. Triple-click any word in the page to add one.</p>';else if(!v.length)out='<p class="note">Nothing matches your search.</p>';
  v.forEach(x=>{out+='<div class="cpi" data-cid="'+esc(x.id)+'"><div class="cpw">“<span style="'+esc(styleOf(x.st))+'">'+esc(x.t)+'</span>”</div>'+(plain(x.html)?'<div class="cpn">'+sanitize(x.html)+'</div>':'<div class="cpn"><em style="color:#999">Styled word, no comment text</em></div>')+
   '<div class="cpm">'+meta(x)+' · '+esc(when(x.up))+'</div><div class="cpb"><button type="button" data-go>Go to</button><button type="button" data-ed>Edit</button><button type="button" class="rm" data-rm>Delete</button></div></div>'})}
 else{const v=hs.filter(x=>hit(x.t,x.title,x.sec)),w=sts.filter(x=>hit(x.t,plain(x.html),x.title,x.sec));
  if(!hs.length&&!sts.length)out='<p class="note">No highlights yet. Select any line and tap a colour, or triple-click a word and pick a highlight.</p>';else if(!v.length&&!w.length)out='<p class="note">Nothing matches your search.</p>';
  if(v.length){out+='<div class="cpg">Highlighted text</div>';v.forEach(x=>{out+='<div class="cpi" data-hid="'+esc(x.id)+'"><span class="hq" style="background:'+(HLCOL[x.col]||HLCOL.y)+'">'+esc(x.t)+'</span><div class="cpm">'+meta(x)+(x.at?' · '+esc(when(x.at)):'')+'</div><div class="cpb"><button type="button" data-go>Go to</button><button type="button" class="rm" data-rm>Remove</button></div></div>'})}
  if(w.length){out+='<div class="cpg">Words highlighted in comments</div>';w.forEach(x=>{out+='<div class="cpi" data-cid="'+esc(x.id)+'"><span class="hq" style="'+esc(styleOf(x.st))+'">'+esc(x.t)+'</span>'+(plain(x.html)?'<div class="cpn">'+esc(plain(x.html).slice(0,140))+'</div>':'')+'<div class="cpm">'+meta(x)+'</div><div class="cpb"><button type="button" data-go>Go to</button><button type="button" data-ed>Edit</button></div></div>'})}}
 L.innerHTML=out}
function goTo(x,cb){const art=document.getElementById(x.c);if(window.gsGo){if(art&&art.tagName==='ARTICLE'){const p=art.closest('.pane'),i=(p._arts||[]).indexOf(art);window.gsGo(p.id,i<0?undefined:i)}else if(x.pane)window.gsGo(x.pane)}
 if(innerWidth<700)setPanel(false);
 setTimeout(()=>{const m=document.querySelector('.ucm[data-cm="'+x.id+'"]');if(!m)return;m.scrollIntoView({block:'center',behavior:'smooth'});document.querySelectorAll('.ucm[data-cm="'+x.id+'"]').forEach(e=>{e.classList.add('flash');setTimeout(()=>e.classList.remove('flash'),1600)});if(cb)setTimeout(()=>cb(m),450)},180)}
pn.addEventListener('click',e=>{const b=e.target.closest('button');
 if(b&&b.dataset.a==='pmin')return setPanel(false);
 if(b&&b.dataset.tab){TAB=b.dataset.tab;return render()}
 if(b&&b.dataset.a==='exp'){const u=URL.createObjectURL(new Blob([JSON.stringify({v:1,at:new Date().toISOString(),comments:C},null,1)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='comments-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return}
 if(b&&b.dataset.a==='imp')return pn.querySelector('input[type=file]').click();
 const it=e.target.closest('.cpi');if(!it)return;
 if(it.dataset.cid){const x=C[it.dataset.cid];if(!x)return;if(b&&'rm' in b.dataset){if(confirm('Delete this comment?'))remove(x.id);return}
  if(b&&'ed' in b.dataset)return goTo(x,m=>open(x,m.getBoundingClientRect()));return goTo(x)}
 if(it.dataset.hid){const id=it.dataset.hid;if(b&&'rm' in b.dataset){const r=document.querySelector('#hllist [data-rm="'+CSS.escape(id)+'"]');if(r)r.click();setTimeout(render,60);return}
  const h=document.querySelector('#hllist .hli[data-id="'+CSS.escape(id)+'"]');if(h){if(innerWidth<700)setPanel(false);h.click()}}});
pn.querySelector('input[type=file]').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const o=JSON.parse(t);const m=o&&o.comments;if(!m||typeof m!=='object')throw 0;let n=0;
  Object.values(m).forEach(x=>{if(!x||!x.id||!x.t)return;if(!C[x.id]||(x.up||0)>(C[x.id].up||0)){x.html=sanitize(x.html);C[x.id]=x;n++;wrap(x);if(cdb)cdb.collection('comments').doc(x.id).set(x).catch(()=>{})}});save();render();alert(n+' comment(s) loaded.')})
 .catch(()=>alert('That file is not a comments backup from this page.'));e.target.value=''};
srch.addEventListener('input',()=>{Q=srch.value.trim().toLowerCase();render()});
pn.addEventListener('keydown',e=>e.stopPropagation());
tab.onclick=()=>setPanel(true);
/* refresh when the page's own highlights change */
let lastH=localStorage.getItem('gs-hl');setInterval(()=>{const s=localStorage.getItem('gs-hl');if(s!==lastH){lastH=s;render()}},1200);

/* ---------- start ---------- */
Object.values(C).forEach(wrap);setPanel(J(KP,'min')==='open');render();
/* sync with the same online store the highlights use, when it is switched on */
if(window.claude&&window.claude.use){window.claude.use('db').then(d=>{if(!d)return;cdb=d;
 d.collection('comments').onSnapshot(s=>{if(s.metadata&&s.metadata.fromCache&&!s.docs.length)return;const m={};s.docs.forEach(x=>{const v=x.data();if(v&&v.t)m[x.id]=v});
  Object.keys(C).forEach(k=>{const l=C[k],r=m[k];if(!r){if(!(window.gsSync&&gsSync.dead('comments',k))){d.collection('comments').doc(k).set(l).catch(()=>{});m[k]=l}}
   else if((l.up||0)>(r.up||0)){d.collection('comments').doc(k).set(l).catch(()=>{});m[k]=l}});
  const old=C;Object.keys(old).forEach(k=>{if(!m[k])unwrap(k)});C=m;save();
  Object.values(C).forEach(x=>{if(!old[x.id]||JSON.stringify(old[x.id])!==JSON.stringify(x))wrap(x)});render()},()=>{})}).catch(()=>{})}
})();
