// Careers: "Apply now" opens the application form on this page (same theme). The site has no server, so
// Submit prepares an email draft to the team and the applicant attaches the résumé they selected.
// Without JavaScript the link still opens the existing online application form.
(()=>{const dlg=document.getElementById('apply-dialog');if(!dlg||!dlg.showModal)return;
 const form=dlg.querySelector('form'),roleOut=dlg.querySelector('[data-apply-role]'),err=dlg.querySelector('.apply-error'),
  drop=dlg.querySelector('[data-drop]'),fileOut=dlg.querySelector('[data-file]');
 const showFile=()=>{const f=form.resume.files[0];fileOut.hidden=!f;fileOut.textContent=f?'Selected: '+f.name:'';drop.classList.toggle('has-file',!!f)};
 document.querySelectorAll('[data-apply]').forEach(card=>card.addEventListener('click',e=>{e.preventDefault();
  const role=card.querySelector('b').textContent.trim();form.reset();showFile();err.hidden=true;form.role.value=role;roleOut.textContent=role;
  dlg.showModal();form.name.focus()}));
 form.resume.addEventListener('change',showFile);
 ['dragenter','dragover'].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.add('is-over')}));
 ['dragleave','drop'].forEach(n=>drop.addEventListener(n,()=>drop.classList.remove('is-over')));
 drop.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files.length){form.resume.files=e.dataTransfer.files;showFile()}});
 form.addEventListener('submit',e=>{if(e.submitter&&e.submitter.value==='cancel')return;
  const miss=[];if(!form.name.value.trim())miss.push('name');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()))miss.push('a valid email');
  if(!/^[0-9 ()-]{6,}$/.test(form.phone.value.trim()))miss.push('phone number');
  if(!form.resume.files.length)miss.push('your résumé');
  if(miss.length){e.preventDefault();err.textContent='Please add '+miss.join(', ')+'.';err.hidden=false;return}
  const f=form.resume.files[0];
  const lines=['Application: '+form.role.value,'','Name: '+form.name.value.trim(),'Email: '+form.email.value.trim(),'Phone: '+form.code.value+' '+form.phone.value.trim(),'','Résumé: '+f.name+' (attached)'];
  location.href='mailto:info@subtleweighelectric.com?subject='+encodeURIComponent('Application – '+form.role.value)+'&body='+encodeURIComponent(lines.join('\n'))});
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});})();
