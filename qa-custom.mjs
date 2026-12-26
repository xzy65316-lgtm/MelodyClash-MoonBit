import fs from 'node:fs';
import assert from 'node:assert/strict';
let focused=null;
class El {
 constructor(){this.hidden=false;this.disabled=false;this.textContent='';this._value='';this.children=[];this.style={};this.handlers={};this.checked=false;this.files=[];this.classList={add:x=>{this.classes=(this.classes||[]).concat(x)}};}
 get value(){return this._value}
 set value(v){this._value=v;if(v==='')this.files=[];}
 append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c}
 click(){if(!this.disabled)return this.onclick?.()}
 focus(){focused=this;}
}
const html=fs.readFileSync(new URL('./dist/index.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);const els=new Map(ids.map(id=>[id,new El()]));
const $=id=>{assert.ok(els.has(id),id);return els.get(id)};
for(const [id,val] of Object.entries({players:'2',level:'2',rounds:'2',name1:'甲',name2:'乙'}))$(id).value=val;
$('game').hidden=true;
const listeners={};
globalThis.document={getElementById:$,createElement:()=>new El(),addEventListener:(e,fn)=>listeners[e]=fn,hidden:false};
globalThis.window={addEventListener:()=>{}};globalThis.confirm=()=>true;
let time=1000, intervalCb=null, timeoutCb=null, pauseCount=0, plays=0, rejectPlay=false, pendingPlay=false, resolvePlay=null, created=[],revoked=[];
Object.defineProperty(globalThis,'performance',{value:{now:()=>time}});
globalThis.setInterval=fn=>{intervalCb=fn;return 1};globalThis.clearInterval=()=>{intervalCb=null};
globalThis.setTimeout=fn=>{timeoutCb=fn;return 1};globalThis.clearTimeout=()=>{timeoutCb=null};
globalThis.URL.createObjectURL=f=>{assert.ok(['audio/wav','application/json'].includes(f.type));const u='blob:mock-'+created.length;created.push(u);return u;};
globalThis.URL.revokeObjectURL=u=>revoked.push(u);
globalThis.Audio=class {constructor(){this.currentTime=0;this.events={};}addEventListener(e,f){this.events[e]=f;}play(){plays++;return rejectPlay?Promise.reject(Error('unsupported')):pendingPlay?new Promise(resolve=>{resolvePlay=resolve}):Promise.resolve();}pause(){pauseCount++}removeAttribute(){this.src=''}load(){}};
const script=html.match(/<script type="module">([\s\S]+?)<\/script>/)[1];
const coreUrl=script.match(/import \* as core from '([^']+)'/)[1];
const core=await import(coreUrl);
await import('data:text/javascript;base64,'+Buffer.from(script).toString('base64'));
assert.equal($('start').disabled,true);
$('catName').value='测试专场';$('addCat').click();assert.equal(core.song_category_count(),2);
function add(i,artist='测试歌手A',genre='测试曲风'){
 $('title').value='原创占位测试'+i;$('artist').value=artist;$('genre').value=genre;$('trackCategory').value='测试专场';
 $('file').files=[{name:'mock.wav',type:'audio/wav',size:1000}];$('allow').checked=true;$('saveTrack').click();
}
// permission rejection and duplicate titles
$('title').value='占位';$('artist').value='测试';$('genre').value='测试';$('trackCategory').value='测试专场';$('file').files=[{name:'mock.wav',type:'audio/wav',size:1000}];$('allow').checked=false;$('saveTrack').click();assert.equal(core.song_track_count(),0);
for(let i=0;i<5;i++)add(i,i<4?'测试歌手A':'测试歌手B');
assert.equal(core.song_track_count(),5);add(0);assert.equal(core.song_track_count(),5);
$('catalogSearch').value='测试歌手B';$('catalogSearch').oninput();assert.equal($('tracks').children.length,1);assert.match($('catalogSummary').textContent,/显示 1 \/ 5/);$('catalogSearch').value='不存在';$('catalogSearch').oninput();assert.match($('tracks').children[0].textContent,/没有匹配/);$('catalogSearch').value='';$('catalogSearch').oninput();$('catalogSort').value='artist';$('catalogSort').onchange();assert.equal($('tracks').children.length,5);$('catalogSort').value='added';$('catalogSort').onchange();
const backup=JSON.stringify({schema:'melody-clash-local-catalog-v1',categories:['导入组'],tracks:[{title:'本地占位模板',artist:'虚构歌手',genre:'虚构曲风',category:'导入组',filename:'discard-me'}]});
$('manifestFile').files=[{size:backup.length,text:async()=>backup}];await $('importManifest').click();assert.match($('manifestNotice').textContent,/读入 1/);assert.equal(core.song_track_count(),5);
$('templates').children[0].children[1].children[0].click();assert.equal($('title').value,'本地占位模板');assert.equal($('trackCategory').value,'导入组');assert.equal(core.song_track_count(),5);assert.equal($('file').files.length,0);
$('exportManifest').click();assert.match($('manifestNotice').textContent,/未包含音频/);timeoutCb();

$('editCat').value='测试专场';$('catNew').value='改名专场';$('renameCat').click();assert.equal(core.song_category(1),'改名专场');
$('tracks').children[4].children[1].children[0].click();$('title').value='更改占位';$('genre').value='其他曲风';$('saveTrack').click();assert.equal(core.song_title(5),'更改占位');assert.equal(core.song_genre(5),'其他曲风');
$('tracks').children[4].children[1].children[1].click();assert.equal(core.song_track_count(),4);
$('filterArtist').value='测试歌手A';$('filterArtist').onchange();$('filterGenre').value='测试曲风';$('filterGenre').onchange();$('filterCat').value='改名专场';$('filterCat').onchange();assert.equal($('start').disabled,false);
$('start').click();assert.equal(focused,$('ready'));assert.equal($('handoff').hidden,false);assert.equal($('questionPanel').hidden,true);
rejectPlay=true;await $('ready').click();assert.equal(core.song_phase(),1);assert.match($('audioNotice').textContent,/无法播放/);
rejectPlay=false;
pendingPlay=true;const pending=$('ready').click();assert.equal(core.song_phase(),1);timeoutCb();assert.match($('audioNotice').textContent,/超时/);assert.equal($('ready').disabled,false);resolvePlay();await pending;assert.equal(core.song_phase(),1);pendingPlay=false;
for(let n=0;n<4;n++){
 await $('ready').click();assert.equal(core.song_phase(),2);assert.equal(core.song_clip_ms(),3000);assert.equal($('answers').children.length,4);assert.equal(focused,$('answers').children[0]);
 const before=pauseCount;time+=3000;timeoutCb();assert.ok(pauseCount>before);assert.match($('clipState').textContent,/片段结束/);
 const correct=Array.from({length:core.song_option_count()},(_,i)=>core.song_option_title(i)).indexOf(core.song_title(core.song_current_id()));
 if(n%2===0){$('answers').children[correct].click();assert.match($('verdict').textContent,/正确/);}else{time+=7000;intervalCb();assert.match($('verdict').textContent,/未答对/);}
 assert.match($('reveal').textContent,/测试歌手A/);assert.equal(focused,$('next'));assert.ok($('answers').children.some(b=>b.children.some(c=>c.textContent==='正确答案')));assert.equal($('answers').children.every(x=>x.disabled),true);$('next').click();
}
assert.equal($('result').hidden,false);assert.equal(focused,$('win'));assert.equal(core.song_winner(),0);assert.equal(core.song_done(0),2);assert.equal(core.song_done(1),2);assert.equal(created.length,revoked.length);
$('again').click();assert.equal(core.song_score(0),0);assert.equal(core.song_current_player(),1);assert.match($('who').textContent,/乙/);$('exit').click();assert.equal($('setup').hidden,false);assert.equal(core.song_phase(),0);assert.equal(core.song_track_count(),4);
$('editCat').value='改名专场';$('removeCat').click();assert.equal(core.song_category(1),'未分类');
$('players').value='1';$('players').onchange();$('rounds').value='1';$('rounds').onchange();$('level').value='0';$('level').onchange();$('start').click();await $('ready').click();assert.equal(core.song_clip_ms(),12000);assert.equal($('answers').children.length,3);
listeners.keydown({key:'1',preventDefault(){}});$('next').click();assert.equal(core.song_phase(),4);
assert.equal(created.length,revoked.length);
assert.equal(html.includes('role="timer"'),true);assert.equal(html.includes('aria-label="歌名选择题"'),true);assert.equal(html.includes("connect-src 'none'"),true);assert.equal(html.includes("media-src blob:"),true);assert.equal(/\bfetch\s*\(/.test(script),false);
console.log('PASS: exact packaged custom-song page + real MoonBit compiled JS; local audio mock only; permission gate, metadata/category CRUD, filter/difficulty, playback failure retry, clip stop, real scoring, timeout, two-player turns, replay/exit and solo, Blob URL cleanup, no network calls');
