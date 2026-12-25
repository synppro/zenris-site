(()=>{
  const key='zenris-statistici'
  const preference=document.cookie.split('; ').find(v=>v.startsWith(key+'='))?.split('=')[1]
  const panel=document.createElement('aside')
  panel.className='stats-panel'
  panel.setAttribute('aria-label','Statistici opționale')
  panel.innerHTML=`<p>Putem folosi cookie-uri Google Analytics pentru a afla ce pagini sunt utile? <a href="/confidentialitate/#statistici">Detalii</a></p>
    <div><button type="button" value="no">Refuz</button><button type="button" value="yes">Accept</button></div>`
  panel.hidden=['yes','no'].includes(preference)
  document.body.append(panel)
  const settings=document.createElement('button')
  settings.type='button'
  settings.className='stats-settings'
  settings.textContent='Setări statistici'
  document.querySelector('.end-links .to-top').before(settings)
  settings.onclick=()=>{
    panel.hidden=false
    panel.querySelector('button').focus()
  }

  let loaded=false
  function loadAnalytics(){
    if(loaded)return
    loaded=true
    window.dataLayer=window.dataLayer||[]
    window.gtag=function(){window.dataLayer.push(arguments)}
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    window.gtag('set',{page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0],allow_google_signals:false,allow_ad_personalization_signals:false})
    window.gtag('js',new Date())
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'})
    const script=document.createElement('script')
    script.async=true
    script.src='https://www.googletagmanager.com/gtm.js?id=GTM-KQQCKJLC'
    document.head.append(script)
  }

  panel.onclick=e=>{
    if(!e.target.matches('button'))return
    const choice=e.target.value
    document.cookie=key+'='+choice+'; Path=/; Max-Age=15552000; SameSite=Lax; Secure'
    panel.hidden=true
    if(choice==='yes')loadAnalytics()
    else if(loaded){
      window['ga-disable-G-G685GKGV5X']=true
      window.gtag('consent','update',{analytics_storage:'denied'})
      for(const cookie of document.cookie.split('; ')){
        const name=cookie.split('=')[0]
        if(!/^_ga($|_)/.test(name))continue
        for(const domain of ['','; Domain=zenris.ro'])document.cookie=name+'=; Max-Age=0; Path=/'+domain
      }
      location.reload()
    }
  }
  if(preference==='yes')loadAnalytics()
})()
