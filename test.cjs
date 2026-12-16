const assert=require('node:assert/strict')
const js=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(js)
const {sum,bin,hex,signed,logic,float,bytes,aulas}=new Function(js.split('let page=')[0]+';return {sum,bin,hex,signed,logic,float,bytes,aulas}')()
assert.equal(aulas.length,8)
for(let n=0;n<256;n++){
 assert.equal(parseInt(bin(n),2),n)
 assert.equal(parseInt(hex(n),16),n)
 assert.equal(signed(n),new Int8Array([n])[0])
 const a=n>>4,b=n%16,r=sum(a,b)
 assert.equal(r.reduce((v,row)=>v+row[0]*row[4],0)+16*r[3][5],a+b)
}
for(const [op,expected] of Object.entries({AND:'0001',OR:'0111',XOR:'0110',NOT:'1100'}))
 assert.equal([0,1,2,3].map(i=>logic[op](i>>1,i%2)).join(''),expected)
assert.deepEqual(bytes('Aá🧠'),[65,195,161,240,159,167,160])
for(const n of [-0,0,1,-5,0.1,2**-149,1e40,16777217]){
 const {s,e,f,value}=float(n)
 assert.equal(value,Math.fround(n))
 assert.equal(value,(-1)**s*(e===255?Infinity:e===0?f*2**-149:(1+f/2**23)*2**(e-127)))
}
console.log('BitLab OK')
const advance=new Function(js.slice(js.indexOf('function advance('),js.indexOf('function model('))+';return advance')()
for(let i=0;i<16;i++){
 let n=i,k=0,history=[n]
 do{
  const step=advance(n,k)
  n=step.n
  k=step.next
  history.push(n)
  assert.equal(n+(k===null?0:2**k),i+1)
 }while(k!==null&&k<4)
 assert.equal(n,(i+1)%16)
 if(i===7)assert.deepEqual(history,[7,6,4,0,8])
}
console.log('Contador OK')
