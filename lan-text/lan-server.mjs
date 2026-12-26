// Single local room. MoonBit is authoritative for turns, question data,
// answer validation, scores, rounds and winner. No external dependencies.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import * as core from './web/core.mjs';
const host=process.env.HOST||'127.0.0.1';
const port=Number(process.env.PORT||8080);
let pin=process.env.ROOM_PIN||String(crypto.randomInt(100000,1000000));
const rounds=5,ms=15000;
if(!/^\d{6}$/.test(pin))throw new Error('ROOM_PIN must be six digits');
const players=[];
let started=false,deadline=0;
const ui=fs.readFileSync(new URL('./web/lan.html',import.meta.url),'utf8');
function reply(res,status,body,type='application/json;charset=utf-8'){
 res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});
 res.end(type.startsWith('application/json')?JSON.stringify(body):body);
}
function start(){
 if(core.start_match(2,rounds,-1,ms,crypto.randomInt(65521))!==0)throw Error('Match start failed');
 started=true;deadline=0;
}
function tick(){
 if(started&&core.phase()===2&&performance.now()>=deadline)core.submit(core.current_player(),-1,ms);
}
function state(viewer){
 tick();const p=started?core.phase():0,turn=started&&p!==4?core.current_player():-1;
 const permitted=(p===2&&turn===viewer)||p===3;
 return {you:viewer,names:players.map(x=>x.name),phase:p,turn,round:started?Math.min(rounds,core.current_round()):1,rounds,
  remaining:p===2?Math.max(0,Math.ceil(deadline-performance.now())):ms,
  scores:players.map((_,i)=>started?core.score(i):0),counts:players.map((_,i)=>started?core.correct_count(i):0),
  done:players.map((_,i)=>started?core.done_count(i):0),question:permitted?core.question_text():'',
  choices:permitted?[0,1,2,3].map(i=>core.choice_text(i)):[],
  answer:p===3?core.correct_choice():-1,reason:p===3?core.explanation():'',points:p===3?core.last_points():0,
  winner:p===4?core.winner():-2};
}
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  if(req.method==='GET'&&url.pathname==='/')return reply(res,200,ui,'text/html;charset=utf-8');
  if(!url.pathname.startsWith('/api/')||req.method!=='POST')return reply(res,404,{error:'Not found'});
  // Require JSON; cross-origin web pages cannot use this API without CORS preflight.
  if(!String(req.headers['content-type']).startsWith('application/json'))return reply(res,415,{error:'Expected JSON'});
  let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>4096)return reply(res,413,{error:'Too large'});}
  let b;try{b=JSON.parse(raw||'{}');if(!b||typeof b!=='object')throw Error()}catch{return reply(res,400,{error:'Invalid JSON'})}
  if(url.pathname==='/api/join'){
   if(b.pin!==pin)return reply(res,403,{error:'房间 PIN 码错误'});
   if(players.length>=2)return reply(res,409,{error:'房间已满；已有玩家请恢复连接'});
   const name=String(b.name||'玩家').trim().slice(0,16)||'玩家';
   const token=crypto.randomBytes(24).toString('base64url');
   players.push({name,token});
   if(players.length===2)start();
   return reply(res,200,{token,state:state(players.length-1)});
  }
  const viewer=players.findIndex(x=>x.token===b.token);
  if(viewer<0)return reply(res,403,{error:'恢复码无效，先加入房间'});
  tick();
  if(url.pathname==='/api/state')return reply(res,200,state(viewer));
  if(url.pathname==='/api/close'){
   if(viewer!==0)return reply(res,403,{error:'只有房主可以结束房间'});
   started=false;deadline=0;players.length=0;
   let fresh=String(crypto.randomInt(100000,1000000));while(fresh===pin)fresh=String(crypto.randomInt(100000,1000000));pin=fresh;
   console.log('New room PIN: '+pin);
   return reply(res,200,{closed:true});
  }
  if(!started)return reply(res,409,{error:'等待好友加入'});
  if(url.pathname==='/api/restart'){
   if(viewer!==0||core.phase()!==4)return reply(res,409,{error:'仅房主可在结算后重玩'});
   start();return reply(res,200,state(viewer));
  }
  if(viewer!==core.current_player())return reply(res,409,{error:'还没轮到你'});
  if(url.pathname==='/api/ready'){
   if(core.ready(viewer)!==0)return reply(res,409,{error:'现在不能开始'});
   deadline=performance.now()+ms;
  }else if(url.pathname==='/api/answer'){
   if(!Number.isInteger(b.choice)||b.choice<0||b.choice>3)return reply(res,400,{error:'选项无效'});
   if(core.submit(viewer,b.choice,Math.max(0,Math.floor(ms-(deadline-performance.now()))))<0)return reply(res,409,{error:'答题已结束'});
  }else if(url.pathname==='/api/next'){
   if(core.advance()!==0)return reply(res,409,{error:'不能跳题'});
  }else return reply(res,404,{error:'Not found'});
  return reply(res,200,state(viewer));
 }catch(e){console.error(e.message);if(!res.headersSent)reply(res,500,{error:'Server error'});}
});
server.listen(port,host,()=>console.log('Melody Clash LAN http://'+host+':'+port+' | Room PIN: '+pin));
