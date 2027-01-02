/* Original geometric handwriting matcher. No remote service or font assets. */
(function(root){'use strict';
const shapes={
A:['0,10 5,0 10,10|2,6 8,6','0,10 5,0 10,10|3,7 7,7'],B:['0,10 0,0 6,0 9,2 8,4 5,5 0,5|5,5 9,6 10,8 7,10 0,10','0,0 0,10|0,0 6,0 9,2 6,5 0,5 7,5 10,8 7,10 0,10'],C:['10,1 7,0 3,1 0,4 0,7 3,10 7,10 10,8'],D:['0,0 0,10|0,0 5,0 9,3 10,5 9,8 5,10 0,10','0,0 0,10 5,10 9,8 10,5 9,2 5,0 0,0'],E:['10,0 0,0 0,10 10,10|0,5 8,5'],F:['10,0 0,0 0,10|0,5 8,5'],G:['10,1 6,0 2,2 0,5 1,8 4,10 8,10 10,8 10,5 5,5'],H:['0,0 0,10|10,0 10,10|0,5 10,5'],I:['2,0 8,0|5,0 5,10|2,10 8,10','5,0 5,10'],J:['0,0 10,0|7,0 7,7 5,10 2,10 0,7','8,0 8,7 6,10 2,10 0,7'],K:['0,0 0,10|10,0 0,5 10,10','0,0 0,10|10,0 2,5|2,5 10,10','0,0 1,10|8,0 1,5 9,10','0,0 0,10|9,0 2,4 9,10'],L:['0,0 0,10 10,10'],M:['0,10 0,0 5,6 10,0 10,10','0,10 1,0 5,7 9,0 10,10','0,10 0,1 3,0 5,3 7,0 10,1 10,10','0,10 0,0 4,5 8,0 8,10','0,10 0,0 5,8 10,0 10,10','0,10 1,1 4,0 5,8 7,0 10,1 10,10'],N:['0,10 0,0 10,10 10,0'],O:['5,0 8,1 10,4 10,6 8,9 5,10 2,9 0,6 0,4 2,1 5,0'],P:['0,10 0,0 6,0 10,2 9,4 6,5 0,5'],Q:['5,0 8,1 10,4 10,6 8,9 5,10 2,9 0,6 0,4 2,1 5,0|6,7 11,11'],R:['0,10 0,0 6,0 10,2 9,4 6,5 0,5|4,5 10,10'],S:['10,1 7,0 3,0 0,2 1,4 8,6 10,8 8,10 3,10 0,9'],T:['0,0 10,0|5,0 5,10'],U:['0,0 0,7 2,10 8,10 10,7 10,0','0,0 0,6 1,9 5,10 9,9 10,6 10,0','0,0 1,8 4,10 7,9 9,5 10,0'],V:['0,0 5,10 10,0'],W:['0,0 2,10 5,4 8,10 10,0'],X:['0,0 10,10|10,0 0,10'],Y:['0,0 5,5 10,0|5,5 5,10'],Z:['0,0 10,0 0,10 10,10'],
'0':['3,0 7,0 9,3 9,7 7,10 3,10 1,7 1,3 3,0','3,0 7,0 9,3 9,7 7,10 3,10 1,7 1,3 3,0|2,8 8,2'],'1':['2,3 5,0 5,10|2,10 8,10','2,3 5,0 5,10','5,0 5,10'],'2':['0,2 3,0 7,0 10,3 8,5 0,10 10,10'],'3':['0,1 4,0 8,0 10,2 8,4 4,5 8,5 10,8 8,10 3,10 0,9'],'4':['7,0 0,7 10,7|7,0 7,10','0,0 0,6 10,6|7,0 7,10'],'5':['10,0 1,0 0,5 6,4 10,6 10,8 7,10 2,10 0,9'],'6':['9,0 5,0 1,4 0,8 3,10 7,10 10,8 9,5 5,4 1,6'],'7':['0,0 10,0 3,10','0,0 10,0 3,10|3,5 8,5'],'8':['5,0 9,1 10,3 7,5 2,6 0,8 3,10 7,10 10,8 8,6 2,4 0,2 3,0 5,0'],'9':['10,5 6,6 2,5 0,2 3,0 7,0 10,3 10,6 8,9 4,10'],'.':['5,9 5.1,9.1'],',':['6,7 5,9 3,10'],'=':['0,3 10,3|0,7 10,7'],'/':['9,0 1,10'],'?':['0,2 3,0 7,0 10,2 9,4 5,6 5,7|5,10 5.1,10']};
// Lowercase handwritten variants. Class labels remain uppercase for grading and learning.
const lowercase={
 a:['8,4 6,2 3,2 0,4 0,7 2,9 5,9 8,6 8,2 8,10','8,3 5,2 2,3 0,6 2,9 5,9 8,6|8,2 8,10'],
 b:['0,0 0,10 0,6 3,4 6,4 8,6 8,8 6,10 3,10 0,8','0,0 0,10|0,6 3,4 6,4 8,6 8,8 6,10 2,10 0,8'],
 c:['8,3 5,2 2,3 0,5 0,7 2,9 5,10 8,8'],
 d:['8,0 8,10 8,6 5,4 2,4 0,6 0,8 2,10 5,10 8,8','8,0 8,10|8,5 5,4 2,4 0,6 0,8 2,10 5,10 8,8'],
 e:['0,6 8,6 7,3 4,2 1,3 0,6 1,8 4,10 7,9 9,8'],
 f:['7,0 4,0 2,2 2,10|0,4 6,4','8,1 5,0 3,2 3,10|0,5 7,5'],
 g:['8,3 5,2 2,3 0,5 1,7 4,8 7,7 8,5 8,2 8,10 7,13 4,14 1,13','8,2 5,1 2,2 0,4 1,7 4,8 7,7 8,4|8,1 8,10 6,13 3,14 0,13'],
 h:['0,0 0,10 0,6 2,4 5,4 7,6 7,10','0,0 0,10|0,6 3,4 6,4 8,6 8,10'],
 i:['3,4 3,10|3,1 3.1,1.1','3,4 3,9 4,10 6,9|3,1 3.1,1.1'],
 j:['5,4 5,11 4,13 2,14 0,13|5,1 5.1,1.1','5,4 5,10 4,12 1,12|5,0 5.1,0.1'],
 k:['0,0 0,10|7,4 0,7 8,10','0,0 0,10|7,4 1,7|1,7 8,10','0,0 0,10|6,3 0,6 7,10'],
 l:['2,0 2,9 3,10 5,10','1,0 4,1 4,5 1,7 1,9 3,10 6,9'],
 m:['0,10 0,3 0,6 2,3 4,3 5,5 5,10 5,6 7,3 9,3 10,5 10,10','0,10 0,2 0,5 2,2 4,2 5,5 5,10 5,5 7,2 9,2 11,5 11,10','0,10 0,3|0,6 2,3 4,3 5,5 5,10|5,6 7,3 9,3 10,5 10,10'],
 n:['0,10 0,3 0,6 2,3 5,3 7,5 7,10','0,3 0,10|0,6 2,3 5,3 7,5 7,10'],
 o:['4,2 7,3 8,5 8,7 6,9 3,10 1,8 0,6 1,3 4,2'],
 p:['0,3 0,14|0,5 3,3 6,3 8,5 8,7 6,9 3,9 0,7','0,14 0,3 0,6 3,3 6,3 8,5 8,7 6,9 3,9 0,7'],
 q:['8,3 5,2 2,3 0,5 0,7 2,9 5,9 8,7 8,3 8,14','8,3 5,2 2,3 0,5 0,7 2,9 5,9 8,7|8,3 8,14'],
 r:['0,10 0,3 0,6 2,3 4,2 7,3','0,3 0,10|0,6 2,3 5,2 7,3'],
 s:['8,3 5,2 2,3 1,5 6,7 8,8 6,10 3,10 0,9'],
 t:['4,0 4,8 5,10 8,9|0,4 8,4','3,0 3,9 5,10|0,4 7,4','5,0 5,10|0,4 10,4','5,0 5,10|1,5 9,5','5,0 5,8 6,10 8,10|-1,4 11,4','5,0 4,8 5,10 7,10|0,3 10,4'],
 u:['0,3 0,7 1,9 4,10 7,8 7,3 7,10','0,3 0,7 2,10 5,10 8,7 8,3|8,3 8,10'],
 v:['0,3 4,10 8,3'],
 w:['0,3 2,10 5,5 8,10 10,3'],
 x:['0,3 8,10|8,3 0,10'],
 y:['0,3 0,7 2,9 5,9 8,6 8,3 8,11 6,13 3,14 0,13','0,3 4,9 8,3|4,9 1,14'],
 z:['0,3 8,3 0,10 8,10']
};
for(const [letter,variants] of Object.entries(lowercase))shapes[letter.toUpperCase()].push(...variants);
// Additional freehand styles (class labels are case-insensitive).
const extraShapes={
 E:['0,4 1,6 4,6 7,4 8,1 6,0 4,1 2,4 0,8 0,10 3,10 9,8','0,5 4,5 7,3 8,1 6,0 3,2 1,5 0,8 2,10 6,10 9,8','0,6 5,6 8,4 7,2 4,1 1,3 0,6 1,9 4,10 8,9'],
 S:['9,0 5,1 2,3 1,5 5,6 8,7 9,8 8,9 4,10 0,11','10,0 7,1 2,4 0,5 6,6 9,7 10,8 8,9 3,10'],
 M:['0,3 0,1 1,0 3,1 4,5 4,10 4,6 6,3 8,2 10,3 11,5 11,8 11,5 13,2 16,2 18,4 19,7 20,8','0,0 1,8 2,10 3,5 5,2 7,2 9,4 9,9 9,5 11,2 13,2 15,4 16,9','0,10 0,1 1,5 3,1 5,1 7,4 7,10 7,5 10,1 12,1 14,4 14,10'],
 N:['0,0 0,6 1,10 2,9 4,2 5,0 6,0 8,3 9,7 10,10 11,10','0,10 0,1 1,4 3,1 5,0 7,2 8,6 8,10'],
 U:['0,0 0,7 2,10 4,10 7,7 8,0 8,10','0,0 1,7 3,10 5,10 8,7 9,0'],
 R:['0,10 0,0 1,5 3,1 5,0 8,1','0,0 0,10|0,5 3,1 6,1 8,2'],
 A:['8,1 4,0 1,2 0,5 1,8 4,9 7,6 8,1 8,7 10,9'],
 G:['8,1 4,0 1,2 0,5 2,8 5,8 8,5 8,1 8,10 6,13 2,13 0,12'],
 T:['4,0 4,8 5,10 7,10|0,3 8,3'],
 K:['0,0 0,10|7,3 1,6 8,10'],
};
for(const [c,variants] of Object.entries(extraShapes))shapes[c].push(...variants);
function parse(s){return s.split('|').map(st=>st.split(' ').map(p=>p.split(',').map(Number)));}
// Uniform arc-length samples retain trajectory, independently of pointer event rate.
function resample(st,n=12){if(st.length<2)return Array.from({length:n},()=>st[0]);let cum=[0];for(let i=1;i<st.length;i++)cum.push(cum[i-1]+Math.hypot(st[i][0]-st[i-1][0],st[i][1]-st[i-1][1]));const total=cum.at(-1);if(!total)return Array.from({length:n},()=>st[0]);let j=1;return Array.from({length:n},(_,i)=>{const d=total*i/(n-1);while(j<cum.length-1&&cum[j]<d)j++;const r=(d-cum[j-1])/Math.max(1e-9,cum[j]-cum[j-1]);return [st[j-1][0]+(st[j][0]-st[j-1][0])*r,st[j-1][1]+(st[j][1]-st[j-1][1])*r];});}
function features(strokes){const valid=strokes.filter(s=>s.length);let pts=valid.flat();if(!pts.length)return null;let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(...xs)-minX,h=Math.max(...ys)-minY,extent=Math.max(w,h,.001),samples=[];const norm=p=>[(p[0]-minX)/extent+(1-w/extent)/2,(p[1]-minY)/extent+(1-h/extent)/2];const paths=valid.map(st=>st.map(norm));for(const st of paths){samples.push(st[0]);for(let j=1;j<st.length;j++){const a=st[j-1],b=st[j],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*30));for(let k=1;k<=n;k++)samples.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}}const bins=new Map();for(const p of samples)bins.set(Math.round(p[0]*32)+','+Math.round(p[1]*32),p);return {p:[...bins.values()],aspect:Math.log((w+.04*extent)/(h+.04*extent)),size:extent,strokes:valid.length,trace:paths.map(st=>resample(st))};}
function directed(a,b){let sum=0;for(const p of a){let m=Infinity;for(const q of b){const dx=p[0]-q[0],dy=p[1]-q[1],d=dx*dx+dy*dy;if(d<m)m=d;}sum+=Math.sqrt(m);}return sum/a.length;}
function tracePair(a,b){let f=0,r=0;for(let i=0;i<a.length;i++){const p=a[i],q=b[i],z=b[b.length-1-i];f+=Math.hypot(p[0]-q[0],p[1]-q[1]);r+=Math.hypot(p[0]-z[0],p[1]-z[1]);}return Math.min(f,r)/a.length;}
function traceDistance(a,b){const n=a.length;if(n!==b.length||n>4)return 0;const matrix=a.map(p=>b.map(q=>tracePair(p,q)));let best=Infinity;function visit(i,used,cost){if(cost>=best)return;if(i===n){best=cost;return;}for(let j=0;j<n;j++)if(!(used&(1<<j)))visit(i+1,used|(1<<j),cost+matrix[i][j]);}visit(0,0,0);return best/n;}
function dist(a,b){return (directed(a.p,b.p)+directed(b.p,a.p))/2+Math.min(2,Math.abs(a.aspect-b.aspect))*.018+traceDistance(a.trace,b.trace)*.16+Math.min(2,Math.abs(a.strokes-b.strokes))*.008;}
const base=Object.fromEntries(Object.entries(shapes).map(([k,v])=>[k,v.map(s=>features(parse(s)))]));
const featureCache=new WeakMap();
function cached(st){if(!featureCache.has(st))featureCache.set(st,features(st));return featureCache.get(st);}
// Refine close matches with moderate width/slant normalization. Penalize deformation
// to preserve naturally narrow vs wide glyph distinctions. Never use the sent answer.
const variants=[[.78,0],[1.28,0],[1,-.20],[1,.20],[.84,-.17],[.84,.17],[1.18,-.17],[1.18,.17]];
function recognize(strokes,allowed,custom={},automatic={}){const f=features(strokes);if(!f)return [];if(f.size<5&&allowed.includes('.'))return [{char:'.',distance:0,trusted:0},...([...allowed].filter(c=>c!=='.').slice(0,2).map(char=>({char,distance:1,trusted:1})))];const rows=[...new Set(allowed)].map(char=>{const pool=[...(base[char]||[]).map(t=>({t,kind:0})),...(custom[char]||[]).map(cached).filter(Boolean).map(t=>({t,kind:1})),...(automatic[char]||[]).map(cached).filter(Boolean).map(t=>({t,kind:2}))];const matches=pool.map(x=>({...x,d:dist(f,x.t)}));const score=(d,kind)=>kind===1?Math.max(0,d*.76-.012):kind===2?d+.018:d;const best=kind=>Math.min(Infinity,...matches.filter(x=>x.kind===kind).map(x=>x.d));const builtin=best(0),personal=best(1),auto=best(2);let trusted=Math.min(builtin,score(personal,1)),distance=Math.min(trusted,score(auto,2));if(char==='.'&&f.size>=5){distance+=.5;trusted+=.5;}return {char,distance,trusted,matches,score,personal};}).sort((a,b)=>a.distance-b.distance||a.personal-b.personal);
 const transformed=variants.map(([sx,sk])=>features(strokes.map(st=>st.map(([x,y])=>[x*sx+y*sk,y]))));
 for(const row of rows.slice(0,Math.min(6,rows.length))){if(row.char==='.')continue;const byKind=[0,1,2].flatMap(kind=>row.matches.filter(x=>x.kind===kind).sort((a,b)=>a.d-b.d).slice(0,kind===0?3:2));for(const m of byKind){let best=m.d;for(let i=0;i<transformed.length;i++){const [sx,sk]=variants[i],penalty=.009+.018*Math.abs(Math.log(sx))+.018*Math.abs(sk);best=Math.min(best,dist(transformed[i],m.t)+penalty);}const v=row.score(best,m.kind);row.distance=Math.min(row.distance,v);if(m.kind!==2)row.trusted=Math.min(row.trusted,v);}}
 return rows.sort((a,b)=>a.distance-b.distance||a.personal-b.personal).slice(0,3).map(({char,distance,trusted})=>({char,distance,trusted}));}
