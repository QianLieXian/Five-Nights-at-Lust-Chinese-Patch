'use strict'
const fs=require('fs'),path=require('path'),z=require('zlib'),crypto=require('crypto')
const game=path.resolve(process.argv[2]||'.'),exe="FiveNightsatLust.exe",source=path.join(game,"game/prologue.rpy")
const hash=s=>crypto.createHash('sha256').update(s).digest('hex')
if(!fs.existsSync(source)||!fs.existsSync(path.join(game,exe)))throw Error('请把补丁放在原版 '+exe+' 旁运行。')
const d=fs.readFileSync(source)
if(hash(d)!=='5276215d5815341b661c19ca362600500b3719450ec2978ff50cd3914f41ceb8')throw Error('原版文件与适配版本不一致，已停止。')
const out=path.join(game,'CN-Patch')
if(fs.existsSync(out))throw Error('CN-Patch 已存在。请先备份并移走旧目录。')
const temp=fs.mkdtempSync(path.join(game,'CN-build-'))
console.log('原版校验通过，正在生成中文副本……')
const f=fs,dir=temp+'/game/',tl='tl/simplified_chinese/',root=game+'/game/',polish=require('./zh-CN.json')
for(let part of ['game','lib','renpy',exe,'FiveNightsatLust.py']){
 fs.cpSync(path.join(game,part),path.join(temp,part),{recursive:true,filter:k=>!['saves','cache','__pycache__'].includes(path.basename(k))})
}
f.writeFileSync(dir+'zz_cn.rpy','define config.language = "simplified_chinese"\n')
let count=0
for(let k of f.readdirSync(root+tl,{recursive:true}).filter(k=>k.endsWith('.rpy')&&!k.includes('common'))){
let n=-1,s=f.readFileSync(root+tl+k,'utf8').split(/\r?\n/).map(l=>{
if(!/^    [^#\s]/.test(l)||l.trim().startsWith('old '))return l
let x=l;if(k=='prologue.rpy'&&polish[++n])x=l.replace(/".*"/,()=>'"'+polish[n]+'"')
x=x.replace(/电子 animatrônica|电子动画人偶|电子机械人偶|电子人偶|电子人(?!偶)|机械娘|机械玩偶/g,'机械人偶').replace('熊形机械人偶','熊型机械人偶').replace('本游戏包含仅适合成人的内容。{p}接下来的游戏包含一些可能会让部分人感到不适的露骨内容。','本游戏仅限成年人游玩。{p}部分画面较为露骨，可能引起不适。').replace('继续游戏即表示你确认自己已达到访问此内容所需的法定年龄。','继续游戏即表示你确认自己已达到当地法定年龄。').replace('任务：','当前任务：').replace('夜晚  [nights]','第 [nights] 夜').replace('白天  [nights]','第 [nights] 天').replace('自动前进时间','自动播放间隔').replace('选项后','选择后继续快进').replace('清理大厅的桌子','收拾大厅里的餐桌').replace('好了，桌子已经彻底清理干净了。','好了，这桌收拾干净了。').replace('我觉得清理这张桌子花的时间比预想的要长……','这桌收拾起来比想象中费事啊……')
if(x!=l){count++;let tags=v=>JSON.stringify(v.match(/\[.*?\]|\{.*?\}/g));if(tags(x)!=tags(l))throw Error(l)}
return x}).join('\n')
f.writeFileSync(dir+tl+k,s)}
f.writeFileSync(dir+'frenni_channel.rpy',f.readFileSync(root+'frenni_channel.rpy','utf8').replace('[subscribers]  subscribers  •  [videos]  videos','[subscribers] 位订阅者  •  [videos] 个视频'))
console.log(count)
for(let k of ['characters/mc/events.rpy',...['simplified_chinese','english','espanol'].map(l=>'tl/'+l+'/characters/mc/events.rpy')]){let s=fs.readFileSync(dir+k,'utf8');fs.writeFileSync(dir+k,s.replace(/(\{size=25\}[^{}\n]+)\{\/s\}/g,'$1{/size}'))}

for(let k of fs.readdirSync(dir,{recursive:true}).filter(k=>k.endsWith('.rpy')&&/events\.rpy|frenni_channel|simplified_chinese|zz_cn/.test(k))){
 if(fs.existsSync(dir+k+'c'))fs.unlinkSync(dir+k+'c')
}
fs.writeFileSync(path.join(temp,'Play-CN.bat'),'@echo off\r\ncd /d "%~dp0" || exit /b 1\r\nstart "" "'+exe+'"\r\n')
fs.renameSync(temp,out)
console.log('安装完成：',path.join(out,'Play-CN.bat'))
