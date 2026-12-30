const assert=require('node:assert/strict'),cw=require('./core'),ink=require('./ink');assert.equal(cw.order.length,41);assert.equal(new Set(cw.order).size,41);assert.equal(cw.order.slice(0,5),'KMURE');assert.ok([...cw.order].every(c=>cw.codes[c]));const s={lesson:1,wpm:20,effective:10,seconds:60,group:5,extra:1};assert.ok(cw.generate(s).every(g=>/^[KM]{5}$/.test(g)));assert.equal(cw.grade('K M M K','K M K').errors,1);assert.equal(cw.grade('K M M K','K M M K').score,100);assert.equal(cw.grade('K','KM').score,0);const t=cw.timing({wpm:20,effective:20});assert.ok(Math.abs(t.d-t.gap)<1e-8);assert.equal(cw.timeline(['PARIS','PARIS'],{wpm:20,effective:10,extra:1}).tones.filter(x=>x[0]<6).length,14);for(const c of 'KMURESNAPT')assert.equal(ink.recognize(ink.parse(ink.shapes[c][0]),cw.order)[0].char,c);console.log('Core tests passed');
// Free-line recognition, including a multi-stroke K and skipped characters.
const line=(text)=>[...text].flatMap((ch,i)=>ink.parse(ink.shapes[ch][0]).map(st=>st.map(([x,y])=>[x*4+i*60+10,y*4+10])));
assert.equal(ink.recognizeLine(line('KMMKM'),'KM').map(x=>x.char).join(''),'KMMKM');
assert.equal(ink.recognizeLine(line('KM'),'KM').map(x=>x.char).join(''),'KM');
assert.equal(ink.recognizeLine([],'KM').length,0);
const missing=cw.gradeGroups(['KMMKM','MMKKM','KKMMM'],['KM','','KKMMM']);assert.equal(missing.errors,8);assert.equal(missing.correct,7);assert.equal(missing.rows.filter(r=>r.group===3&&r.type==='ok').length,5);assert.equal(cw.gradeGroups(['KMMKM','MMKKM'],['KMMKM','MMKKM']).score,100);
console.log('Free handwriting and group scoring tests passed');
// LCWO Koch parity cases: fallback includes spaces, cut-off, and truncated error percentage.
const gap=cw.gradeGroups(['KMUMK','MUKMU'],'KMUMKMUKMU');assert.equal(gap.method,'full');assert.equal(gap.fullErrors,1);assert.equal(gap.score,90);assert.equal(gap.pass,false);
assert.equal(cw.gradeGroups(['K'.repeat(45)],['K'.repeat(46)]).score,97.8);
assert.equal(cw.gradeGroups(['K'.repeat(255)],['K'.repeat(254)]).fullErrors,null);
assert.equal(cw.gradeGroups(['KMUMK','MUKMU'],['','MUKMU']).score,50);
assert.equal(cw.spanErrors([{type:'missing'},{type:'extra'},{type:'ok'}]),1);
assert.equal(cw.gradeGroups(['KMUMK'],['KMMUMK']).score,80);
assert.equal(cw.gradeGroups(['KMUMK','MUKMU'],'kmumk\nmukmu').score,100);
// Confirmed labels are used as written, never the sent text. Reject mismatched segmentation and low-confidence guesses.
const strokes=line('KM'),seg=ink.recognizeLine(strokes,'KM');
assert.deepEqual(ink.learningSamples(seg,'MK',true).map(x=>x.ch),['M','K']);assert.equal(ink.learningSamples(seg,'M',true).length,0);
assert.equal(ink.learningSamples([{...seg[0],confident:false}],'K',false).length,0);
const bank={};assert.ok(ink.addSample(bank,'M',seg[0].strokes));assert.equal(ink.recognize(seg[0].strokes,'MU',bank)[0].char,'M');assert.equal(ink.addSample(bank,'M',seg[0].strokes),null);
assert.ok(ink.learningSamples(seg,'KM',false).length>0);console.log('LCWO scoring and adaptive learning tests passed');

// Lowercase forms, slight coordinate variation, mixed-case lines and adaptive learning.
for(const [ch,variants] of Object.entries(ink.lowercase))for(const v of variants){
  const st=ink.parse(v).map((stroke,j)=>stroke.map(([x,y],k)=>[x*3.9+.4*Math.sin(k*2+j)+10,y*4.2+.5*Math.cos(k*1.7+j)+10]));
  assert.equal(ink.recognize(st,cw.order)[0].char,ch.toUpperCase(),ch);
}
const mixedLine=text=>[...text].flatMap((ch,i)=>ink.parse((ink.lowercase[ch]||ink.shapes[ch])[0]).map(st=>st.map(([x,y])=>[x*4+i*70+10,y*4+10])));
for(const text of ['kmmuk','minimum','jump','quick','brown','fox','lazy','dog','kMmUk','aBcDe','iJkLm']){
  assert.equal(ink.recognizeLine(mixedLine(text),cw.order).map(x=>x.char).join(''),text.toUpperCase(),text);
}
const lowerSeg=ink.recognizeLine(mixedLine('kmu'),'KMU');
const lowerBank={};for(const sample of ink.learningSamples(lowerSeg,'KMU',true))ink.addSample(lowerBank,sample.ch,sample.strokes);
assert.deepEqual(Object.keys(lowerBank),['K','M','U']);
assert.equal(cw.gradeGroups(['KMU'],'kmu').score,100);
console.log('Lowercase recognition and learning tests passed');
