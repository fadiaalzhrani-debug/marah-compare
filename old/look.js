// شاشة تحميل Codex وضوّه (shared/Codex/marah-dec13/Web/sun.js): نفس الضبط، بلا أدوات التصوير
'use strict';
(function(){
var el=function(id){return document.getElementById(id)},sleep=function(t){return new Promise(function(r){setTimeout(r,t)})},started=false;
var L=['nightev:0.66','cut:0.62:1.13:2.4:1.39:0.64','glow:0.22:0.52','annight:1.32:1.30:1.26',
 'sunrot:43:63','sun:4.14','suncol:1:0.978:0.935','fill:0.56:18:-58:0.95:0.925:0.875',
 'shadow:0.90','catch:0.6:0.55:0.5:1','con:13','sat:0',
 'alb:p_frondshade:0.96:0.865:0.75','alb:adobe:0.71:0.65:0.61',
 'alb:fence_amud:0.65:0.595:0.545','alb:fence_amudj:0.65:0.56:0.475',
 'ao:fence_amud:1','ao:fence_amudj:1','bump:fence_amud:1.7','bump:fence_amudj:1.5',
 'bump:p_frondshade:1.3','alb:p_trough:0.65:0.705:0.72',
 'lawn:16:3:0.13:0.025:0.16:0.5:0.365','alb:camel:0.755:0.738:0.713','alb:sheep:0.76:0.75:0.73','alb:basin:0.76:0.71:0.655','alb:feeder:0.775:0.765:0.71','dirt:1.14:1.04:0.95'];
function progress(v){el('progress').value=v;el('percent').textContent=Math.round(100*v)+'%';if(v>.9)el('message').textContent='نفتح لك مراح'}
function showError(e){console.error(e);el('intro').hidden=false;el('message').textContent='تعذّر فتح اللعبة. جرّب مرة ثانية.';el('retry').hidden=false;el('progress').hidden=el('percent').hidden=true}
async function begin(){
 if(started)return;started=true;
 while(!window.unityInstance)await sleep(80);
 await sleep(1000);
 L.forEach(function(s){window.unityInstance.SendMessage('Game','DebugGo','town:urp:'+s)});
 progress(1);el('c').focus();await sleep(320);el('intro').hidden=true;
 console.log('MARAH_LOOK applied '+L.length);
 // جوال ما يلحق ٣٠ إطار بالثانية: ننزّل دقة الرسم (نفس صفحة الآيفون القديمة)
 var M=window.unityInstance.Module;if(M.devicePixelRatio>2){var n=0,slow=0,last=0,f=function(t){if(last){var d=t-last;if(d<250){n++;if(d>30)slow++}}last=t;
  if(n<240)requestAnimationFrame(f);else if(slow>n/2){M.devicePixelRatio=2;window.marahDprDown=1}};setTimeout(function(){requestAnimationFrame(f)},5000)}
}
var PARTS=[["proto_web.data.part00",19922944,"fa9faee149215a612be9f04eb0348a21613167b3027a96b71b3a1f7216194570"],["proto_web.data.part01",19922944,"e65ab1fe341b7c30a5639b3ff1c424d11140de44fdfacc53cbf4454ad6874a9d"],["proto_web.data.part02",19922944,"1aa48b1401e39a16a3e2ae244cd88a7715fc91ee615e7788cb921aa14651f8e2"],["proto_web.data.part03",19922944,"e05fbf937fde77a927500f13e97213308d2430c672bcce2092fcba3d5b8362e6"],["proto_web.data.part04",19922944,"fb69bb0bf1f7d6e96166fecbbdb5529604760a87ec9fb6d0748cb81f41f90d54"],["proto_web.data.part05",19922944,"2d93cdc8bfa7077e0e9c910f96f72c180f9fc3bb186f2b7daf5f22fb75f852d1"],["proto_web.data.part06",19922944,"0fcc69597a8e8531ee3ae050a9bf8792b3882a5119987472387abe7dafc61ef3"],["proto_web.data.part07",19922944,"32abbd68910e0636a1f9f677387d357cb7ec66980a6d10c3d338229ccb800326"],["proto_web.data.part08",19922944,"8574a9ed53e9881b43636ffe097d0f437a769605c113b48605ccf74c8f832316"],["proto_web.data.part09",19922944,"91f20c722374143bd6f3ed4c7daa7182ec5f5af10ad778e99d1e2da86d7eba19"],["proto_web.data.part10",19922944,"f162a1507e9d98363a98255d2dda59342d172e206f0a07721a0a7aa392c43020"],["proto_web.data.part11",19922944,"a3252352468c73715617252b027cabb57b7fc9eff355550b6fac5fa78ca48176"],["proto_web.data.part12",19922944,"5159a8f5382833b409f4c664f80e3f9a5ce12ff4a0a5f42e9bde5cba1f4d40f9"],["proto_web.data.part13",19922944,"c02ce0756bacca8da2d3aa281d965c0552501929b8ba20602f37cf2ab7103906"],["proto_web.data.part14",19922944,"7f415ff635c921b5bd2df7cf76d8fefb2691c65cbe1a23a56b8660ac77484c2d"],["proto_web.data.part15",19922944,"5d5382f24e79189a5df1b7025071a9caea4f29732577ea3e141fd16eeee21c26"],["proto_web.data.part16",19922944,"e78f9bedf0cac520b1da127bf27945c9496f7d0e23f6b3a4528d667ac0e249fd"],["proto_web.data.part17",5233826,"2b0d8118f687b2c05a61b6d63f7698513a3435120503462c1ff18813bc409176"]];
var ENGINE=[["proto_web.wasm.unityweb",11875423,"d5b1fb5524393802fb6057646f67880da4f309d2a770ede2077862915f8f366c"],["proto_web.framework.js.unityweb",91620,"ca2b4af0e01c0558023b1ff2ed32115b86f37b16bef58868873ca2b7f0ff497a"]];
async function marahFiles(parts, engine, el, progress, sleep) {
  const files = parts.concat(engine), total = files.reduce((n, f) => n + f[1], 0)
  const base = new URL('../new/', location.href)
  const urls = files.map(f => new URL('Build/' + f[0] + '?v=' + f[2].slice(0, 16), base).href)
  const result = new Array(files.length), received = files.map(() => 0)
  const message = el('message'), button = el('retry'), original = button.onclick, prompt = button.textContent
  const title = message.textContent, subtle = window.crypto && window.crypto.subtle
  const MiB = 1024 * 1024
  let next = 0, cache, paused, trying = 0, shown = -1
  function paint() {
    const ticks = Math.floor(800 * received.reduce((a,b) => a+b, 0) / total)
    if (ticks !== shown) { shown = ticks; progress(ticks / 1000) }
  }
  function status() {
    message.textContent = paused ? 'التحميل متوقف مؤقتًا' : trying ? 'نكمّل من آخر جزء' : title
  }
  function waitForNetwork() {
    if (!paused) {
      paused = new Promise(resolve => {
        function resume() {
          window.removeEventListener('online', resume)
          button.onclick = original; button.textContent = prompt; button.hidden = true
          paused = null; status(); resolve()
        }
        button.textContent = 'كمّل التحميل'; button.hidden = false; button.onclick = resume
        window.addEventListener('online', resume)
      })
      status()
    }
    return paused
  }
  async function matches(bytes, expected) {
    if (!subtle) return true
    const digest = new Uint8Array(await subtle.digest('SHA-256', bytes))
    return Array.from(digest, c => c.toString(16).padStart(2, '0')).join('') === expected
  }
  // Only cache verified, public game files, and only when there is ample space.
  // Never enumerate player data or caches from other apps on the same origin.
  try {
    if (subtle && window.caches && navigator.storage && navigator.storage.estimate) {
      const space = await navigator.storage.estimate()
      if (space.quota - space.usage > 4 * total) {
        cache = await caches.open('marah-build-v1:' + base.pathname)
        for (const key of await cache.keys()) if (!urls.includes(key.url)) await cache.delete(key)
      }
    }
  } catch { cache = null }

  async function get(i) {
    const [,size,hash] = files[i], url = urls[i]
    if (cache) {
      try {
        const saved = await cache.match(url)
        if (saved) {
          const blob = await saved.blob()
          if (blob.size === size && await matches(await blob.arrayBuffer(), hash)) {
            received[i] = size; result[i] = blob; paint(); return
          }
          await cache.delete(url)
        }
      } catch { cache = null }
    }
    const bytes = new Uint8Array(size)
    let span = MiB, failures = 0, mismatches = 0
    while (received[i] < size) {
      if (paused) await paused
      // A local copy can work even if the device reports it is offline.
      const from = received[i], to = Math.min(size - 1, from + span - 1), start = performance.now()
      const control = new AbortController()
      let timer, reader
      function tick() {
        clearTimeout(timer)
        timer = setTimeout(() => control.abort(), 60000)
      }
      try {
        const headers = (from || to+1 < size) ? {Range: 'bytes=' + from + '-' + to} : {}
        tick()
        const res = await fetch(url, {headers, signal:control.signal, cache:'no-store'})
        let end
        if (res.status === 206) {
          const range = res.headers.get('Content-Range')
          if (range !== 'bytes ' + from + '-' + to + '/' + size) throw Error('range')
          end = to+1
        } else if (res.status === 200) {
          // Some hosts ignore Range. Replace this file only, never append a duplicate prefix.
          received[i] = 0; end = size
        } else throw Error('HTTP ' + res.status)
        reader = res.body.getReader()
        while (true) {
          tick()
          const chunk = await reader.read()
          if (chunk.done) break
          if (received[i] + chunk.value.byteLength > end) throw Error('oversize')
          bytes.set(chunk.value, received[i]); received[i] += chunk.value.byteLength; paint()
        }
        if (received[i] !== end) throw Error('short read')
        clearTimeout(timer)
        if (end === size && !await matches(bytes, hash)) {
          received[i] = 0; mismatches++; paint()
          throw Error('build changed')
        }
        const ms = Math.max(1, performance.now()-start)
        span = Math.max(MiB/4, Math.min(size, Math.floor(30000 * (end-from) / ms)))
        failures = 0
      } catch (err) {
        clearTimeout(timer); control.abort()
        if (received[i] >= size) received[i] = 0
        if (mismatches >= 2) throw Error('تغيّرت ملفات اللعبة، حدّث الصفحة.')
        span = Math.max(MiB/4, Math.floor(span/2))
        failures = received[i] > from ? 1 : failures+1
        trying++; status()
        if (failures >= 5 || navigator.onLine === false) {
          await waitForNetwork(); failures = 0
        } else await sleep(500 * Math.pow(2, failures-1))
        trying--; status()
      } finally { clearTimeout(timer); if (reader) reader.releaseLock() }
    }
    const blob = result[i] = new Blob([bytes], {type:'application/octet-stream'})
    if (cache) try { await cache.put(url, new Response(blob)) } catch { cache = null }
  }
  async function worker() { while (next < files.length) await get(next++) }
  const count = (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    (navigator.connection && navigator.connection.saveData) ? 2 : 4
  await Promise.all(Array.from({length:Math.min(count, files.length)}, worker))
  const data = new Blob(result.slice(0,parts.length))
  if (data.size !== total - engine.reduce((n,f) => n + f[1],0)) throw Error('data length')
  const blobs = [data, result[parts.length], result[parts.length+1]]
  const src = blobs.map(b => URL.createObjectURL(b))
  return { dataUrl:src[0], codeUrl:src[1], frameworkUrl:src[2], release() { src.forEach(s=>URL.revokeObjectURL(s)) } }
}
function marahGive(r,b,i){r.parsedBody=b
 if(i&&i.onProgress&&i.enableStreamingDownload)for(let o=0,S=1<<20;o<b.length;o+=S){const e=Math.min(o+S,b.length);i.onProgress({type:'progress',response:r,total:b.length,loaded:e,lengthComputable:true,chunk:b.subarray(o,e)})}
 return r}
async function marahPacks(u,i){
 let bin=/\/n30\/[\w.]+\.bin$/.test(u),c=null
 try{if(/\/n30\//.test(u)&&window.caches)c=await caches.open('marah-n30')}catch(e){}
 if(bin&&c)try{const h=await c.match(u);if(h){const b=new Uint8Array(await h.arrayBuffer());if(b.length===+h.headers.get('X-Size')){return marahGive(new Response(null,{status:200}),await marahOpen(b),i)}await c.delete(u)}}catch(e){}
 const r=await fetch(u,i);let b=new Uint8Array(await r.arrayBuffer())
 if(r.ok&&c)try{
  if(bin){const s=await navigator.storage.estimate();if(s.quota-s.usage>2e9)await c.put(u,new Response(b,{headers:{'X-Size':String(b.length)}}))}
  else if(/packs\.txt/.test(u)){const t=new TextDecoder().decode(b);for(const k of await c.keys())if(!t.includes(k.url.split('/').pop()))await c.delete(k)}
 }catch(e){}
 if(r.ok&&bin)b=await marahOpen(b)
 return marahGive(r,b,i)}
async function marahOpen(b){
 if(!window.DecompressionStream)return b
 try{
  const v=new DataView(b.buffer,b.byteOffset,b.byteLength),n=v.getInt32(4,true),E=[];let o=8,size=8
  for(let i=0;i<n;i++){const h=o;o+=2+v.getUint16(o,true);const raw=v.getInt32(o+8,true),z=v.getInt32(o+12,true),d=o+16;E.push([h,d-h,d,z,raw]);size+=d-h+raw;o=d+z}
  const out=new Uint8Array(size),w=new DataView(out.buffer);out.set(b.subarray(0,8));let p=8
  await Promise.all(E.map(([h,hl,d,z,raw])=>{const at=p+hl;out.set(b.subarray(h,d),p);w.setUint8(at-9,1);w.setInt32(at-4,raw,true);p=at+raw
   return new Response(new Blob([b.subarray(d,d+z)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(a=>{if(a.byteLength!==raw)throw Error('raw');out.set(new Uint8Array(a),at)})}))
  return out
 }catch(e){return b}}
var log=console.log;
console.log=function(){log.apply(console,arguments);var pm=/MARAH_PACK (\d+)\/(\d+)/.exec(String(arguments[0]));if(pm&&!started)progress(.94+.05*pm[1]/pm[2]);if(String(arguments[0]).indexOf('MARAH_READY')>=0)begin().catch(showError)};
if(typeof createUnityInstance!=='function')showError('Unity loader missing');else marahFiles(PARTS,ENGINE,el,progress,sleep).then(async function(files){try{return await createUnityInstance(el('c'),{cachedFetch:marahPacks,cacheControl:function(){return 'no-store'},
 dataUrl:files.dataUrl,frameworkUrl:files.frameworkUrl,codeUrl:files.codeUrl,
 streamingAssetsUrl:'StreamingAssets',companyName:'TheLastFrame',productName:'Marah',productVersion:'0.1',
 devicePixelRatio:Math.min(window.devicePixelRatio||1,(navigator.deviceMemory||8)<=4?2:3)
},function(p){progress(.8+.14*p)})}finally{files.release()}}).then(function(u){window.unityInstance=u}).catch(showError);
})();
