// Distribution integrity checks: demo embeds exact compiled MoonBit module,
// offline game has no network or embedded audio assets, fallback remains silent.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const main=fs.readFileSync('dist/index.html','utf8');
const old=fs.readFileSync('dist/text-mode.html','utf8');
const core=fs.readFileSync('web/core.mjs','utf8');
const manifest=fs.readFileSync('web/catalog-manifest.mjs','utf8');
const data=main.match(/import \* as core from 'data:text\/javascript;base64,([^']+)'/);
assert.ok(data,'compiled core missing from demo');
assert.equal(Buffer.from(data[1],'base64').toString(),core);
const m=main.match(/from 'data:text\/javascript;base64,([^']+)'/g);
assert.equal(m.length,2);
assert.ok(m.some(x=>Buffer.from(x.match(/base64,([^']+)/)[1],'base64').toString()===manifest));
assert.ok(main.includes("connect-src 'none'")&&main.includes('media-src blob:'));
assert.ok(old.includes("connect-src 'none'")&&old.includes("media-src 'none'"));
assert.ok(!/<(?:audio|video)\b|data:audio\/|data:video\//i.test(main+'\n'+old),'embedded audio/video');
assert.ok(!/<(?:script|link|img)\b[^>]*(?:src|href)=["']https?:\/\//i.test(main+'\n'+old),'external assets');
function visit(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.name==='.git'||entry.name==='_build')continue;
  const f=path.join(dir,entry.name);
  if(entry.isDirectory())visit(f);
  else assert.ok(!/\.(?:wav|mp3|m4a|ogg|flac|aac|opus|aiff|mp4)$/i.test(f),'media asset: '+f);
 }
}
visit('.');
console.log('PASS: exact embedded compiler module, exact manifest module, offline/media CSP, silent fallback, no packaged media/external assets');