// Compact each stroke without depending on the original number of sampled events.
function compact(strokes){return strokes.filter(st=>st.length).map(st=>{if(st.length===1)return [st[0].map(v=>Math.round(v*10)/10)];let cum=[0];for(let i=1;i<st.length;i++)cum.push(cum[i-1]+Math.hypot(st[i][0]-st[i-1][0],st[i][1]-st[i-1][1]));const total=cum.at(-1),count=Math.min(36,Math.max(2,Math.ceil(total/2)+1));if(!total)return [st[0].map(v=>Math.round(v*10)/10)];let j=1;return Array.from({length:count},(_,i)=>{const t=total*i/(count-1);while(j<cum.length-1&&cum[j]<t)j++;const ratio=(t-cum[j-1])/Math.max(.00001,cum[j]-cum[j-1]);return st[j-1].map((v,k)=>Math.round((v+(st[j][k]-v)*ratio)*10)/10);});});}
function addSample(bank,ch,strokes,limit=32){const st=compact(strokes),f=features(st);if(!f||!shapes[ch])return null;const list=bank[ch]||[];if(list.some(x=>{const z=cached(x);return z&&dist(f,z)<.003;}))return null;bank[ch]=[...list,st].slice(-limit);return st;}
function learningSamples(segments,answer,manual){if(!answer||segments.length!==answer.length)return [];return segments.flatMap((seg,i)=>{const ch=answer[i];if(!shapes[ch])return [];if(manual)return [{ch,strokes:seg.strokes,verified:true}];return seg.char===ch&&seg.confident?[{ch,strokes:seg.strokes,verified:false}]:[];});}
// Group strokes by their horizontal footprint. No predefined cells or target answers.
function segment(strokes){
 const bounds=st=>{let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;for(const [x,y] of st){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}return {x0,x1,y0,y1};};
 const items=strokes.filter(st=>st.length).map((st,i)=>({st,i,...bounds(st)})).sort((a,b)=>a.x0-b.x0||a.i-b.i);if(!items.length)return [];
 const heights=items.map(s=>s.y1-s.y0).filter(h=>h>5).sort((a,b)=>a-b),h=heights.length?heights[Math.floor(heights.length/2)]:20;
 const gap=Math.max(1,Math.min(4,h*.055));const groups=[];
 for(const item of items){const g=groups.at(-1);if(g&&item.x0<=g.x1+gap){g.x1=Math.max(g.x1,item.x1);g.items.push(item);}else groups.push({x1:item.x1,items:[item]});}
 return groups.map(g=>g.items.sort((a,b)=>a.i-b.i).map(i=>i.st));
}
// Replay strokes in input order: a cancellation can only affect earlier ink.
function strokeBounds(strokes){let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;for(const st of strokes)for(const [x,y] of st){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}return {l,r,t,b,w:r-l,h:b-t};}
function pathLength(st){let n=0;for(let i=1;i<st.length;i++)n+=Math.hypot(st[i][0]-st[i-1][0],st[i][1]-st[i-1][1]);return n;}
function cancellationKind(st,group){
 const q=strokeBounds(group),p=strokeBounds([st]),h=q.h,w=q.w;
 if(st.length<2||h<6)return null;
 const width=Math.max(w,h*.22),cx=(q.l+q.r)/2,cy=(q.t+q.b)/2;
 if(p.r<cx-width*.2||p.l>cx+width*.2||p.b<q.t+h*.15||p.t>q.b-h*.15)return null;
 const len=pathLength(st),a=st[0],z=st.at(-1),dx=Math.abs(z[0]-a[0]),dy=Math.abs(z[1]-a[1]);
 // Straight strike: crosses the middle of a previously written glyph.
 if(dx>=Math.max(width*.83,h*.36)&&dy<=dx*.30&&p.h<=Math.max(2,dx*.32)&&len<=dx*1.27){
  const f=(cx-a[0])/(z[0]-a[0]),y=a[1]+f*(z[1]-a[1]);
  if(f>=0&&f<=1&&y>=q.t+h*.25&&y<=q.b-h*.25){
   // A narrow unfinished stem plus a normal-sized crossbar is ambiguous:
   // prefer writing t/f (or a straight cross) over erasing it. A second
   // crossbar on a completed glyph or an intentionally long strike still
   // uses the normal cancellation rules. This must precede the overhang test.
   if(group.length===1&&w<=h*.68&&dx<=h*1.35&&y<=q.t+h*.66){
    const stem=group[0],first=stem[0],last=stem.at(-1);
    const verticalSpan=Math.abs(last[1]-first[1]);
    if(verticalSpan>=h*.70&&pathLength(stem)<=h*1.75)return null;
   }
   const margin=Math.max(.8,h*.045),over=p.l<=q.l-margin&&p.r>=q.r+margin;
   const covers=p.l<=q.l+w*.12&&p.r>=q.r-w*.12;
   if(over&&w>=h*.22)return 'line';
   if(over&&dx>=h*1.1)return 'line'; // narrow I/l: require a clear, long strike
   if(covers&&w>=h*.35){
    // Short strikes across a complete K/M/U are useful in early Koch lessons.
    // Do not confuse normal crossbars (A, H, E, F, t, f, 4, etc.) with erasures.
    const old=recognize(group,'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,=/?')[0];
    const joined=recognize([...group,st],'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,=/?')[0];
    if(old&&'KMU'.includes(old.char)&&old.distance<.075&&(!joined||joined.char===old.char||joined.distance>old.distance+.025))return 'line';
   }
  }
 }
 // Scribble: at least three substantial alternating traversals through the glyph.
 // Count traversals in both axes, permitting diagonal and vertical zigzags.
 if(len<Math.max(h*2.0,width*2.4))return null;
 function traversals(axis,lo,hi,otherLo,otherHi){let side=0,count=0;for(let i=0;i<st.length;i++){
   const a=st[Math.max(0,i-1)],b=st[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/Math.max(1,h*.12)));
   for(let k=1;k<=n;k++){const v=a[axis]+(b[axis]-a[axis])*k/n,o=a[1-axis]+(b[1-axis]-a[1-axis])*k/n;if(o<otherLo||o>otherHi)continue;const next=v<=lo?-1:v>=hi?1:0;if(next){if(side&&next!==side)count++;side=next;}}
  }return count;}
 const horizontal=traversals(0,cx-width*.30,cx+width*.30,q.t-h*.12,q.b+h*.12);
 const vertical=traversals(1,cy-h*.28,cy+h*.28,q.l-width*.25,q.r+width*.25);
 if((horizontal>=3&&p.w>=width*.72)||(vertical>=3&&p.h>=h*.65))return 'scribble';
 return null;
}
function filterCancellations(strokes){let active=[],regions=[],removed=new Set(),count=0;
 for(const st of strokes){if(!st.length)continue;const hits=segment(active).filter(group=>cancellationKind(st,group));
  if(hits.length){for(const group of hits){regions.push(group);for(const old of group)removed.add(old);count++;}active=active.filter(old=>!removed.has(old));removed.add(st);}
  else if(regions.some(group=>{const q=strokeBounds(group);return !active.some(ink=>{const b=strokeBounds([ink]);return b.r>=q.l&&b.l<=q.r&&b.b>=q.t&&b.t<=q.b;})&&cancellationKind(st,group);})){removed.add(st);} // extra strike on already cancelled ink
  else active.push(st);
 }
 return {active,removed,count};
}
function recognizeLine(strokes,allowed,custom={},automatic={},filtered=null){
 const raw=segment((filtered||filterCancellations(strokes)).active),memo=new WeakMap(),hasAuto=Object.values(automatic).some(a=>a.length);
 const rank=st=>{if(!memo.has(st))memo.set(st,recognize(st,allowed,custom,automatic));return memo.get(st);};
 const bounds=st=>strokeBounds(st);
 // Recover two neighboring letters whose horizontal footprints overlap slightly.
 // Never split a single connected pen stroke or a well recognized glyph; no target
 // group size or expected answer is consulted. Preserve original stroke identity.
 function separate(st,depth=0){const full=rank(st)[0];if(depth>=3||st.length<2||st.length>12||!full||full.distance<.045)return [st];const b=bounds(st),h=b.h;if(h<8||b.w<h*.85)return [st];const ordered=st.map((ink,i)=>({ink,i,...bounds([ink])})).sort((a,b)=>(a.l+a.r)-(b.l+b.r));let best=null;for(let i=1;i<ordered.length;i++){const a=ordered.slice(0,i),b=ordered.slice(i),left=a.map(x=>x.ink),right=b.map(x=>x.ink),x=bounds(left),y=bounds(right),over=x.r-y.l,centers=(y.l+y.r-x.l-x.r)/2;if(centers<h*.36||over>h*.20||Math.min(x.h,y.h)<h*.44)continue;const l=rank(left)[0],r=rank(right)[0];if(!l||!r||Math.max(l.distance,r.distance)>.095)continue;const score=(l.distance+r.distance)/2+.040;if(score<full.distance&&(!best||score<best.score)){best={score,left:a.sort((u,v)=>u.i-v.i).map(x=>x.ink),right:b.sort((u,v)=>u.i-v.i).map(x=>x.ink)};}}
 return best?[...separate(best.left,depth+1),...separate(best.right,depth+1)]:[st];}
 const pieces=raw.flatMap(st=>separate(st));
 // Rejoin detached strokes only if the combined shape is substantially better.
 const merged=[];for(let i=0;i<pieces.length;i++){let st=pieces[i];if(i+1<pieces.length){const next=pieces[i+1],a=bounds(st),b=bounds(next),h=Math.max(a.b,b.b)-Math.min(a.t,b.t),w=Math.max(a.r,b.r)-Math.min(a.l,b.l);if(h>8&&b.l-a.r<h*.23&&w<h*1.10){const x=rank(st)[0],y=rank(next)[0],z=rank([...st,...next])[0];if(z&&x&&y&&z.distance<.12&&z.distance+.035<(x.distance+y.distance)/2){st=[...st,...next];i++;}}}merged.push(st);}
 return merged.map(st=>{const candidates=rank(st),first=candidates[0],margin=candidates[1]?candidates[1].distance-first.distance:1;const trusted=hasAuto?recognize(st,allowed,custom,{}):candidates,tr=trusted[0],tm=trusted[1]?trusted[1].distance-tr.distance:1;return {strokes:st,char:first?.char||'',candidates,uncertain:!first||first.distance>.13||margin<.025,confident:!!first&&tr?.char===first.char&&tr.distance<.075&&tm>.045&&margin>.035};});}
root.Ink={recognize,parse,shapes,lowercase,segment,filterCancellations,recognizeLine,addSample,learningSamples,compact};if(typeof module!=='undefined')module.exports=root.Ink;
})(typeof window==='undefined'?globalThis:window);
