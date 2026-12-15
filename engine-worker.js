const full=new URL(self.location.href).searchParams.get('build')==='full';
const base='https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/';
const name=full?'stockfish-19-single':'stockfish-19-lite-single';
const js=base+name+'.js',wasm=base+name+'.wasm';
const pending=[];self.onmessage=e=>pending.push(e.data);
(async()=>{try{
postMessage('tempo: downloading engine');
const r=await fetch(js);if(!r.ok)throw Error('Script HTTP '+r.status);
const source=await r.text();
postMessage('tempo: initializing engine');
const pre='const tempoFetch=self.fetch.bind(self);self.fetch=(u,o)=>tempoFetch(typeof u==="string"&&u.includes(".wasm")?'+JSON.stringify(wasm)+':u,o);\n';
const blob=URL.createObjectURL(new Blob([pre,source],{type:'text/javascript'}));
const engine=new Worker(blob+'#'+wasm);
engine.onmessage=e=>postMessage(e.data);engine.onerror=e=>postMessage('tempo-error: '+e.message);
self.onmessage=e=>engine.postMessage(e.data);for(const m of pending)engine.postMessage(m);
}catch(e){postMessage('tempo-error: '+e.message)}})();