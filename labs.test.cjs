const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('labs.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
const {schedule,joinRows,adder,search,fit,packetPath}=new Function(src.split('const $=')[0]+';return {schedule,joinRows,adder,search,fit,packetPath}')()
for(let n=0;n<8;n++){
 const a=n>>2,b=n>>1&1,c=n&1
 const {sum,carry}=adder(a,b,c)
 assert.equal(sum+2*carry,a+b+c)
}
for(let i=1;i<=8;i++)for(let p of ['FCFS','SJF','RR'])for(let q=1;q<=5;q++){
 const jobs=[i,3,2],{ticks,end,wait}=schedule(jobs,p,q)
 jobs.forEach((length,j)=>{
  assert.equal(ticks.filter(v=>v===j).length,length)
  assert.equal(end[j],ticks.lastIndexOf(j)+1)
  assert.equal(wait[j],end[j]-length)
  assert.ok(wait[j]>=0)
 })
}
assert.deepEqual(schedule([5,3,2],'RR',2).ticks,[0,0,1,1,2,2,0,0,1,0])
assert.deepEqual(schedule([5,3,2],'SJF',2).wait,[5,2,0])
for(let b of [false,true])for(let c of [false,true]){
 const {rows}=joinRows(b,c)
 assert.equal(rows.length,b||c?4:3)
 if(b&&!c)assert.equal(rows.at(-1)[2],null)
 const path=packetPath(b,c)
 assert.equal(path.includes('Roteador'),b)
 assert.equal(path.includes('Consulta DNS'),!c)
 assert.equal(path.at(-1),'Navegador')
}
for(let n=1;n<35;n++)for(let x=0;x<=2*n;x++)for(let b of [true,false]){
 const a=Array.from({length:n},(_,i)=>2*i)
 const h=search(a,x,b)
 assert.equal(a[h.at(-1).m]===x,a.includes(x))
 if(b)assert.ok(h.length<=Math.floor(Math.log2(n))+1)
}
let w=.2,b=.3
for(let i=0;i<100;i++){
 const next=fit(w,b,.025)
 assert.ok(fit(next.w,next.b,.025).cost<=next.cost)
 w=next.w;b=next.b
}
assert.ok(fit(w,b,.025).cost<.3)
const high=fit(.2,.3,.1)
assert.ok(fit(high.w,high.b,.1).cost>high.cost)
console.log('Cálculos de CPU, junções, portas, rotas, buscas e regressão passaram.')
