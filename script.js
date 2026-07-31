const dialog = document.getElementById('booking');
const form = document.getElementById('appointment-form');
document.querySelectorAll('.open-booking').forEach(button => button.addEventListener('click', () => dialog.showModal()));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
form.addEventListener('submit', event => {
  event.preventDefault();
  form.hidden = true;
  dialog.querySelector('.success').hidden = false;
});
