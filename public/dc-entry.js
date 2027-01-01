(() => {
  const src = new URL('./dc-intro/', document.currentScript.src)
  if (window.top !== window || src.origin !== location.origin || location.hash ||
      new URLSearchParams(location.search).has('skipIntro')) return
  try { if (sessionStorage.getItem('dc.entered') === '1') return } catch {}
  const frame = document.createElement('iframe')
  frame.title = 'Data Center introduction'
  frame.src = src.href
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;border:0;background:#090c10;'
  const root = document.getElementById('root')
  const inert = root?.inert
  const overflow = document.documentElement.style.overflow
  let closing=false, timeout
  async function close() {
    if(closing)return
    closing=true
    clearTimeout(timeout)
    window.removeEventListener('message',message)
    window.removeEventListener('keydown',escape)
    try { sessionStorage.setItem('dc.entered','1') } catch {}
    try {
      if(frame.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        await frame.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],
          {duration:860,easing:'cubic-bezier(.65,0,.22,1)',fill:'forwards'}).finished
    } catch {}
    frame.remove()
    if(root)root.inert=inert
    document.documentElement.style.overflow=overflow
  }
  function message(e) {
    if(e.origin!==location.origin || e.source!==frame.contentWindow)return
    if(e.data==='dc-ready')clearTimeout(timeout)
    if(e.data==='dc-done')close()
  }
  function escape(e){if(e.key==='Escape')close()}
  window.addEventListener('message',message)
  window.addEventListener('keydown',escape)
  timeout=setTimeout(close,12000)
  if(root)root.inert=true
  document.documentElement.style.overflow='hidden'
  document.body.append(frame)
})()
