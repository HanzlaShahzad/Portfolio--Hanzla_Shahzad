import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
test('offline retrieval, size limits and burst protection',async t=>{
 delete process.env.MONGODB_URI
 delete process.env.OPENAI_API_KEY
 const {app}=await import('./index.js')
 const server=app.listen(0,'127.0.0.1')
 t.after(()=>server.close())
 await once(server,'listening')
 const send=(question,path='ask')=>fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question})})
 assert.equal((await send('','visit')).status,204)
 assert.equal((await send('')).status,400)
 assert.equal((await send('z'.repeat(4000))).status,413)
 assert.equal((await (await send('ShopNest')).json()).source,'ShopNest')
 assert.equal((await (await send('RAG')).json()).source,'AI development')
 assert.equal((await (await send('weather')).json()).source,'No match')
 const burst=await Promise.all(Array.from({length:20},()=>send('skills')))
 assert.equal(burst.filter(r=>r.status===429).length,16)
})
