const fs=require('node:fs'),assert=require('node:assert/strict'),os=require('node:os'),path=require('node:path'),{execFileSync}=require('node:child_process')
const js=fs.readFileSync('quadra.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(js)
const circuit=new Function(js.split('const $=')[0]+';return circuit')()
const cases=[],programs=[]
for(let m=0;m<3;m++)for(let r=0;r<3;r++){
 const name='Caso'+m+r
 programs.push(circuit(m,4,1,r).source.replace('import java.util.Scanner;','').replace('public class Quadra','class '+name))
 for(let n=0;n<=6;n++)for(let b=0;b<=2;b++){
  const states=circuit(m,n,b,r).states,s=states.at(-1),p=m===2?Math.max(1,n):n
  assert.equal(s.p,p)
  assert.equal(s.b,b+[p,Math.floor(p/2),Math.ceil(p/2)][r])
  cases.push({call:'System.setIn(new java.io.ByteArrayInputStream("'+n+' '+b+'".getBytes()));'+name+'.main(args);',out:s.p+' '+s.b})
 }
}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'quadra-'))
try{
 const file=path.join(dir,'Teste.java')
 fs.writeFileSync(file,'import java.util.Scanner; class Teste {public static void main(String[] args){'+cases.map(c=>c.call).join('\n')+'}}\n'+programs.join('\n'))
 assert.deepEqual(execFileSync('java',[file],{encoding:'utf8'}).trim().split(/\r?\n/),cases.map(c=>c.out))
 console.log(cases.length+' combinações verificadas com Java')
}finally{fs.rmSync(dir,{recursive:true,force:true})}
