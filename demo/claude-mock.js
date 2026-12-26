/* Stand-in for the window.claude API, so the apps open outside claude.ai with invented data.
   It only starts when window.claude is missing. window.DEMO comes from the app's demo-data.js:
   {db:{path:data}, json(prompt), text(prompt), tool(server,name,args)} */
(()=>{
if(window.claude?.use)return;
const D=window.DEMO||{},store=new Map(Object.entries(D.db||{})),subs=new Set(),wait=ms=>new Promise(r=>setTimeout(r,ms));
const snap=p=>({id:p.split('/').pop(),exists:store.has(p),data:()=>structuredClone(store.get(p)),metadata:{}});
const list=c=>{const n=c.split('/').length+1,docs=[...store.keys()].filter(k=>k.startsWith(c+'/')&&k.split('/').length===n).map(snap);return{docs,size:docs.length,empty:!docs.length,metadata:{}}};
const watch=(read,cb)=>{const f=()=>cb(read());subs.add(f);queueMicrotask(f);return()=>subs.delete(f)};
const changed=()=>subs.forEach(f=>f());
const doc=p=>({id:p.split('/').pop(),get:async()=>snap(p),set:async v=>{store.set(p,structuredClone(v));changed()},update:async v=>{store.set(p,{...store.get(p),...structuredClone(v)});changed()},delete:async()=>{store.delete(p);changed()},onSnapshot:cb=>watch(()=>snap(p),cb)});
const db={doc,collection:c=>({doc:id=>doc(c+'/'+id),get:async()=>list(c),onSnapshot:cb=>watch(()=>list(c),cb)})};
const no=()=>{throw Object.assign(new Error('Not part of the demo'),{code:'demo'})};
const sample=Object.assign(async p=>{await wait(500);return{text:D.text?D.text(p):no()}},{json:async p=>{await wait(500);return D.json?D.json(p):no()},limits:async()=>({webSearch:false})});
const call=async(s,n,a)=>{await wait(200);return{payload:D.tool?D.tool(s,n,a):{},cache:{storedAt:Date.now()}}};
const mcp={callTool:call,watchTool:(s,n,a,cb)=>{call(s,n,a).then(result=>cb({type:'data',result}));return()=>{}}};
const parts={db,sample,mcp,user:{id:async()=>'demo'}};
window.claude={use:async n=>parts[n]||null};
})();
