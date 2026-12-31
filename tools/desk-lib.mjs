// Vygenerované z rovnakého kódu ako appka (build). Nemeniť ručne.
export function makeDesk(){
let DKTEAM=null;
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();

const MONTH_KEYS=['januar','februar','marec','april','maj','jun','jul','august','september','oktober','november','december'];

function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}

function monthIdx(w){let i=MONTH_KEYS.indexOf(w);if(i>=0)return i;
 if(w.length>=3){const p=MONTH_KEYS.map((k,ix)=>k.startsWith(w)?ix:-1).filter(x=>x>=0);if(p.length===1)return p[0]}
 if(w.length>=4){let best=-1,bd=9;MONTH_KEYS.forEach((k,ix)=>{const d=lev(w,k);if(d<=1&&d<bd){bd=d;best=ix}});return best}
 return -1}

function parseMonthTitle(title){const t=fold(title).replace(/[^a-z0-9]+/g,' ').trim();
 if(/(^| )(old|vzor|dispo\w*|kalk\w*|harok\d*|kopia)( |$)/.test(t))return null;
 let m=t.match(/(?:^| )([a-z]{3,10}) ?(20\d\d)(?= |$)/),w,y;
 if(m){w=m[1];y=+m[2]}else{m=t.match(/(?:^| )(20\d\d) ?([a-z]{3,10})(?= |$)/);if(!m)return null;w=m[2];y=+m[1]}
 const mi=monthIdx(w);if(mi<0)return null;return{key:y+'-'+String(mi+1).padStart(2,'0'),m:mi,y}}

const dkClean=s=>String(s||'').replace(/\u00a0/g,' ').replace(/\b(mgr|ing|rndr|phd|bc|doc|prof|mudr|judr)\b\.?/gi,' ').replace(/,+/g,' ').replace(/\s+/g,' ').trim();
const dkTok=s=>fold(dkClean(s)).replace(/[^a-z0-9 ]/g,' ').split(' ').filter(x=>x.length>1);
function dkTeam(V){const hr=V.findIndex(r=>(r||[]).some(c=>/^helferi$/i.test(String(c).trim())));if(hr<0)return[];const H=V[hr],mp=new Map();for(let r=hr+1;r<V.length;r++){const row=V[r]||[];for(let c=0;c<H.length;c++){const n=dkClean(row[c]);if(n&&String(H[c]||'').trim()&&!mp.has(n))mp.set(n,{name:n,tk:dkTok(n)})}}return[...mp.values()]}
function dkMatch(txt){const t=dkTok(txt),T=DKTEAM||[];if(!t.length)return null;let best=null,bs=0;for(const p of T){let sc=0,ok=true;for(const w of t){if(p.tk.includes(w))sc+=2;else if(w.length>=4&&p.tk.some(m=>m.length>=4&&(m.startsWith(w)||w.startsWith(m))))sc+=1;else{ok=false;break}}if(ok&&sc>bs){bs=sc;best=p}}
 if(!best&&t.length>1){const su=t[t.length-1],c=T.filter(p=>p.tk.includes(su));if(c.length===1)best=c[0]}return best}
function dkCell(raw){let t=String(raw==null?'':raw).replace(/\u00a0/g,' ').trim();if(!t)return '';const f=fold(t);if(/^(vikend|sviatok)$/.test(f)||/^x+$/.test(f)||/^nie je/.test(f))return '';t=t.replace(/\([^)]*\)/g,' ').split('+')[0].replace(/\b\d{1,2}(:\d{2})?\s*[-–]\s*\d{1,2}(:\d{2})?\b/g,' ').replace(/\b\d{1,2}(:\d{2})?\s*[-–](?=\s|$)|(^|\s)[-–]\s*\d{1,2}(:\d{2})?\b/g,' ');const p=dkMatch(t);return p?p.name:/\p{L}/u.test(t)?dkClean(t):''}
function dkIni(n){const p=String(n).split(' ').filter(Boolean);return p.length?p[p.length-1]:String(n)}
function dkBuild(V,meta){const gr=V.findIndex(r=>(r||[]).some(c=>/^editori$/i.test(String(c).trim())));if(gr<0)throw new Error('hdr');const G=V[gr]||[],L=V[gr+1]||[],cols=[];let cg='';
 for(let c=3;c<Math.max(G.length,L.length,46);c++){const gl=String(G[c]||'').trim(),sl=String(L[c]||'').trim();if(gl)cg=gl;if(!gl&&!sl)continue;const f=fold(cg.split('\n')[0]);const role=/veduci/.test(f)?'ved':/^editori/.test(f)?'ed':/^helfer/.test(f)?'hl':/^domaci/.test(f)?'dom':/^booker/.test(f)?'bk':(/analyz/.test(fold(sl))?'an':'');if(role){let sh='';if(role==='hl'||role==='dom'||role==='ed'){const ff=fold(sl),hm=sl.match(/(\d{1,2}):\d\d/),hh=hm?+hm[1]:12;sh=/^rano/.test(ff)?'R':/^den/.test(ff)?'S':/^vecer/.test(ff)?'V':(hh<11?'R':hh<14?'S':'V')}cols.push([c,role,sh])}}
 const out={};for(let r=gr+2;r<V.length;r++){const row=V[r]||[];const dm=String(row[0]||'').trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!dm||+dm[2]-1!==meta.m||+dm[3]!==meta.y)continue;const o={};cols.forEach(([c,role,sh])=>{const n=dkCell(row[c]);if(n){const a=o[role]=o[role]||[];let i=a.indexOf(n);if(i<0)i=a.push(n)-1;if(sh){const s=o[role+'#']=o[role+'#']||[];s[i]=(typeof s[i]==='string'?s[i]:'')+sh}}});if(Object.keys(o).length)out[+dm[1]]=o}return out}

return{parseMonthTitle,dkTeam,dkBuild,dkIni,setTeam:t=>{DKTEAM=t}}}
