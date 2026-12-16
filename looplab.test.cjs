const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('looplab.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(source)
const trace=new Function(source.split('const $=')[0]+';return trace')()
for(let m=0;m<5;m++)for(let n=0;n<=6;n++){
 const {code,history}=trace(m,n)
 const expected=new Function('console',code.join('\n')+'\nreturn kg')({log(){}})
 const last=history.at(-1)
 assert.equal(last.kg,expected)
 assert.equal(expected,m===3?Math.floor(n/2)*(Math.floor(n/2)+1):n*(n+1)/2)
 if(m===2)assert.equal(last.checks,Math.max(1,n))
 if(m===4)assert.equal(Math.max(...history.map(h=>h.stack.length)),n+1)
 for(const h of history){
  assert.equal(h.kg,h.cargo.reduce((a,b)=>a+b,0))
  assert.ok(h.line>=1&&h.line<=code.length)
  assert.ok(h.cargo.every(v=>v>=1&&v<=n))
  assert.equal(h.cargo.length,new Set(h.cargo).size)
 }
}
console.log('LoopLab OK: 35 cenários')
