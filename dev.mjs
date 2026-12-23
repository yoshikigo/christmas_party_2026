import fs from 'node:fs'
import http from 'node:http'
import worker from './dist/server/index.js'
let db=new Map()
let BUCKET={get:async k=>db.has(k)?{json:()=>JSON.parse(db.get(k)),etag:db.get(k)}:null,put:async(k,v,o)=>{if(o?.onlyIf?.etagMatches&&db.get(k)!==o.onlyIf.etagMatches)return null;db.set(k,v);return {}}}
http.createServer(async(req,res)=>{if(/^\/videos\/game[1-5]\.mp4$/.test(req.url)&&fs.existsSync('dist/client'+req.url)){
let file='dist/client'+req.url,size=fs.statSync(file).size,match=/bytes=(\d+)-(\d*)/.exec(req.headers.range||''),start=match?Number(match[1]):0,end=match&&match[2]?Math.min(size-1,Number(match[2])):size-1
res.writeHead(match?206:200,{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':end-start+1,...(match?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
fs.createReadStream(file,{start,end}).pipe(res);return}
let b='';for await(let c of req)b+=c;let r=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,body:b||undefined}),{BUCKET});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}).listen(Number(process.env.PORT)||3000,'0.0.0.0')
