// FAQ Toggle
const questions = document.querySelectorAll('.q');

questions.forEach((q) => {
  q.addEventListener('click', () => {
    const answer = q.querySelector('.answer');
    const icon = q.querySelector('span');
    const isOpen = q.classList.contains('open');

    // Close all open FAQs
    document.querySelectorAll('.q.open').forEach((openQ) => {
      openQ.classList.remove('open');
      openQ.querySelector('.answer').style.maxHeight = null;
      openQ.querySelector('span').textContent = '✚';
    });

    // Open clicked one if it was closed
    if (!isOpen) {
      q.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      icon.textContent = '✕';
    }
  });
});