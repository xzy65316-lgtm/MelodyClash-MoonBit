// Metadata only: no filesystem path, filename, audio data, nickname or match result.
const schema='melody-clash-local-catalog-v1';
function label(value,max){
 if(typeof value!=='string')throw Error('字段必须为文字');
 const normalized=value.trim();if(!normalized||normalized.length>max)throw Error('字段为空或太长');
 return normalized;
}
export function cleanManifest(value){
 if(!value||value.schema!==schema||!Array.isArray(value.tracks)||!Array.isArray(value.categories))throw Error('无法识别歌单备份格式');
 if(value.tracks.length>200||value.categories.length>50)throw Error('备份条数超出限制');
 const categories=[...new Set(['未分类',...value.categories.map(x=>label(x,50))])];if(categories.length>50)throw Error('类目数量超出限制');
 const seen=new Set(),tracks=[];
 for(const row of value.tracks){
  if(!row||typeof row!=='object')throw Error('歌曲记录无效');
  const track={title:label(row.title,80),artist:label(row.artist,80),genre:label(row.genre,50),category:label(row.category,50)};
  const key=track.title.toLowerCase();if(seen.has(key))throw Error('备份含重复歌名');
  if(!categories.includes(track.category))throw Error('备份含未知类目');
  seen.add(key);tracks.push(track);
 }
 return {schema,categories,tracks};
}
export function serializeManifest(categories,tracks){return JSON.stringify(cleanManifest({schema,categories,tracks}),null,2);}
export function parseManifest(json){if(typeof json!=='string'||json.length>131072)throw Error('备份文件太大');return cleanManifest(JSON.parse(json));}
