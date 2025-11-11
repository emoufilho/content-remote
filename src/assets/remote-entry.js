// Aggregator entry for Angular 12 remote so host can import a single file.
(function(){
  const base = 'http://localhost:4202/';
  const order = ['runtime.js','polyfills.js','vendor.js','main.js'];
  function hasChunk(name){
    return !!document.querySelector('script[data-remote="content-remote:'+name+'"]');
  }
  function loadScript(name){
    return new Promise((resolve,reject)=>{
      if(hasChunk(name)) return resolve();
      const s=document.createElement('script');
      s.src= base + name;
      s.async=false; // preserve execution order
      s.type = name.endsWith('.js') ? 'text/javascript' : undefined;
      s.dataset.remote = 'content-remote:'+name;
      s.onload=()=>resolve();
      s.onerror=()=>reject(new Error('Falha ao carregar chunk '+name));
      document.head.appendChild(s);
    });
  }
  // Prevent duplicate concurrent loads
  if(window.__contentRemoteLoading) return;
  window.__contentRemoteLoading = true;
  let chain = Promise.resolve();
  order.forEach(f=>{ chain = chain.then(()=>loadScript(f)); });
  chain.catch(err=>console.error('[content-remote] erro ao carregar chunks', err));
})();
