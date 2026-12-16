const observer = new ResizeObserver(entries => {
  for (const entry of entries) {
    const sheet = entry.target.closest('.sheet');
    sheet.classList.toggle('scrollable', sheet.scrollWidth > sheet.clientWidth + 1);
  }
});
for (const sheet of document.querySelectorAll('.model-tables .sheet')) {
  observer.observe(sheet);
  observer.observe(sheet.querySelector('table'));
}
