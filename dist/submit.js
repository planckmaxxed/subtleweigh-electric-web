// Only an explicit click on the review screen sends the reviewed snapshot.
window.submitReview = function({button, edit, status, data, onSuccess}) {
  const id = crypto.randomUUID()
  const label = button.textContent
  button.disabled = edit.disabled = false
  status.textContent = ''
  data.set('requestId',id)
  button.onclick = async () => {
    if(button.disabled)return
    const form = document.querySelector(data.get('kind')==='application'?'#entry':'#project-enquiry')
    const dialog = button.closest('dialog')
    const preventClose = event => event.preventDefault()
    const close = dialog?.querySelector('#closeApplication')
    if(close) close.disabled=true
    dialog?.addEventListener('cancel',preventClose)
    form.inert=true
    button.disabled = edit.disabled = true
    button.textContent = 'Submitting…'
    status.textContent = 'Sending your details…'
    let result
    try {
      const response = await fetch('/.netlify/functions/submit', {
        method:'POST', headers:{'X-Site-Form':'1'}, body:data, signal:AbortSignal.timeout(30000)
      })
      result = await response.json().catch(()=>({}))
      if(response.status!==202 || !result.reference) {
        status.textContent = response.status===429 ? 'Please wait a minute before trying again.' :
          result.error || 'Submission could not be confirmed. Please retry or email us directly.'
        return
      }
    } catch {
      status.textContent='Submission could not be confirmed. Check your connection and retry.'
      return
    } finally {
      form.inert=false
      if(close) close.disabled=false
      dialog?.removeEventListener('cancel',preventClose)
      if(!result?.reference){
        button.textContent = label
        button.disabled = edit.disabled = false
      }
    }
    status.textContent = 'Received. Your reference is '+result.reference.slice(0,12).toUpperCase()+'.'
    button.textContent = 'Submitted'
    button.onclick = null
    onSuccess()
  }
}
