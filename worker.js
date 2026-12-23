export default {async fetch(req,{BUCKET,ASSETS}){
let url=new URL(req.url)
if(url.pathname.startsWith('/videos/'))return ASSETS?ASSETS.fetch(req):new Response('Video unavailable',{status:404})
if(url.pathname==='/stage.webp')return new Response(Uint8Array.from(atob(art),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=3600'}})
if(url.pathname!='/vote')return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer'}})
const send=o=>Response.json(o,{headers:{'Cache-Control':'no-store'}})
if(req.method!=='POST'||Number(req.headers.get('content-length'))>3500000)return send({error:'請檢查投票資料大小'})
let {room,key,action,gifts,codes,code,choices}=await req.json()
if(!/^[a-f0-9]{32}$/.test(room))return send({error:'無效連結'})
let id='party/'+room
for(let i=0;i<8;i++){
let obj=await BUCKET.get(id),s=await obj?.json()
if(!s){
if(action!=='create'||!key||codes.length!==18||gifts.length<3)return send({error:'找不到這場投票'})
if(!await BUCKET.put(id,JSON.stringify({key,codes,ballots:{},open:true}),{onlyIf:{etagDoesNotMatch:'*'}}))continue
await BUCKET.put(id+'/gifts',JSON.stringify(gifts));return send({ok:true})
}
let host=key===s.key
if(action==='status'&&host)return send({ballots:s.ballots,open:s.open})
if(action==='close'&&host)s.open=false
else {
if(!s.open)return send({error:'投票已截止'})
let list=await (await BUCKET.get(id+'/gifts')).json()
if(action==='read')return send({gifts:list})
if(action!=='cast'||!s.codes.includes(code))return send({error:'請確認個人投票碼'})
if(s.ballots[code])return send({error:'這組投票碼已使用'})
if(!Array.isArray(choices)||choices.length!==3||new Set(choices).size!==3||choices.some(n=>!Number.isInteger(n)||n<0||n>=list.length))return send({error:'請選三份不同禮物'})
s.ballots[code]=choices
}
if(await BUCKET.put(id,JSON.stringify(s),{onlyIf:{etagMatches:obj.etag}}))return send(host?{ballots:s.ballots,open:s.open}:{ok:true})
}return send({error:'同時投票人數較多，請再試一次'})
}}
