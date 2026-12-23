import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
const qr="(()=>{const lib={"+fs.readdirSync('qr').filter(f=>f.endsWith('.js')).map(f=>"'./"+f.slice(0,-3)+"':(module,require)=>{"+read("qr/"+f)+"\n}").join(',')+"};function require(k){let m={};lib[k](m,require);return m.exports}window.QR=require('./index')})();"
const html=read('page.html')+'<script>'+qr+read('game.js')+'</script>'
fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js',read('worker.js')+'\nconst html='+JSON.stringify(html)+',art="'+fs.readFileSync('stage.webp').toString('base64')+'"')
