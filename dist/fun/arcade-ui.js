(() => {
  const $ = id => document.getElementById(id);
  if (!$('route').children.length) return;
  function control(id, text, label, path) {
    const button = document.createElement('button');
    button.id = id;
    button.className = 'pill';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20"><path fill="currentColor" stroke="none" d="'+path+'"/></svg><span>'+text+'</span>';
    return button;
  }
  const brand = $('brand');
  brand.className = 'pill';
  brand.textContent = '← Overview';
  const group = document.createElement('div');
  group.className = 'site-controls';
  brand.before(group);
  try {
    if (parent !== window && parent.document.getElementById('campus')) {
      const site = control('site-toggle','Site','Show site navigation','M1 3h18v3H1zM1 9h18v3H1zM1 15h18v3H1z');
      site.setAttribute('aria-expanded','false');
      site.onclick = async () => {
        if (document.fullscreenElement) await document.exitFullscreen();
        const open = parent.toggleSiteNav();
        site.setAttribute('aria-expanded',String(open));
        site.title = open?'Hide site navigation':'Show site navigation';
        site.setAttribute('aria-label',site.title);
      };
      group.append(site);
    }
  } catch { /* External embeds keep their own site navigation. */ }
  group.append(brand);
  const story = $('story'), description = $('description'), title = story.querySelector('h1');
  const details = document.createElement('button');
  details.id = 'details-toggle';
  details.className = 'pill';
  details.setAttribute('aria-controls','description');
  title.after(details);
  function showDetails(open) {
    details.textContent = open?'−':'+';
    details.title = open ? 'Hide description' : 'Show description';
    details.setAttribute('aria-label', details.title);
    details.setAttribute('aria-expanded', String(open));
    description.hidden = !open;
    const bank = story.querySelector('.bank');
    if (bank) bank.hidden = !open;
  }
  details.onclick = () => showDetails(description.hidden);
  $('actions').addEventListener('click', event => {
    if (event.target.closest('.unfold')) showDetails(false);
  });
  title.setAttribute('aria-live','polite');
  function update() {
    showDetails(false);
    story.scrollTop = 0;
  }
  update();
  new MutationObserver(update).observe(story,{attributes:true,attributeFilter:['data-at']});
  $('map').setAttribute('aria-label','Tour map');
  $('map').title = 'Tour map';
  story.addEventListener('wheel',event=>{
    if (story.scrollHeight > story.clientHeight) event.stopPropagation();
  });
  document.addEventListener('keydown',event=>{
    if (event.key === 'Escape' && !description.hidden && $('route').hidden && !window.swBusy?.()
        && !document.querySelector('.immersive')) {
      event.stopPropagation();
      showDetails(false);
      details.focus();
    }
  });
})();
