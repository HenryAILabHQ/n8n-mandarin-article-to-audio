import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const workflow=JSON.parse(readFileSync(new URL('Henry-Article-to-Audio.json',import.meta.url)))
const N=Object.fromEntries(workflow.nodes.map(n=>[n.name,n]))
const cfg=Object.fromEntries(N['Configure input'].parameters.assignments.assignments.map(f=>[f.name,f.value]))
const state={}
let count=0
const test=async(name,f)=>{await f();console.log('ok',++count,name)}
let data={}
const run=async(name,items,bytes=Buffer.alloc(64))=>{
 const fn=Object.getPrototypeOf(async function(){}).constructor
 const js=new fn('$input','$','$getWorkflowStaticData','$execution',N[name].parameters.jsCode)
 const output=await js.call({helpers:{getBinaryDataBuffer:async()=>bytes}},{all:()=>items,first:()=>items[0]},k=>({first:()=>({json:data[k]})}),()=>state,{id:'42'})
 data[name]=output[0]?.json
 return output[0]?.json
}
const sel=(values={},feed=[])=>{data={'Configure input':{...cfg,scheduled:false,...values}};return run('Select latest article',feed.map(json=>({json})))}
const prep=(text='',finish='stop')=>run('Prepare Mandarin script',[{json:{choices:[{message:{content:text},finish_reason:finish}]}}])
const audio=(mime='audio/mpeg',bytes=Buffer.concat([Buffer.from('ID3'),Buffer.alloc(128)]))=>run('Check and name MP3',[{json:{statusCode:200},binary:{data:{mimeType:mime}}}],bytes)
const mark=id=>run('Record successful delivery',[{json:{id}}])
const feed=[{guid:'1',pubDate:'2026-01-01',content:'第一篇较早的文章内容'},{guid:'2',pubDate:'2026-01-02',content:'<p>第二篇较新的文章内容</p><script>bad()</script>'}]
const settings={rssUrl:'https://example.org/rss',scheduled:true,mode:'speak',saveToDrive:true}
await test('graph and safe defaults',()=>{
 assert.equal(workflow.active,false);assert.equal(cfg.mode,'preview');assert.equal(cfg.rssUrl,'');assert.equal(cfg.saveToDrive,false);assert(N['Daily at 08:00'].disabled)
 assert.equal(Object.keys(N).length,workflow.nodes.length)
 for(const [k,v] of Object.entries(workflow.connections)){assert(N[k]);for(const edge of v.main.flat())assert(N[edge.node])}
 for(const n of workflow.nodes){assert(!n.credentials);assert(!n.retryOnFail)}
 assert(N['Synthesize with Henry V4'].parameters.url.includes('G7hYRdg2L7YRMnIuBwxY'))
 assert(N['Synthesize with Henry V4'].parameters.jsonBody.includes('eleven_v4'))
})
await test('default preview',async()=>{const s=await sel();assert(!s.translate&&!s.speak);assert((await prep()).script.includes('二零二六年十二月二十七日'))})
await test('percent and abbreviations',async()=>{await sel({article:'AI 系统的 API 用量上升了12.5%。'});assert.equal((await prep()).script,'A I 系统的 A P I 用量上升了百分之十二点五。')})
await test('bad dates',async()=>{await sel({article:'会议安排在2026-02-29。'});await assert.rejects(prep())})
await test('English blocked without translation',async()=>{await sel({article:'This is English.',mode:'speak'});await assert.rejects(prep())})
await test('translation only',async()=>{await sel({mode:'translate'});assert.equal((await prep('这是摘要。')).speak,false)})
await test('empty and truncated translations',async()=>{await assert.rejects(prep());await assert.rejects(prep('不完整','length'))})
await test('combined mode',async()=>{await sel({mode:'translate+speak'});assert.equal((await prep('今天学习一个新概念。')).speak,true)})
await test('excess text and stage directions',async()=>{await assert.rejects(sel({article:'文'.repeat(12001)}));for(const article of ['文'.repeat(1201),'大家好，请听[笑声]一段话。']){await sel({mode:'speak',article});await assert.rejects(prep())}})
await test('schedule prerequisites',async()=>{await assert.rejects(sel({scheduled:true}));await assert.rejects(sel({...settings,saveToDrive:false},feed))})
await test('RSS newest and HTML',async()=>{assert.equal((await sel(settings,feed)).article,'第二篇较新的文章内容');await prep()})
await test('wrong MIME and broken file',async()=>{await assert.rejects(audio('text/html'));await assert.rejects(audio('audio/mpeg',Buffer.alloc(80)))})
await test('MP3 name',async()=>{assert.equal((await audio()).fileName,'Mandarin-42.mp3')})
await test('no checkpoint on failed upload',async()=>{await assert.rejects(mark(null));assert.equal(state.delivered,undefined)})
await test('checkpoint, skip duplicate, new item',async()=>{await mark('mock');assert.equal(await sel(settings,feed),undefined);assert((await sel(settings,[feed[0]])).article.includes('第一篇'))})
await test('manual bypasses schedule history',async()=>{assert(await sel({...settings,scheduled:false},feed))})
