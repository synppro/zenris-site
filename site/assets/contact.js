(() => {
  'use strict'
  const form=document.querySelector('#request')
  const field=id=>form.querySelector('#'+id)
  const topics=Array.from(form.querySelectorAll('.topics input'))
  const interest=new URLSearchParams(location.search).get('interes')
  if(topics.some(t=>t.id===interest)) topics.forEach(t=>t.checked=t.id===interest)
  const info=field('sent'), draft=field('draft')
  const questions={
    demo:'Aș dori o demonstrație ZenRIS pentru echipa mea.',
    licente:'Aș dori informații despre licențierea ZenRIS.',
    integrari:'Mă interesează integrarea ZenRIS cu sistemele instituției.'
  }
  function compose(){
    const selected=topics.filter(t=>t.checked)
    const value=id=>field(id).value.trim()
    return {
      subject:['Solicitare ZenRIS',selected.map(t=>t.value).join(', ')].filter(Boolean).join(' · '),
      body:['Bună ziua,','Vă scriu din partea instituției '+value('org')+'.',
        selected.map(t=>questions[t.id]).join('\n')||'Aș dori mai multe informații despre ZenRIS.',
        value('note'),'Mă puteți contacta la '+value('reply')+'.','Mulțumesc,\n'+value('person')].filter(Boolean).join('\n\n')
    }
  }
  form.addEventListener('input',e=>{
    e.target.setCustomValidity('')
    info.textContent=''
    draft.hidden=true
    draft.value=''
  })
  function valid(){
    for(const input of form.querySelectorAll('input[required]')) input.setCustomValidity(input.value.trim()?'':'Completează acest câmp.')
    return form.reportValidity()
  }
  form.onsubmit=e=>{
    e.preventDefault()
    if(!valid())return
    const {subject,body}=compose()
    info.textContent='Trimite mesajul din aplicația ta de e-mail. Dacă nu se deschide, copiază textul și trimite-l la hello@zenmd.ro.'
    location.href='mailto:hello@zenmd.ro?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
  field('copymsg').onclick=async()=>{
    if(!valid())return
    const {body}=compose()
    try {
      await navigator.clipboard.writeText(body)
      info.textContent='Mesaj copiat. Îl poți trimite la hello@zenmd.ro.'
    } catch {
      draft.hidden=false
      draft.value=body
      draft.focus()
      draft.select()
      info.textContent='Copiază textul selectat și trimite-l la hello@zenmd.ro.'
    }
  }
})()
