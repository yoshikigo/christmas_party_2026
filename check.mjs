import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from './dist/server/index.js'
let db=new Map(),BUCKET={get:async k=>db.has(k)?{json:()=>JSON.parse(db.get(k)),etag:db.get(k)}:null,put:async(k,v,o)=>{if(o?.onlyIf?.etagMatches&&db.get(k)!==o.onlyIf.etagMatches)return null;db.set(k,v);return {}}}
let call=async(action,d={})=>(await worker.fetch(new Request('https://test/vote',{method:'POST',body:JSON.stringify({action,room:'a'.repeat(32),...d})}),{BUCKET})).json()
assert.ok((await call('create',{key:'xyz',gifts:[1,2,3],codes:Array.from({length:18},(_,i)=>i)})).ok)
let ballot={code:1,choices:[0,1,2]};assert.ok((await call('cast',ballot)).ok);assert.ok((await call('cast',ballot)).error);assert.ok((await call('close',{key:'xyz'})).ballots);assert.ok((await call('cast',{...ballot,code:2})).error)
let code=fs.readFileSync('game.js','utf8').split('if(room)ballot()')[0]
new Function('assert','document','location','localStorage','BroadcastChannel','setInterval',code+`
for(let i of seq)assert.equal(A(3,j=>members(4,j)).flat().filter(n=>n===i).length,2)
R().v.forEach((v,i)=>v[0]=[10,10,8,5,2,1][i]);assert.equal(rank(0,0,2),3)
g=2;R().v[0]=[5,5,0,0,1];R().bonus=0;R().done=true;assert.equal(score(g,R(),0),0);assert.equal(totals()[0].pts,1)
g=4;R().pairs=A(6,i=>[members()[i*2],members()[i*2+1],i+1]);R().done=true;assert.equal(totals().reduce((t,p)=>t+p.pts,0),24)
for(g=0;g<5;g++){for(r=0;r<3;r++){for(let v of [round,groups,intro,movie,market,finale])for(let a of [true,false])assert.ok(v(a).length)}}
`)(assert,{querySelector:()=>null},{search:'',hash:''},{getItem:()=>null},class{},()=>{})
console.log('tests passed')

for(let g=0;g<5;g++){let expected=["https://www.instagram.com/share/HZuEz9QlT", "https://www.instagram.com/share/EMXy-cqJB", "https://www.instagram.com/share/H_i3FzwAo", "https://www.instagram.com/share/DaKwemNLO", "https://www.instagram.com/share/GuFB74GKc"][g];new Function('assert','document','location','localStorage','BroadcastChannel','setInterval','expected','index',code+"g=index;clips[g]={src:'blob:test'};assert.ok(intro().includes('blob:test')&&movie(true).includes('blob:test'));for(let html of [intro(),movie(true),round()])assert.ok(html.includes('href=\"'+expected+'\"'));")(assert,{querySelector:()=>null},{search:'',hash:''},{getItem:()=>null},class{},()=>{},expected,g)}let dialog={showModal(){}},played=false,trial={play(){played=true;return Promise.resolve()}}
new Function('assert','document','location','localStorage','BroadcastChannel','setInterval',code+`
assert.ok(home().includes('示範影片'))
for(g=0;g<5;g++){clips[g]={src:'blob:demo'+g,name:'test.mp4'};filmManager();assert.ok(dlg.innerHTML.includes('previewClip('+g+')'));previewClip(g);assert.ok(dlg.innerHTML.includes('blob:demo'+g));assert.ok(intro().includes('播放影片'))}
`)(assert,{querySelector:s=>s==='dialog'?dialog:s==='#trial'?trial:null},{search:'',hash:''},{getItem:()=>null},class{},()=>{})
assert.ok(played)
