(() => {
  const form = document.querySelector('.vale-form');
  const preview = document.querySelector('.vale-brief');
  let brief = '';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    brief = `STUDIO VALE — PROJECT BRIEF\n\nProject: ${data.get('type')}\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nLocation: ${data.get('location')}\nBudget: ${data.get('budget')}\n\n${data.get('brief')}\n\nConcept portfolio preview. No enquiry has been sent.`;
    preview.querySelector('pre').textContent = brief;
    preview.hidden = false;
    preview.focus({preventScroll: true});
    preview.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center'});
  });
  form.addEventListener('input', () => { preview.hidden = true; });
  document.querySelector('.vale-download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([brief], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url; link.download = 'studio-vale-project-brief.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
