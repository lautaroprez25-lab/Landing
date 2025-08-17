document.querySelector('.cta-button').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('#registro').scrollIntoView({ behavior: 'smooth' });
});
