// Show best scores on the exams overview page.
document.querySelectorAll('[data-exam]').forEach((el) => {
  try {
    const r = JSON.parse(localStorage.getItem('fin401:exam:' + el.dataset.exam));
    if (r) el.querySelector('.exam-best').textContent = `Best: ${r.best}/${r.total} (${Math.round((100 * r.best) / r.total)}%)`;
  } catch (e) {}
});
