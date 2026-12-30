(function(root){'use strict';
const order='KMURES NAPTLWI.JZ=FOY,VG5/Q92H38B?47C1D60X'.replace(/ /g,'');
const codes={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-',',':'--..--','=':'-...-','/':'-..-.','?':'..--..'};
const clean=s=>String(s).toUpperCase().replace(/[^A-Z0-9.,=/?]/g,'');
function timing(s){const d=1.2/s.wpm; const gap=Math.max(d,(60/s.effective-31*d)/19);return {d,gap};}
function timeline(groups,s){const {d,gap}=timing(s);let t=0;const tones=[];groups.forEach((group,gi)=>{if(gi)t+=7*gap*s.extra;[...group].forEach((ch,ci)=>{if(ci)t+=3*gap;[...codes[ch]].forEach((m,mi)=>{if(mi)t+=d;const length=m==='-'?3*d:d;tones.push([t,length]);t+=length;});});});return {tones,duration:t};}
function generate(s,random=Math.random){const chars=order.slice(0,s.lesson+1), {d,gap}=timing(s);let groups=[],total=0;while(total<s.seconds){const n=s.group===0?1+Math.floor(random()*7):s.group;let g='';for(let i=0;i<n;i++)g+=chars[Math.min(chars.length-1,Math.floor(random()*chars.length))];const length=timeline([g],s).duration+(groups.length?7*gap*s.extra:0);if(groups.length&&total+length>s.seconds)break;groups.push(g);total+=length;}return groups;}
// Independent JS implementation of LCWO's documented two-way scoring.
function align(a,b){a=[...a];b=[...b];const n=a.length,m=b.length;
const dp=Array.from({length:n+1},()=>new Uint32Array(m+1));
for(let i=0;i<=n;i++)dp[i][0]=i;for(let j=0;j<=m;j++)dp[0][j]=j;
for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
let i=n,j=m,rows=[];while(i||j){if(i&&j&&a[i-1]===b[j-1]&&dp[i][j]===dp[i-1][j-1])rows.push({a:a[--i],b:b[--j],type:'ok'});else if(i&&j&&dp[i][j]===dp[i-1][j-1]+1)rows.push({a:a[--i],b:b[--j],type:'wrong'});else if(j&&dp[i][j]===dp[i][j-1]+1)rows.push({a:'–',b:b[--j],type:'extra'});else rows.push({a:a[--i],b:'–',type:'missing'});}
return {errors:dp[n][m],rows:rows.reverse()};}
function grade(expected,input){const a=clean(expected),b=clean(input),r=align(a,b),n=a.length;return {...r,n,score:n?Math.max(0,100*(n-r.errors)/n):0,correct:r.rows.filter(x=>x.type==='ok').length};}
function spanErrors(rows){let errors=0,a=0,b=0;for(const r of rows){if(r.type==='ok'){errors+=Math.max(a,b);a=b=0;}else{if(r.type!=='extra')a++;if(r.type!=='missing')b++;}}return errors+Math.max(a,b);}
const normalize=s=>String(s??'').toUpperCase().replace(/\s+/g,' ').replace(/;/g,'?');
function gradeGroups(groups,answers){const ink=Array.isArray(answers),expected=groups.join(' '),received=normalize(ink?answers.join(' '):answers),parts=ink?answers.map(normalize):received.split(' '),n=groups.join('').length;
const groupRows=groups.flatMap((g,i)=>align(g,parts[i]||'').rows.map((r,j)=>({...r,group:i+1,start:j===0})));
// In LCWO the group calculation considers only the sent groups; preserve empty sheets in ink mode.
const groupErrors=groups.reduce((sum,g,i)=>sum+spanErrors(align(g,parts[i]||'').rows),0);
// LCWO's published Koch code uses the full-text fallback only for sent strings shorter than 255 characters (spaces included).
const full=expected.length<255?align(expected,received.slice(0,255)):null;
const fullErrors=full?.errors??null, useFull=fullErrors!==null&&fullErrors<groupErrors;
const errors=useFull?fullErrors:groupErrors, errPct=n?Math.min(100,Math.floor(1000*errors/n)/10):100;
let rows=groupRows;if(useFull){let group=1,start=true;rows=[];for(const r of full.rows){if(r.a===' '&&r.b===' '){group++;start=true;continue;}rows.push({...r,a:r.a===' '?'␣':r.a,b:r.b===' '?'␣':r.b,group,start});start=false;if(r.a===' '){group++;start=true;}}}
return {n,errors,groupErrors,fullErrors,method:useFull?'full':'group',score:Math.round((100-errPct)*10)/10,pass:errPct<10,rows,correct:rows.filter(x=>x.type==='ok'&&x.a!=='␣').length};}
root.CW={order,codes,clean,timing,timeline,generate,grade,gradeGroups,align,spanErrors};if(typeof module!=='undefined')module.exports=root.CW;
})(typeof window==='undefined'?globalThis:window);
