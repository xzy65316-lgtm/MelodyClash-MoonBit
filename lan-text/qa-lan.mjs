import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const port=18743, pin='652981';
const child=spawn(process.execPath,['lan-server.mjs'],{env:{...process.env,PORT:String(port),HOST:'127.0.0.1',ROOM_PIN:pin},stdio:['ignore','pipe','inherit']});
try {
 await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('exit',code=>reject(new Error('server exited '+code)));setTimeout(()=>reject(new Error('timeout')),5000).unref()});
 const base='http://127.0.0.1:'+port;
 const html=await (await fetch(base)).text();assert.match(html,/好友联机知识赛/);
 async function request(path,body,code=200){const r=await fetch(base+'/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(r.status,code);return r.json();}
 await request('join',{pin:'000000',name:'拒绝'},403);
 // Two independent browser-shaped clients: run exact delivered page's script
 // in separate VM/DOM and storage contexts against the actual local HTTP server.
 const script=html.match(/<script>([\s\S]+?)<\/script>/)[1];
 class El{constructor(){this.hidden=false;this.textContent='';this.value='';this.children=[];this.disabled=false;}append(...c){this.children.push(...c)}replaceChildren(...c){this.children=c}}
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 function browser(storage=new Map()){
  const els=new Map(ids.map(x=>[x,new El()]));let online=true;
  const ctx=vm.createContext({fetch:(path,opt)=>online?fetch(base+path,opt):Promise.reject(new Error('offline')),
   sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
   document:{getElementById:id=>els.get(id),createElement:()=>new El()},setInterval:()=>1,confirm:()=>true,console});
  vm.runInContext(script,ctx);return {storage,ctx,offline:()=>{online=false},online:()=>{online=true},el:id=>els.get(id),poll:()=>vm.runInContext('poll()',ctx),token:()=>storage.get('mc-lan-token-v1')};
 }
 async function join(b,name){b.el('pin').value=pin;b.el('name').value=name;await b.el('joinBtn').onclick();assert.ok(b.token());}
 let a=browser(),b=browser();await join(a,'甲');await join(b,'乙');assert.notEqual(a.token(),b.token());await a.poll();
 const ta=a.token(),tb=b.token();
 await request('join',{pin,name:'额外'},409);
 await request('ready',{token:tb},409);
 await request('state',{token:'wrong'},403);
 // Client A disconnects and reloads from existing session storage.
 a=browser(a.storage);await new Promise(r=>setTimeout(r,50));await a.poll();assert.equal(a.token(),ta);assert.match(a.el('message').textContent,/轮到你/);
 for(let n=0;n<10;n++){
  const p=n%2, active=p===0?a:b, other=p===0?b:a;
  await active.poll();await active.el('action').onclick();
  assert.equal(active.el('choices').children.length,4);
  await other.poll();assert.equal(other.el('choices').children.length,0);
  if(n===0){active.offline();await active.poll();assert.match(active.el('error').textContent,/连接中断/);assert.equal(active.token(),ta);active.online();await active.poll();assert.equal(active.el('error').textContent,'');assert.equal(active.el('choices').children.length,4);}
  if(n===1){
   // Simulate losing the browser context and manually recovering in a fresh one.
   b=browser();b.el('restore').value=tb;await b.el('restoreBtn').onclick();assert.equal(b.token(),tb);assert.equal(b.el('choices').children.length,4);
  }
  const current=p===0?a:b;
  await current.el('choices').children[0].onclick();assert.ok(current.el('reason').textContent);
  await request('answer',{token:p===0?ta:tb,choice:1},409);
  await current.el('action').onclick();
 }
 await a.poll();await b.poll();let end=await request('state',{token:tb});assert.deepEqual(end.done,[5,5]);assert.deepEqual(end.scores,end.counts.map(x=>x*100));assert.equal(end.winner,end.counts[0]===end.counts[1]?-1:end.counts[0]>end.counts[1]?0:1);assert.match(b.el('score').children[0].textContent,/题正确/);assert.match(b.el('message').textContent,/获胜|平局/);
 await request('restart',{token:tb},409);await a.el('action').onclick();assert.equal((await request('state',{token:tb})).phase,1);
 await request('close',{token:tb},403);
 const nextPin=new Promise((resolve,reject)=>{child.stdout.on('data',chunk=>{const m=String(chunk).match(/New room PIN: (\d{6})/);if(m)resolve(m[1]);});setTimeout(()=>reject(new Error('new PIN missing')),3000).unref()});
 await a.el('closeRoom').onclick();const rotated=await nextPin;assert.notEqual(rotated,pin);
 assert.equal(a.el('join').hidden,false);await b.poll();assert.equal(b.el('join').hidden,false);
 await request('state',{token:ta},403);await request('state',{token:tb},403);await request('join',{pin,name:'old pin'},403);
 const newHost=await request('join',{pin:rotated,name:'新玩家1'});const newGuest=await request('join',{pin:rotated,name:'新玩家2'});
 assert.notEqual(newHost.token,ta);assert.equal(newGuest.state.phase,1);assert.deepEqual(newGuest.state.scores,[0,0]);

 console.log('PASS: actual local HTTP server + two independent browser-shaped VM clients; PIN, both joins, auth, turn control, private question until reveal, temporary network loss recovery, refresh rejoin, manual token rejoin, answer lock, 5 rounds each, settlement, replay, host-only room close, rotated PIN and fresh seats');
}finally{child.kill()}
