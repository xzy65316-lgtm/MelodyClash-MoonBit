import * as core from './core.mjs';
import {serializeManifest,parseManifest} from './catalog-manifest.mjs';
const $=id=>document.getElementById(id);
const show=(id,on)=>$(id).hidden=!on;
const files=new Map();let editId=-1,config=null,names=[],audio=null,blobUrl=null,interval=null,clipTimer=null,loadingTimer=null,launch=0,generation=0,starting=false,clipStopped=true;
const text=(tag,value,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=value;return e;};
const metadata=()=>({title:$('title').value.trim(),artist:$('artist').value.trim(),genre:$('genre').value.trim(),cat:$('trackCategory').value});
const ids=()=>Array.from({length:core.song_track_count()},(_,i)=>core.song_id_at(i));
function options(id,values,all=false){
 const el=$(id),old=el.value;el.replaceChildren();if(all){const a=text('option','全部');a.value='';el.append(a);}
 for(const v of values){const a=text('option',v);a.value=v;el.append(a);}if(values.includes(old)||all&&old==='')el.value=old;
 else el.value=all?'':(values[0]||'');
}
const catList=()=>Array.from({length:core.song_category_count()},(_,i)=>core.song_category_at(i));
function renderLibrary(){
 const list=ids(),cats=catList();
 $('trackCount').textContent=list.length+' 首';options('trackCategory',cats);options('editCat',cats);
 options('filterCat',cats,true);options('filterArtist',[...new Set(list.map(core.song_artist))].sort(),true);options('filterGenre',[...new Set(list.map(core.song_genre))].sort(),true);
 renderTracks(list);
 updatePool();
}
function renderTracks(list=ids()){
 const needle=$('catalogSearch').value.trim().toLowerCase();const order=$('catalogSort').value;
 const shown=list.filter(id=>[core.song_title(id),core.song_artist(id),core.song_genre(id),core.song_category(id)].some(v=>v.toLowerCase().includes(needle)));
 const getter={title:core.song_title,artist:core.song_artist,genre:core.song_genre}[order];if(getter)shown.sort((a,b)=>getter(a).localeCompare(getter(b),'zh-CN')||a-b);
 const bytes=Array.from(files.values()).reduce((total,f)=>total+f.size,0);$('catalogSummary').textContent='显示 '+shown.length+' / '+list.length+' 首 · '+(bytes/1048576).toFixed(1)+' / 250 MB';
 $('tracks').replaceChildren();
 for(const id of shown){const r=text('div','','trackrow'),m=text('div','','trackmeta');m.append(text('b',core.song_title(id)),text('small',core.song_artist(id)+' · '+core.song_genre(id)+' · '+core.song_category(id)));
 const a=text('div','','mini-actions'),b=text('button','编辑','secondary'),d=text('button','删除','secondary');b.onclick=()=>edit(id);d.onclick=()=>{if(confirm('从当前歌单删除这首歌曲？不会修改原音频文件。')&&core.song_remove_track(id)===0){files.delete(id);if(editId===id)resetForm();renderLibrary();}};a.append(b,d);r.append(m,a);$('tracks').append(r);}
 if(!shown.length)$('tracks').append(text('p',list.length?'没有匹配的歌曲。请更换关键词。':'还没有歌曲。先添加至少三首授权音频，再创建游戏。','smallnote'));
}
function resetForm(){editId=-1;$('formTitle').textContent='添加歌曲';$('editHint').textContent='';for(const id of ['file','title','artist','genre'])$(id).value='';$('allow').checked=false;show('cancelEdit',false);$('saveTrack').textContent='保存歌曲';}
function edit(id){editId=id;$('file').value='';$('title').value=core.song_title(id);$('artist').value=core.song_artist(id);$('genre').value=core.song_genre(id);$('trackCategory').value=core.song_category(id);$('formTitle').textContent='编辑歌曲';$('editHint').textContent='可只改元数据；选新音频可替换现有本地文件。';$('allow').checked=false;show('cancelEdit',true);$('saveTrack').textContent='保存修改';}
function save(){
 const m=metadata(),f=$('file').files?.[0]||null,old=files.get(editId);
 if(!m.title||!m.artist||!m.genre){$('trackNotice').textContent='歌名、歌手和曲风都要填写。';return;}
 if(!f&&!old){$('trackNotice').textContent='请选择本地音频。';return;}
 if(f){if(!$('allow').checked){$('trackNotice').textContent='请确认你有权播放本次选择的音频。';return;}
 if(f.size===0||f.size>50*1024*1024||!(f.type.startsWith('audio/')||/\.(mp3|wav|m4a|ogg|flac|aac|opus|aiff)$/i.test(f.name))){$('trackNotice').textContent='请选择非空、50 MB以内的音频文件。';return;}
 let total=f.size;for(const [i,v] of files){if(i!==editId)total+=v.size;}if(total>250*1024*1024){$('trackNotice').textContent='当前歌单音频总量超过250 MB。';return;}}
 const result=editId<0?core.song_add_track(m.title,m.artist,m.genre,m.cat):core.song_edit_track(editId,m.title,m.artist,m.genre,m.cat);
 if(result<0){$('trackNotice').textContent='保存失败：歌名不可重复，类目须存在，歌曲上限200首。';return;}
 files.set(editId<0?result:editId,f||old);resetForm();$('trackNotice').textContent='已保存在本次浏览器会话。';renderLibrary();
}
let templates=[];
function exportCatalog(){
 try{
  const data=serializeManifest(catList(),ids().map(id=>({title:core.song_title(id),artist:core.song_artist(id),genre:core.song_genre(id),category:core.song_category(id)})));
  const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='melody-clash-catalog.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0);
  $('manifestNotice').textContent='已导出文字模板，未包含音频和文件路径。';
 }catch(e){$('manifestNotice').textContent='无法导出：'+e.message;}
}
function renderTemplates(){
 $('templates').replaceChildren();
 templates.forEach((t,i)=>{
  const row=text('div','','trackrow'),info=text('div','','trackmeta');info.append(text('b',t.title),text('small',t.artist+' · '+t.genre+' · '+t.category));
  const b=text('button','填入添加表单','secondary');b.onclick=()=>{
   const existing=ids().find(id=>core.song_title(id).trim().toLowerCase()===t.title.toLowerCase());
   if(existing!==undefined){edit(existing);}else{resetForm();}
   if(!catList().includes(t.category))core.song_add_category(t.category);
   renderLibrary();$('title').value=t.title;$('artist').value=t.artist;$('genre').value=t.genre;$('trackCategory').value=t.category;
   $('manifestNotice').textContent='模板字段已填好；选择你有权使用的本地音频并保存。';$('title').focus?.();
  };
  const d=text('button','移除模板','secondary');d.onclick=()=>{templates=templates.filter((_,n)=>n!==i);renderTemplates();};
  const actions=text('div','','mini-actions');actions.append(b,d);row.append(info,actions);$('templates').append(row);
 });
}
async function importCatalog(){
 const f=$('manifestFile').files?.[0];if(!f||f.size>131072){$('manifestNotice').textContent='请选择128 KB以内的歌单 JSON文件。';return;}
 try{const manifest=parseManifest(await f.text());templates=manifest.tracks;renderTemplates();$('manifestNotice').textContent='读入 '+templates.length+' 条文字模板；音频仍需逐首本地选择。';}
 catch(e){$('manifestNotice').textContent='读取失败：'+e.message;}
}
$('exportManifest').onclick=exportCatalog;$('importManifest').onclick=importCatalog;
function updatePool(){const n=core.song_pool_count($('filterArtist').value,$('filterGenre').value,$('filterCat').value);const min=Math.max(Number($('players').value)*Number($('rounds').value),Number($('level').value)===0?3:4);$('pool').textContent='符合筛选 '+n+' 首 · 本局至少需要 '+min+' 首';$('start').disabled=n<min;show('p2',$('players').value==='2');}
function halt(){
 generation++;starting=false;if(interval!==null)clearInterval(interval);if(clipTimer!==null)clearTimeout(clipTimer);if(loadingTimer!==null)clearTimeout(loadingTimer);interval=null;clipTimer=null;loadingTimer=null;
 if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=null;}
 if(blobUrl){URL.revokeObjectURL(blobUrl);blobUrl=null;}clipStopped=true;
}
function stopClip(){if(clipStopped)return;clipStopped=true;if(audio)audio.pause();$('clipState').textContent='片段结束，请选择歌名';$('clipFill').style.width='0%';}
function home(){halt();core.song_cancel();show('game',false);show('setup',true);renderLibrary();$('catalogSearch').focus?.();}
function scoreboard(){
 $('scores').replaceChildren();$('scores').style.gridTemplateColumns=core.song_players()===1?'1fr':'repeat(2,minmax(0,1fr))';let done=0;
 for(let i=0;i<core.song_players();i++){const b=text('div','','scorebox'+(core.song_current_player()===i&&core.song_phase()!==4?' active':''));const m=text('div','','');m.append(text('div',names[i],'pname'),text('small','已答 '+core.song_done(i)+' / '+config.rounds+' 题'));b.append(m,text('strong',core.song_hits(i)+' 对'));$('scores').append(b);done+=core.song_done(i);}
 $('progress').style.width=(done/core.song_turns()*100)+'%';
}
function render(){
 scoreboard();const p=core.song_phase();show('handoff',p===1);show('questionPanel',p===2||p===3);show('result',p===4);
 if(p===1){$('turn').textContent='第 '+core.song_round()+' / '+config.rounds+' 轮';$('who').textContent=names[core.song_current_player()]+'，轮到你了！';$('audioNotice').textContent='';$('ready').disabled=false;$('ready').focus?.();}
 if(p===4){const w=core.song_winner();$('win').textContent=core.song_players()===1?'挑战完成！':w===-1?'平局！':names[w]+' 获胜！';$('cards').replaceChildren();for(let i=0;i<core.song_players();i++){const a=text('div','','resultcard');a.append(text('div',names[i],'title'),text('strong',core.song_hits(i)+' 对'),text('p','共答 '+core.song_done(i)+' 题 · '+core.song_score(i)+' 分','smallnote'));$('cards').append(a);}$('win').focus?.();}
}
async function ready(){
 if(starting||core.song_phase()!==1)return;halt();starting=true;$('ready').disabled=true;$('audioNotice').textContent='准备本地音频…';
 const serial=generation, f=files.get(core.song_current_id());if(!f){$('audioNotice').textContent='未找到本地音频，请退出后重新添加。';starting=false;$('ready').disabled=false;return;}
 try{blobUrl=URL.createObjectURL(f);audio=new Audio();audio.preload='auto';audio.src=blobUrl;
 audio.addEventListener('ended',()=>{if(generation===serial)stopClip()});audio.addEventListener('timeupdate',()=>{if(generation===serial&&audio&&audio.currentTime*1000>=core.song_clip_ms())stopClip()});audio.addEventListener('error',()=>{if(generation===serial&&core.song_phase()===2){stopClip();$('clipState').textContent='音频播放出错，可退出本局重新选择。';}});
 loadingTimer=setTimeout(()=>{if(serial===generation&&starting){halt();$('audioNotice').textContent='播放准备超时，请换一份本地音频或重新点击播放。';$('ready').disabled=false;}},8000);
 await audio.play();
 if(serial!==generation||$('game').hidden)return;
 if(loadingTimer!==null){clearTimeout(loadingTimer);loadingTimer=null;}
 if(core.song_ready(core.song_current_player())!==0){halt();return;}
 starting=false;launch=performance.now();clipStopped=false;render();$('label').textContent=names[core.song_current_player()]+' · 第 '+core.song_round()+' 轮';
 $('clipState').textContent='正在播放 · 最多 '+core.song_clip_ms()/1000+' 秒';$('clipFill').style.width='100%';$('answers').replaceChildren();show('feedback',false);show('next',false);
 for(let i=0;i<core.song_option_count();i++){const b=text('button','','answer');b.append(text('span',String(i+1),'letter'),text('span',core.song_option_title(i),'atxt'));b.onclick=()=>answer(i);$('answers').append(b);}
 interval=setInterval(tick,80);clipTimer=setTimeout(stopClip,core.song_clip_ms());if(audio.ended)stopClip();tick();$('answers').children[0]?.focus?.();
 }catch(e){if(serial===generation){halt();$('audioNotice').textContent='无法播放此文件：浏览器可能不支持编码，请换一份可播放的本地音频。';$('ready').disabled=false;}}
}
function tick(){const elapsed=Math.floor(performance.now()-launch),left=Math.max(0,core.song_limit_ms()-elapsed);const countdown=Math.ceil(left/1000)+'s';if($('timer').textContent!==countdown)$('timer').textContent=countdown;if(!clipStopped){$('clipFill').style.width=(Math.max(0,core.song_clip_ms()-elapsed)*100/core.song_clip_ms())+'%';if(elapsed>=core.song_clip_ms())stopClip();}if(left===0)answer(-1);}
function answer(i){const elapsed=Math.max(0,Math.floor(performance.now()-launch)),ret=core.song_submit(core.song_current_player(),i,elapsed);if(ret<0)return;const actual=core.song_reveal(),id=core.song_current_id();halt();$('clipState').textContent='播放已停止';scoreboard();Array.from($('answers').children).forEach((b,n)=>{b.disabled=true;b.classList.add(n===actual?'correct':n===i?'wrong':'dim');if(n===actual)b.append(text('span','正确答案','pill'));else if(n===i)b.append(text('span','你的选择','pill'))});$('verdict').textContent=ret>0?'正确！ +1 题':'未答对 · 0 分';$('reveal').textContent='歌名：'+core.song_title(id)+' · 歌手：'+core.song_artist(id)+' · 曲风：'+core.song_genre(id);show('feedback',true);show('next',true);$('next').focus?.();}
function start(reuse=false){halt();if(!reuse){config={starter:0,players:Number($('players').value),rounds:Number($('rounds').value),level:Number($('level').value),artist:$('filterArtist').value,genre:$('filterGenre').value,cat:$('filterCat').value};names=[$('name1').value.trim()||'玩家一',$('name2').value.trim()||'玩家二'];}const r=core.song_start(config.players,config.rounds,config.level,config.artist,config.genre,config.cat,Math.floor(Math.random()*65521));if(r!==0){$('gameNotice').textContent='匹配歌曲不足，请降低题量或放宽筛选。';return;}if(reuse&&config.players===2)config.starter=1-config.starter;core.song_set_starter(config.starter);show('setup',false);show('game',true);render();}
$('saveTrack').disabled=false;$('saveTrack').onclick=save;$('cancelEdit').onclick=resetForm;
$('addCat').onclick=()=>{const r=core.song_add_category($('catName').value.trim());$('catNotice').textContent=r===0?'类目已添加。':'类目不能为空或重复。';if(r===0){$('catName').value='';renderLibrary();}};
$('renameCat').onclick=()=>{const r=core.song_rename_category($('editCat').value,$('catNew').value.trim());$('catNotice').textContent=r===0?'类目已重命名。':'不能重命名未分类或使用现有名称。';if(r===0)renderLibrary();};
$('removeCat').onclick=()=>{if(confirm('删除类目并将归属歌曲移到未分类？')){const r=core.song_remove_category($('editCat').value);$('catNotice').textContent=r===0?'类目已删除。':'不能删除未分类。';if(r===0)renderLibrary();}};
for(const id of ['filterArtist','filterGenre','filterCat','players','rounds','level'])$(id).onchange=updatePool;
$('catalogSearch').oninput=()=>renderTracks();$('catalogSort').onchange=()=>renderTracks();
$('start').onclick=()=>start();$('ready').onclick=ready;$('next').onclick=()=>{if(core.song_advance()===0)render();};$('exit').onclick=()=>{if(confirm('退出本局？歌单会保留到当前页面关闭。'))home();};$('back').onclick=home;$('again').onclick=()=>start(true);
document.addEventListener('keydown',e=>{if(core.song_phase()===2&&!$('game').hidden&&/^[1-4]$/.test(e.key)&&Number(e.key)<=core.song_option_count()){e.preventDefault();answer(Number(e.key)-1);}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden||$('game').hidden)return;if(starting){halt();$('audioNotice').textContent='返回页面后请重新点击播放。';$('ready').disabled=false;}else if(core.song_phase()===2)stopClip();});
window.addEventListener('pagehide',halt);
renderLibrary();
