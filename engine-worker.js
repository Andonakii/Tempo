const full=new URL(self.location.href).searchParams.get('build')==='full';
const base='https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/';
const name=full?'stockfish-19-single':'stockfish-19-lite-single';
const originalFetch=self.fetch.bind(self);
self.fetch=(input,init)=>{if(typeof input==='string'&&input.endsWith('.wasm'))input=base+input.split('/').pop();return originalFetch(input,init)};
const originalImport=self.importScripts.bind(self);
self.importScripts=(...urls)=>originalImport(...urls.map(u=>typeof u==='string'&&!/^(https?:|blob:|data:)/.test(u)?base+u.split('/').pop():u));
importScripts(base+name+'.js');
