const fs=require('fs'),z=require('zlib')
module.exports=(files,hash)=>{
let changes=require('./polish.json'),count=0
function patch(b){
 let arr=[],p=0
 while(p<b.length){
 let j=p,op=b[p++]
 if(op===149){p+=8;continue}
 if([140,88,67,66,138,139].includes(op)){
 let len=[140,67,138].includes(op)?b[p++]:b.readUInt32LE((p+=4)-4)
 if(op===140||op===88){
 let old=b.toString('utf8',p,p+len),t=changes[hash(old)]
 if(t!==undefined){
 let v=Buffer.from(t),h=Buffer.alloc(5);h[0]=88;h.writeUInt32LE(v.length,1);arr.push(h,v);count++;p+=len;continue
 }}
 p+=len
 }else if([75,104,113,128,130].includes(op))p++
 else if([77,131].includes(op))p+=2
 else if([74,106,114,132].includes(op))p+=4
 else if(op===71)p+=8
 else if(op===99){p=b.indexOf(10,b.indexOf(10,p)+1)+1;if(!p)throw Error('Invalid global')}
 else if(![40,41,46,48,49,50,78,81,82,93,97,98,100,101,108,111,115,116,117,125,129,133,134,135,136,137,143,144,145,146,147,148].includes(op))throw Error('Unexpected pickle opcode '+op)
 arr.push(b.subarray(j,p))
 }
 return Buffer.concat(arr)
}
for(let [k,b] of Object.entries(files)){
 if(!k.endsWith('.rpyc')||!(/x-simplified_chinese\/|x-frenni_channel\.rpyc|x-mc\/x-events\.rpyc/.test(k)))continue
 let before=count,a=[Buffer.from(b.subarray(0,46))],off=46,last=46
 for(let p=10;p<46&&b.readUInt32LE(p);p+=12){
 let i=b.readUInt32LE(p+4),l=b.readUInt32LE(p+8);last=i+l
 let v=z.deflateSync(patch(z.inflateSync(b.subarray(i,last))))
 a[0].writeUInt32LE(off,p+4);a[0].writeUInt32LE(v.length,p+8);off+=v.length;a.push(v)
 }
 if(count>before)files[k]=Buffer.concat([...a,b.subarray(last)])
}
console.log('Revised string occurrences:',count)
if(count<50)throw Error('Missing Chinese dialogue')
files['x-game/x-zz_cn.rpyc']=Buffer.from(fs.readFileSync(__dirname+'/language.b64','ascii').trim(),'base64')
}
