const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),A=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),map=(n,f)=>A(n,f).join(''),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),B=(t,c,k='',off=false)=>'<button class="'+k+'" onclick="'+c+'" '+(off?'disabled':'')+'>'+t+'</button>',G=(t,c,off)=>B(t,c,'gold',off),row=s=>'<div class="row">'+s+'</div>',grid=s=>'<div class="grid">'+s+'</div>',panel=s=>'<div class="panel">'+s+'</div>',nav=s=>'<nav>'+s+'</nav>',H=(a,b)=>'<div class="meta">'+a+'</div><h1>'+b+'</h1>',icons={play:'M6 4L20 12 6 20Z',people:'M2 21v-2q0-5 7-5t7 5v2M9 3a4 4 0 1 0 .01 0M16 3q7 4 0 8M18 14q5 1 4 7',book:'M12 6q-6-4-10-2v15q5-2 10 2 5-4 10-2V4q-4-2-10 2v15',tv:'M2 4H22V17H2ZM12 17V21M7 21H17',full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15'}
function icon(k,n=22){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="'+icons[k]+'"/></svg>'}
function logo(){
let d={S:'M63 16C37 -3 2 14 12 36C19 52 62 44 64 68C67 96 26 102 7 83',A:'M6 93L31 12Q37 1 43 12L69 93M16 74H57',N:'M7 93V9L66 92V8',T:'M2 10H72M37 11V94',"'":'M8 7L3 23',C:'M66 18C40 -5 5 13 6 54S44 106 68 81',H:'M7 7V94M66 7V94M9 50H65',O:'M37 7C-5 7 -6 94 37 94C79 94 79 7 37 7Z'}
return '<svg class="logo" viewBox="-25 -24 590 316" aria-label="Santa’s Chaos"><defs><linearGradient id="cream" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#ffeab5"/></linearGradient><linearGradient id="yellow" x2="0" y2="1"><stop stop-color="#fff08b"/><stop offset="1" stop-color="#ffb30b"/></linearGradient></defs><g transform="rotate(-5 270 130)" stroke-linecap="round" stroke-linejoin="round" fill="none">'+["SANTA'S","CHAOS"].map((word,j)=>[ [13,49,'#78031d'],[8,44,'#ab1921'],[5,36,j?'#ee7604':'#edaf60'],[0,29,j?'url(#yellow)':'url(#cream)'] ].map(([y,w,col])=>'<g transform="translate('+(j?7:4)+' '+((j?139:0)+y)+') scale('+(j?1.19:0.98)+' '+(j?1.17:1)+')" stroke="'+col+'" stroke-width="'+w+'">'+[...word].map((c,i)=>'<path transform="translate('+(i*92- (i==6?64:0))+' '+([7,0,-3,0,4,2,11][i])+') rotate('+[-7,-4,1,3,7,9,8][i]+' 37 50)" d="'+d[c]+'"/>').join('')+'</g>').join('')).join('')+'</g></svg>'}
const games=['Blind Makeover','Break Free!','Ocean Turf War','Peek & Seek','Call of the Wild'],cn=['蒙眼貼五官','逃出黃金繩圈','海洋爭奪戰','棉花棒投瓶','動物找同伴'],faces=Array.from('🎅🦌⛄🐧🐻🦊🐰🐶🐱🐼🐯🐵🐨🐣🦁🐸🐹🐷'),tv=location.hash==='#screen',room=new URLSearchParams(location.search).get('party'),chan=new BroadcastChannel('santa-26'),seq=A(18),id=()=>crypto.randomUUID().replaceAll('-','')
function shuffle(){let a=seq.slice();for(let i=17;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fresh(){return {names:seq.map(i=>'玩家 '+String(i+1).padStart(2,'0')),pics:faces.slice(),orders:A(5,shuffle),gifts:[],votes:{},rounds:A(5,()=>A(3,()=>({v:A(6,()=>[0,0,0,0,0]),bonus:-1,out:[],pairs:A(6,()=>[-1,-1,0]),done:false}))),tie:seq.slice(),page:'home',g:0,r:0,reveal:0,sales:[],batch:0}}
let s=JSON.parse(localStorage.getItem('chaos26')||'null')||fresh(),page='home',g=s.g,r=s.r,muted=false,screenWin,clock=0,end=0,last=-1,music=false,ac,track,interval,video=0,playing=false,started=0,scene=-1,publicHTML='',drawn=-1
const R=()=>s.rounds[g][r],name=i=>esc(s.names[i]),face=i=>s.pics[i].startsWith('data:image/')?'<img class="face" src="'+s.pics[i]+'">':'<span class="face">'+esc(s.pics[i])+'</span>',person=i=>face(i)+' '+name(i),options=(arr,val,label=name)=>arr.map(i=>'<option value="'+i+'" '+(i==val?'selected':'')+'>'+label(i)+'</option>').join(''),sel=(opts,code)=>'<select onchange="'+code+'">'+opts+'</select>'
function save(){if(tv||room)return;s.g=g;s.r=r;if(page!=='home'&&!(page==='setup'&&s.page!=='home'))s.page=page;try{localStorage.setItem('chaos26',JSON.stringify(s))}catch{toast('儲存空間不足，請減少照片')}}
function toast(msg){let e=document.createElement('div');e.className='notice';e.textContent=msg;document.body.append(e);setTimeout(()=>e.remove(),3500)}
function modal(html){dlg.innerHTML=html+nav(B('關閉','dlg.close()','green'));dlg.showModal()}
function bar(){let tool=(k,t,c)=>'<button aria-label="'+t+'" title="'+t+'" onclick="'+c+'">'+icon(k)+'</button>'
$('#bar').innerHTML=(page!='home'&&!tv&&!room?'<button id="home" class="glass" onclick="go(\'home\')">回大廳</button>':'')+'<div class="tools">'+(tv||room?'':tool(muted?'mute':'sound',muted?'開啟音效':'關閉音效','sound()')+tool('tv','開啟電視投影','project()'))+tool('full','全螢幕','full()')+'</div>'}
function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('請使用瀏覽器的全螢幕功能'))}
function project(){screenWin=window.open(location.pathname+'#screen','santaTV','popup,width=1200,height=675');toast(screenWin?'請將新視窗移至延伸顯示的電視，再按全螢幕':'請允許開啟彈出式視窗')}
function send(){if(!tv&&!room)chan.postMessage({html:publicHTML,home:page==='home',g,clock,end,video,playing,started})}
chan.onmessage=({data:d})=>{if(room)return;if(!tv){if(d==='ready'){send();syncClip()}return}if(d.clip)return followClip(d);if(!d.html)return;document.body.className=d.home?'home':'';if(publicHTML!==d.html){publicHTML=d.html;main.innerHTML=d.html;scrollTo(0,0);scene=-1}g=d.g;clock=d.clock;end=d.end;video=d.video;playing=d.playing;started=d.started;bar();tick()}
function home(a=false){return '<div class="hero">'+logo()+'<div class="tag">LET THE MADNESS BEGIN!</div>'+(a?'':G(icon('play',26)+(s.page==='home'||s.page==='setup'?'開始派對':'繼續派對'),"go(s.page==='home'?'setup':s.page)").replace('class="gold"','class="gold start"')+'<div class="links">'+B(icon('people')+' 玩家設定',"go('setup')")+'<i></i>'+B(icon('play',18)+' 示範影片','filmManager()')+'<i></i>'+B(icon('book')+' 遊戲規則','rules()')+'</div>')+'</div>'}
function rules(){modal('<h2>聖誕派對規則</h2><p>18 人個人賽，每關 3 局。注意安全、控制音量，開心玩最重要！請先安排記分、計時與攝影助手。</p>'+games.map((x,i)=>'<details class="list"><summary>'+x+' · '+cn[i]+'</summary>'+lessons[i].map(v=>v[1]).join('<br>')+'</details>').join('')+'<p>前四關依名次獲得 6、5、4、3、2、1 隻 Santa。並列同獎，後續跳號。第三關三局合計一次，最後一關每局獎勵減半。</p>總數相同先比較獲得 6 隻的第一名次數，再由猜拳決定。'+nav(B('重設整場派對','resetAll()')))}
async function resetAll(){if(confirm('確定清除這台裝置的所有派對紀錄？')){if(s.open)try{await api('close')}catch{return alert('請先連線關閉投票')}s=fresh();g=r=0;dlg.close();go('home')}}
function setup(){return H('PARTY SETUP','玩家設定')+'點頭像換角色或上傳照片，輸入 18 位玩家的名字。'+panel(grid(seq.map(i=>'<div class="person">'+B(face(i),'avatar('+i+')','tiny')+'<input aria-label="玩家 '+(i+1)+'" maxlength="14" value="'+name(i)+'" onchange="s.names['+i+']=this.value.trim();save()"></div>').join('')))+nav(B('匯入影片','filmManager()')+B('派對規則','rules()')+G(s.page==='setup'?'準備禮物投票':'儲存並繼續',"if(s.names.every(Boolean)&&new Set(s.names).size===18)go(s.page==='setup'?'gifts':s.page);else alert('請填寫 18 個不重複的名字')"))}
function avatar(i){modal('<h2>'+name(i)+'</h2>'+row(faces.map((f,j)=>B(f,'s.pics['+i+']=faces['+j+'];dlg.close();render()')).join(''))+'<p>或上傳大頭照</p><input type=file accept="image/*" onchange="photo(this,'+i+',false)">')}
async function photo(el,i,gift){if(!el.files[0])return;let im=await createImageBitmap(el.files[0]),c=document.createElement('canvas'),n=gift?300:144;c.width=c.height=n;let ctx=c.getContext('2d'),k=gift?Math.min(n/im.width,n/im.height):Math.max(n/im.width,n/im.height);ctx.fillStyle='white';ctx.fillRect(0,0,n,n);ctx.drawImage(im,(n-im.width*k)/2,(n-im.height*k)/2,im.width*k,im.height*k);let url=c.toDataURL('image/jpeg',.72);if(gift)s.gifts[i].pic=url;else s.pics[i]=url;dlg.close();render()}
const gift=(x,i)=>'<div>'+(x.pic?'<img class="pic" src="'+esc(x.pic)+'">':'🎁')+'<br>'+(i+1)+'. '+esc(x.title)+'</div>',url=()=>location.origin+'/?party='+s.room
async function api(action,extra={}){let res=await fetch('/vote',{method:'POST',body:JSON.stringify({action,room:room||s.room,key:room?undefined:s.key,...extra})});if(!res.ok)throw Error('無法連線，請稍後再試');let d=await res.json();if(d.error)throw Error(d.error);return d}
function qr(){let q=new QR(7,1);q.addData(url());q.make();let c=document.createElement('canvas');c.width=c.height=(q.moduleCount+8)*6;let t=c.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,c.width,c.height);t.fillStyle='#111';q.modules.forEach((a,i)=>a.forEach((v,j)=>{if(v)t.fillRect((j+4)*6,(i+4)*6,6,6)}));return '<img style="width:min(34vh,70vw)" src="'+c.toDataURL()+'">'}
function gifts(){return H('CHRISTMAS MARKET','禮物人氣投票')+(s.room?'<p>每人選 3 份不同禮物。投票碼請私下交給本人。</p>'+(s.open?qr()+row(B('複製連結','navigator.clipboard.writeText(url()).then(()=>toast(\'已複製\'))')+B('在筆電投票',"window.open(url(),'_blank')")+B('截止投票','closePoll()')):'投票已截止')+panel('<h2 id="count">'+Object.keys(s.votes).length+' / 18 人已投票</h2>'+grid(seq.map(i=>'<div>'+name(i)+'　'+s.codes[i]+' <b id="v'+i+'">'+(s.votes[s.codes[i]]?'✓':'')+'</b></div>').join('')))+nav(G('前往遊戲','go("intro")'.replaceAll('"',"'"),s.open)):panel('<p>至少新增 3 份禮物，再開放掃碼投票。每人有 3 票。</p>'+grid(s.gifts.map((x,i)=>'<div class="tile">'+gift(x,i)+'<input type="file" accept="image/*" onchange="photo(this,'+i+',true)">'+B('移除','s.gifts.splice('+i+',1);render()','tiny')+'</div>').join(''))+'<br>'+row('<input id="gift" placeholder="禮物名稱" maxlength="32" onkeydown="if(event.key===\'Enter\')addGift()">'+B('新增禮物','addGift()','green')))+nav(B('略過投票',"go('intro')")+G('開放投票','openPoll(this)',s.gifts.length<3)))}
function addGift(){let v=$('#gift').value.trim();if(!v)return;s.gifts.push({title:v});render();$('#gift').focus()}
async function openPoll(b){b.disabled=true;let codes=[];while(codes.length<18){let v=String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000);if(!codes.includes(v))codes.push(v)}
s.room=id();s.key=id();try{await api('create',{codes,gifts:s.gifts});s.codes=codes;s.open=true;render()}catch(e){s.room=null;alert(e.message);b.disabled=false}}
async function closePoll(){if(!confirm('確定截止投票？'))return;try{let d=await api('close');s.votes=d.ballots;s.open=false;render()}catch(e){alert(e.message)}}
setInterval(async()=>{if(!tv&&!room&&s.open&&page==='gifts'){try{let d=await api('status');if(!s.open||!$('#count'))return;s.votes=d.ballots;save();$('#count').textContent=Object.keys(s.votes).length+' / 18 人已投票';s.codes.forEach((c,i)=>$('#v'+i).textContent=s.votes[c]?'✓':'')}catch{$('#count')&&($('#count').textContent='連線中斷，正在重試')}}},4000)
let picked=[],items=[]
async function ballot(){try{items=(await api('read')).gifts;main.innerHTML=H("SANTA’S CHAOS","禮物人氣投票")+'選出最想收到的 3 份禮物'+panel('<input id="code" inputmode="numeric" maxlength="6" placeholder="個人六位數投票碼"><p id="chosen"></p>'+grid(items.map((x,i)=>B(gift(x,i),'pick('+i+',this)')).join(''))+nav(G('送出 3 票','cast(this)')))}catch(e){main.textContent=e.message}}
function pick(i,b){if(picked.includes(i))picked=picked.filter(n=>n!==i);else if(picked.length<3)picked.push(i);else return toast('最多選 3 份');b.classList.toggle('green',picked.includes(i));$('#chosen').textContent='已選 '+picked.length+' / 3'}
async function cast(b){b.disabled=true;try{await api('cast',{code:$('#code').value.trim(),choices:picked});main.innerHTML=H('MERRY CHRISTMAS','投票成功！')+B('下一位投票','location.reload()')}catch(e){alert(e.message);b.disabled=false}}
const lessons=[
[['準備同一個角色','每局 6 人，同選聖誕老人或麋鹿。將口罩貼在瓦楞板上。'],['戴上面板','五官剪紙排在桌上。戴好面板，看不到自己的作品。'],['摸索五官','限時 2 分鐘，逐一拿起眼睛、鼻子和嘴巴。'],['貼出表情','貼到空白臉上。全員完成或時間到就停手。'],['閉眼低頭，開始投票','12 位評審各投 3 件不同作品，工作人員統計舉手票。'],['最高票獲勝','依票數由高到低得 6 至 1 隻 Santa，並列同獎、後續跳號。']],
[['六人圍圈','金繩圍在腰外，雙手保持在繩子上方。中央放一顆金球。'],['隨音樂起舞','音樂隨機播放 15 至 30 秒，跟著節奏繞圈。'],['音樂停，逃出繩圈','最後脫離的人淘汰。同時脫離則重玩這一回合。'],['把握金球機會','還沒完全離圈就能拿球，離開後不得回頭。每局只放一顆。'],['金球免淘汰','拿球者本回合安全，額外得 1 隻 Santa，改淘汰倒數第二位。'],['留到最後','每回合少一人，最後存活者得 6 隻，最早淘汰者得 1 隻。']],
[['抽籤分成六隊','每隊 3 人，三局固定。六座魚塘圍一圈，海洋生物放中央。'],['搧進魚塘','每人一把扇子，4 分鐘內搧進自家魚塘，碰線就算。'],['瞄準高分','金魚加 1 分、海龜加 5 分，鯊魚扣 5 分。'],['小心章魚','藍環章魚讓該局歸零。每局一隻海星，全隊每人加 1 隻 Santa，不受歸零影響。'],['只准用扇子','嘴吹、手拿、腳踢或鏟動，每次扣 5 分。單局最低 0 分。'],['三局合計','每隊派 1 人到隔壁監票。依三局總分排名，隊員各得 6 至 1 隻 Santa。']],
[['六人戴好三角錐','用黑繩固定，遊戲中雙手不能碰三角錐。限時 3 分鐘。'],['每次只拿一根','從起點拿一根自己顏色的棉花棒。'],['對準瓶口','走向終點，投入對應顏色的瓶子，再折返。觀眾能引導或干擾。'],['顏色決定分數','自己的顏色加 2 分，別人的顏色加 1 分。'],['特殊色只有一根','投進加 2 分，另外加 1 隻 Santa。每推倒一瓶扣 1 分。'],['結算本局','依總得分從高到低排名，獲得 6 至 1 隻 Santa。']],
[['每局 12 人','40 題抽 6 種動物，各兩張。每人玩兩局、休息一局。'],['保密抽卡','拆釘後盲抽，僅向鏡頭展示。戴口罩和眼罩，把卡貼在眼罩上。'],['用叫聲找同伴','限時 3 分鐘，只能模仿動物叫聲，不能說話或提示名字。'],['舉手呼叫主持人','用叫聲呼喚主持人確認配對，休息的 6 人協助安全及音效。'],['一起完成任務','確認後互餵玉米棒，兩人吃完才完成。注意安全，可隨時停下。摘眼罩後仍可模仿叫聲。'],['按完成順序排名','兩人各得 3、2.5、2、1.5、1、0.5 隻 Santa。最後與未完成均第六。']]]
function head(){return H('GAME 0'+(g+1)+'　/　05',games[g])}
const films=["https://www.instagram.com/share/HZuEz9QlT", "https://www.instagram.com/share/EMXy-cqJB", "https://www.instagram.com/share/H_i3FzwAo", "https://www.instagram.com/share/DaKwemNLO", "https://www.instagram.com/share/GuFB74GKc"]
const builtIn=i=>({name:'內建影片',src:'/videos/game'+(i+1)+'.mp4',builtin:true})
let clips=A(5,builtIn),db
function filmManager(focus=-1){
 modal('<h2>示範影片</h2><p>點「播放」即可觀看。自行更換的影片只會儲存在這台裝置。</p>'+games.map((title,i)=>'<div class="tile" id="clipRow'+i+'" style="margin:10px 0"><b>'+title+'</b>'+ (clips[i]?row('<small>'+esc(clips[i].name)+'</small>'+B(icon('play',18)+' 播放','previewClip('+i+')','green')+(clips[i].builtin?'':B('恢復內建影片','removeClip('+i+')','tiny'))):'<br>尚未匯入')+'<label style="display:block;margin-top:10px">'+(clips[i]?'更換':'匯入')+'影片<input aria-label="'+title+'" type="file" accept="video/*" onchange="importClip(this,'+i+')"></label></div>').join(''))
 if(focus>=0)$('#clipRow'+focus)?.scrollIntoView({block:'nearest'})
}
function previewClip(i){
 if(!clips[i])return filmManager()
 $('#demo')?.pause()
 modal('<h2>'+games[i]+'</h2><video id="trial" style="display:block;width:100%;height:52vh;background:#160810;border-radius:14px" controls playsinline preload=metadata src="'+clips[i].src+'"></video><p id="hint"></p>'+B('返回影片清單','filmManager('+i+')','green'))
 dlg.scrollTop=0
 let v=$('#trial')
 v.onerror=()=>{if($('#hint'))$('#hint').textContent='無法播放，請改匯入 H.264 格式的 MP4。'}
 v.play().catch(()=>{if($('#hint'))$('#hint').textContent='請點播放器下方的播放鍵。'})
}
if(typeof window!=='undefined')dlg.addEventListener('close',()=>$('#trial')?.pause())
function putClip(i,f){return new Promise((resolve,reject)=>{
let tx=db.transaction('videos','readwrite'),st=tx.objectStore('videos')
tx.oncomplete=resolve;tx.onabort=reject;tx.onerror=reject
if(f)st.put(f,i);else st.delete(i)
})}
async function removeClip(i){
if(!confirm('從此瀏覽器移除這部影片？'))return
try{await putClip(i,null)}catch{}
URL.revokeObjectURL(clips[i].src);clips[i]=builtIn(i);render();filmManager()
}
async function importClip(el,i){
let f=el.files[0];if(!f)return
let url=URL.createObjectURL(f),v=document.createElement('video')
v.onloadeddata=async()=>{
if(clips[i])URL.revokeObjectURL(clips[i].src)
clips[i]={name:f.name,src:url}
try{await putClip(i,f)}catch{alert('目前只能暫存到關閉網頁前。請檢查瀏覽器儲存空間。')}
render();if(dlg.open)filmManager(i)
}
v.onerror=()=>{URL.revokeObjectURL(url);alert('此檔無法播放，請試用 H.264 編碼的 MP4。')}
v.preload='auto';v.src=url
}
function loadClips(){
let open=indexedDB.open('santa-local-films',1)
open.onupgradeneeded=()=>open.result.createObjectStore('videos')
open.onsuccess=()=>{db=open.result;let tx=db.transaction('videos')
A(5,i=>{let req=tx.objectStore('videos').get(i);req.onsuccess=()=>{let f=req.result;if(f&&clips[i].builtin)clips[i]={name:f.name,src:URL.createObjectURL(f)}}})
tx.oncomplete=()=>{if(!clips[g].builtin&&['intro','movie'].includes(page))render();if(dlg.open&&dlg.querySelector('input[accept="video/*"]'))filmManager()}}
}
function player(a){return clips[g]?'<video id="demo" style="display:block;margin:14px auto;max-width:100%;width:78vw;height:'+(a?'58':'46')+'vh;border-radius:18px;background:#190309" playsinline preload=metadata controls '+(a?'muted':'onplay="syncClip()" onpause="syncClip()" onseeked="syncClip()" onratechange="syncClip()"')+' src="'+clips[g].src+'"></video>':''}
function syncClip(){let v=$('#demo');if(v&&!tv)chan.postMessage({clip:true,time:v.currentTime,paused:v.paused,rate:v.playbackRate})}
function followClip(d){let v=$('#demo');if(!v)return;v.muted=true;v.playbackRate=d.rate;v.currentTime=d.time;if(d.paused)v.pause();else v.play().catch(()=>toast('請在電視端點一下播放'))}
function filmLink(){return (clips[g]?G(icon("play")+" 播放影片","playImported()"):"")+ '<a class="filmLink" href="'+films[g]+'" target="_blank" rel="noopener noreferrer">'+icon('play')+' Instagram 示範影片</a>'}
function movie(a=false){return head()+'<h2>'+cn[g]+'</h2>'+player(a)+nav(filmLink())+(a?'':nav(G('前往分組',"go('groups')")))}
function playImported(){
 let v=$('#demo')
 if(!v)return previewClip(g)
 v.scrollIntoView({block:'center'})
 v.play().catch(()=>toast('請按播放器下方的播放鍵'))
}
function intro(){return head()+'<h2>'+cn[g]+'</h2>'+panel('<h2>'+['每局 6 人　·　2 分鐘','每局 6 人　·　隨機停樂','全員 6 隊　·　4 分鐘','每局 6 人　·　3 分鐘','每局 12 人　·　3 分鐘'][g]+'　× 3 局</h2>'+row(B('查看規則','rules()')+B('匯入影片','filmManager()')+filmLink())+player(false))+nav(B('禮物投票',"go('gifts')")+G('查看抽籤分組',"go('groups')"))}
function members(k=g,j=r){let a=s.orders[k];return k===4?a.filter((_,i)=>Math.floor(i/6)!==j):k===2?a:a.slice(j*6,j*6+6)}
function groups(a=false){let locked=s.rounds[g].some(x=>x.done),n=g===2?3:6;return head()+'<h2>'+(g===4?'各局休息名單，其餘 12 人出場':g===2?'三局固定隊伍':'各局出場名單')+'</h2>'+grid(map(18,i=>{let p=s.orders[g][i];return '<div class="tile">'+(g===2?'第 '+(1+Math.floor(i/n))+' 隊':'第 '+(1+Math.floor(i/n))+' 局')+'　'+(a||locked?person(p):face(p)+sel(options(seq,p),'swap('+i+',+this.value)'))+'</div>'}))+(a?'':nav(B('返回介紹',"go('intro')")+B('重新抽籤','s.orders[g]=shuffle();render()','',locked)+G('進入第 '+(r+1)+' 局',"go('round')")))}
function swap(i,v){let a=s.orders[g],j=a.indexOf(v);[a[i],a[j]]=[a[j],a[i]];render()}
const score=(k,d,i)=>{let [a,b,c,e,f]=d.v[i];return k===0?a:k===1?d.out.includes(i)?d.out.indexOf(i):5:k===2?f?0:Math.max(0,a+5*b-5*c-5*e):k===3?2*a+b-c+2*(i===d.bonus):-(d.pairs[i][2]||6)}
function rank(k,j,i){let ds=s.rounds[k],v=A(6,n=>k===2?ds.slice(0,j+1).reduce((a,d)=>a+score(k,d,n),0):score(k,ds[j],n));return k===4?-v[i]:1+v.filter(x=>x>v[i]).length}
function totals(){
let a=seq.map(i=>({i,pts:0,w:0}))
s.rounds.forEach((ds,k)=>ds.forEach((d,j)=>{if(!d.done)return;A(6,i=>{let pos=rank(k,j,i),base=k===2&&j!==2?0:(7-pos)/(k===4?2:1),who=k===4?d.pairs[i].slice(0,2):k===2?s.orders[k].slice(i*3,i*3+3):[members(k,j)[i]];who.forEach(p=>{if(p<0)return;a[p].pts+=base+(d.bonus===i?1:0);a[p].w+=+(base===6)})})}))
return a.sort((a,b)=>b.pts-a.pts||b.w-a.w||s.tie.indexOf(a.i)-s.tie.indexOf(b.i))}
function groupName(i){return g===2?'第 '+(i+1)+' 隊':person(members()[i])}
function board(){let d=R(),labels=[['票數'],[],['金魚','海龜','鯊魚','違規','章魚'],['自己','他色','倒瓶'],[]][g],bonus=['','金球','海星','特殊色',''][g]
return panel('<h2>第 '+(r+1)+' 局計分</h2>'+(g===0?'12 位評審各投 3 票，已記錄 <b id="sum">'+d.v.reduce((t,v)=>t+v[0],0)+'</b> / 36 票':g===1?'依序點選淘汰者，最後一位自動獲勝。'+B('復原上一步','R().out.pop();render()','tiny'):g===2?'輸入各項數量。海星獎勵另計，第三局才結算名次。':g===3?'特殊色另勾選，勿重複計入其他欄位。':'選擇實際配對，依完成順序填入名次，未完成算第六。')+'<div class="scroll"><table><tr><th>'+(g===4?'配對':'參賽者')+'</th>'+labels.map(x=>'<th>'+x+'</th>').join('')+(g===1?'<th>淘汰順序</th>':'')+(bonus?'<th>'+bonus+'</th>':'')+'<th>'+(g===4?'名次':g===2?'本局 / 累計':'成績')+'</th></tr>'+map(6,i=>'<tr><td>'+(g===4?map(2,j=>sel('<option value="-1">選玩家</option>'+options(members(),d.pairs[i][j]),'R().pairs['+i+']['+j+']=+this.value;save()')):groupName(i))+'</td>'+labels.map((x,j)=>'<td>'+(g===0?B('−','change('+i+',-1)'):'')+'<input aria-label="'+x+(i+1)+'" id="n'+i+j+'" type=number min=0 max="'+(g===0?12:99)+'" value="'+d.v[i][j]+'" onfocus="this.select()" oninput="edit('+i+','+j+',this)">'+(g===0?B('＋','change('+i+',1)'):'')+'</td>').join('')+(g===1?'<td>'+B(d.out.includes(i)?'第 '+(d.out.indexOf(i)+1)+' 位':d.out.length===5?'勝出':'淘汰','R().out.push('+i+');render()','',d.out.includes(i)||d.out.length===5)+'</td>':'')+(bonus?'<td>'+B(d.bonus===i?'✓ +1':'＋','R().bonus=R().bonus==='+i+'?-1:'+i+';render()',d.bonus===i?'green':'')+'</td>':'')+'<td id="raw'+i+'">'+raw(i)+'</td></tr>')+'</table></div>')}
function raw(i){let d=R();return g===4?sel(options([0,1,2,3,4,5,6],d.pairs[i][2],n=>n?'第 '+n+' 名':'未完成'),'R().pairs['+i+'][2]=+this.value;save()'):g===2?score(g,d,i)+' / '+s.rounds[g].slice(0,r+1).reduce((a,d)=>a+score(g,d,i),0):g===1&&d.out.length<5?'—':score(g,d,i)+'　#'+rank(g,r,i)}
function edit(i,j,e){let v=Math.max(0,Math.min(+e.max,Math.floor(+e.value)));if(e.value!=='')e.value=v;R().v[i][j]=v;save();A(6,n=>$('#raw'+n).innerHTML=raw(n));if(!g)$('#sum').textContent=R().v.reduce((a,v)=>a+v[0],0)}
function change(i,n){let el=$('#n'+i+'0');el.value=+el.value+n;edit(i,0,el)}
function finish(){let d=R();if(!g&&d.v.reduce((a,v)=>a+v[0],0)!==36)return alert('請核對票數，合計應為 36 票。')
if(g===1&&d.out.length!==5)return alert('請依序選出 5 位淘汰者')
if(g===4){let a=d.pairs.flatMap(x=>x.slice(0,2));if(a.includes(-1)||new Set(a).size!==12)return alert('請完整配對 12 人，不可重複');if(d.pairs.every(p=>!p[2])&&!confirm('所有人都未完成配對？'))return}
if(g===2&&[40,10,10,Infinity,5].some((max,j)=>d.v.reduce((a,v)=>a+v[j],0)>max))return alert('生物數量超出本局上限，請核對。')
d.done=true;s.reveal=0;if(r<2){r++;go('round')}else if(g<4){g++;r=0;go('intro')}else go('finale')}
function back(){if(r)r--;else if(g){g--;r=2}else return go('groups');go('round')}
function roster(){return grid(map(g===4?12:6,i=>'<div class="tile">'+(g===2?groupName(i)+'<br><small>'+s.orders[g].slice(i*3,i*3+3).map(name).join('、')+'</small>':person(members()[i]))+'</div>'))}
function round(a=false){return head()+'<h2>第 '+(r+1)+' / 3 局</h2>'+(g===1?'<h1 id="dance">'+(end?'跟著音樂跳舞！':clock?'準備開始':'音樂停！')+'</h1>':'<div class="clock"></div>')+(a?roster():row(G(end?'暫停':clock===0?'再來一次':clock===duration()?'開始計時':'繼續','toggleTime()').replace('<button','<button id="timer"')+B('重新計時','resetTimer()')+filmLink()+B('查看分組',"go('groups')")+B('主持人排名','standing()')+(g===1?'<label>自選音樂 <input style="width:200px" type=file accept="audio/*" onchange="loadTrack(this)"></label>':''))+(g===2?roster():'')+board()+nav(B('上一局','back()')+G(r<2?'確認計分，下一局':g<4?'確認計分，下一關':'結算總成績','finish()')))}
function standing(){modal('<h2>主持人專用 · 已結算場次</h2>'+table())}
function table(){return '<table><tr><th>名次</th><th>玩家</th><th>Santa</th><th>6 隻首獎次數</th></tr>'+totals().map((p,i)=>'<tr><td>'+(i+1)+'</td><td>'+person(p.i)+'</td><td>'+p.pts+'</td><td>'+p.w+'</td></tr>').join('')+'</table>'}
function ties(){let a=totals();return a.filter((p,i)=>[a[i-1],a[i+1]].some(q=>q&&p.pts===q.pts&&p.w===q.w))}
function up(i){let a=totals(),p=a[i],q=a[i-1];if(!q||q.w!==p.w||p.pts!==q.pts)return;let x=s.tie.indexOf(p.i),y=s.tie.indexOf(q.i);[s.tie[x],s.tie[y]]=[q.i,p.i];render()}
function finale(a=false){let n=s.reveal,w=totals()[5-n],k=6-n,t=ties(),list=totals()
return H('GRAND FINALE',n?'第 '+k+' 名':'頒獎典禮')+(n?'<div class="pop winner">'+person(w.i)+'</div><h2>'+w.pts+' Santa</h2>'+map(5,i=>i<n?'★ ':'☆ '):'<div class="winner">🏆</div>')+(a?'':nav((!n?B('返回計分',"go('round')"):'')+B('主持人排名','standing()')+(n<5?G('揭曉第 '+(5-n)+' 名','s.reveal++;render();confetti();chime()'):G('前往聖誕市集',"go('market')")))+(n||!t.length?'':panel('<h2>猜拳決勝</h2>同分且首獎次數相同，請依現場猜拳結果調整，確認後再揭曉。'+t.map(p=>{let i=list.indexOf(p),q=list[i-1];return '<p>'+p.pts+' Santa　'+p.w+' 次首獎　'+name(p.i)+' '+(q&&q.w===p.w&&q.pts===p.pts?B('向前一位','up('+i+')','tiny'):'')+'</p>'}).join(''))))}
function confetti(){A(85,i=>{let x=document.createElement('b');x.className='conf';x.style.cssText='left:'+Math.random()*98+'%;animation-delay:'+Math.random()+'s;color:'+['#ffdc55','#fff','#1ede97'][i%3];x.textContent=i%2?'✦':'▪';document.body.append(x);setTimeout(()=>x.remove(),5200)})}
function market(a=false){let list=totals(),avg=list.reduce((n,p)=>n+p.pts,0)/18,prices=[Math.floor(list[8].pts),Math.floor(avg/2),Math.floor(list[17].pts/2)],batch=list.slice(s.batch*6,s.batch*6+6).map(p=>p.i);if(s.batch===1)batch.splice(9-6,0,18)
let sold=i=>s.sales.some(x=>x.i===i),fund=p=>(p===18?Math.round(avg):list.find(x=>x.i===p).pts)-s.sales.reduce((a,x)=>a+(x.p===p?x.price:0),0),who=p=>p===18?'主持人':name(p),cnt=i=>Object.values(s.votes).filter(v=>v.includes(i)).length,order=s.gifts.map((_,i)=>i).sort((a,b)=>cnt(b)-cnt(a)),zone=i=>s.gifts[i].zone??Math.floor(order.indexOf(i)*3/order.length),labels=['高價','中價','低價']
return H('CHRISTMAS MARKET','聖誕市集')+'<h2>'+prices.map((p,i)=>labels[i]+' '+p).join('　·　')+' Santa</h2>'+'第 '+(s.batch+1)+' 批　'+batch.map(who).join('、')+(a?'':panel('主持人薪資 '+Math.round(avg)+' Santa，與第 9 名同順位。同禮物由排名在前者優先，並列猜拳。<p>依票數預分三區，可手動調整。</p>'+row(batch.map(p=>who(p)+' 餘 '+fund(p)).join('　'))+nav(map(3,i=>B('第 '+(i+1)+' 批','s.batch='+i+';render()',i===s.batch?'green':''))+B('復原交易','s.sales.pop();render()','',!s.sales.length))+ '<br>'+grid(order.map(i=>'<div class="tile">'+gift(s.gifts[i],i)+cnt(i)+' 票　'+(sold(i)?'已售給 '+who(s.sales.find(x=>x.i===i).p):sel(options([0,1,2],zone(i),z=>labels[z]+' '+prices[z]),'s.gifts['+i+'].zone=+this.value;render()')+'<p><select id="p'+i+'">'+options(batch,-1,who)+'</select></p>'+B('兌換','buy('+i+','+prices[zone(i)]+')','green'))+'</div>').join(''))+'<br>'+row('<input id="gift" placeholder="新增現場禮物">'+B('新增','addGift()')))+nav(B('主持人排名','standing()')+G('結束派對',"go('end')")))}
function buy(i,price){let p=+$('#p'+i).value,all=totals(),cash=p===18?Math.round(all.reduce((a,x)=>a+x.pts,0)/18):all.find(x=>x.i===p).pts;if(cash-s.sales.reduce((a,x)=>a+(x.p===p?x.price:0),0)<price)return alert('Santa 餘額不足');s.sales.push({i,p,price});render()}
function audio(){if(!ac)ac=new AudioContext();ac.resume()}
function note(f,t=.12,delay=0){if(muted||tv)return;audio();let o=ac.createOscillator(),v=ac.createGain(),at=ac.currentTime+delay;o.frequency.value=f;v.gain.setValueAtTime(.14,at);v.gain.exponentialRampToValueAtTime(.0001,at+t);o.connect(v).connect(ac.destination);o.start(at);o.stop(at+t)}
function chime(){[784,988,1175,1568].forEach((v,i)=>note(v,1.2,i*.14))}
function sound(){muted=!muted;if(track)track.muted=muted;if(!muted)note(780);bar()}
function duration(){return [120,15+Math.floor(Math.random()*16),240,180,180][g]}
function stop(){end=0;playing=false;clearInterval(interval);track?.pause()}
function resetTimer(){stop();clock=duration();last=-1;if(track)track.currentTime=0;render()}
function loadTrack(e){if(!e.files[0])return;stop();track=new Audio(URL.createObjectURL(e.files[0]));track.loop=true;track.muted=muted;resetTimer()}
function toggleTime(){audio();if(end){clock=Math.max(0,(end-Date.now())/1000);stop()}else{if(!clock)clock=duration();end=Date.now()+clock*1000;if(g===1){if(track)track.play().catch(()=>{resetTimer();track=null;toast('音樂無法播放，已改用內建節奏')});else{let n=0;interval=setInterval(()=>{note([330,392,494,659,587,494,440,392,294,370,440,587,554,440,370,294][n%16],.22);if(n++%2===0)note(110,.22)},215)}}}send();tick()}
function tick(){
if(page!=='round'&&!tv)return;let n=Math.max(0,Math.ceil(end?(end-Date.now())/1000:clock));if(end&&n!==last&&!tv){last=n;if(n<=10&&n>0&&g!==1)note(900,.23);if(!n){clock=0;stop();if(g!==1)chime();send()}}
if($('.clock')){$('.clock').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');$('.clock').classList.toggle('warn',n>0&&n<=10&&!!end)}
if($('#timer'))$('#timer').textContent=end?'暫停':!n?'再來一次':clock%1?'繼續':g===1?'播放音樂':'開始計時'
if($('#dance'))$('#dance').textContent=end?'跟著音樂跳舞！':clock?'準備開始':'音樂停！'}
function go(p){stop();page=p;clock=duration();last=-1;video=0;scene=-1;render();scrollTo(0,0)}
function render(){save();bar();document.body.className=page==='home'?'home':'';let ending=a=>H('SANTA’S CHAOS','Merry Christmas!')+'<div class="winner">🎄</div>'+(a?'':B('返回市集',"go('market')")),views={home,setup,gifts,intro,groups,movie,round,finale,market,end:ending};main.innerHTML=views[page]();publicHTML=page==='setup'?home(true):page==='gifts'?H('CHRISTMAS MARKET','禮物人氣投票')+(s.open?qr()+'<h2>掃碼投票，每人選三份禮物</h2>':'🎁 每人 3 票'):page==='intro'?movie(true):views[page](true);if(page==='setup')publicHTML='<div class="screen">'+H('SANTA’S CHAOS','準備開場')+'<h2>注意安全，控制音量，開心玩！</h2></div>';if(page==='finale'&&s.reveal)publicHTML+='<!--winner-->';send();tick()}
if(room)ballot();else if(tv){page='screen';main.className='screen';chan.postMessage('ready');new MutationObserver(()=>{if(publicHTML.includes('<!--winner-->'))confetti()}).observe(main,{childList:true})}else {render();loadClips()}
setInterval(tick,40)
