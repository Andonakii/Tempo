const full=new URL(self.location.href).searchParams.get('build')==='full';
const base='https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/';
const name=full?'stockfish-19-single':'stockfish-19-lite-single';
const engine=base+name+'.js';
const queue=[];self.onmessage=e=>queue.push(e.data);
(async()=>{try{const response=await fetch(engine);if(!response.ok)throw Error('Engine download failed '+response.status);let source=await response.text();const wasm=base+name+'.wasm';source=source.replaceAll(name+'.wasm',wasm);const prefix='var Module = {locateFile:function(p){return '+JSON.stringify(base)+'+p;}};\n';const blob=URL.createObjectURL(new Blob([prefix,source],{type:'application/javascript'}));importScripts(blob);URL.revokeObjectURL(blob);const handler=self.onmessage;for(const data of queue.splice(0))handler.call(self,{data});}catch(e){throw e}})();