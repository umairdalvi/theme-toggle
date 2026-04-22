document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggle');

  toggle.addEventListener('change', () => {
    localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
  });

  const theme = localStorage.getItem('theme');

  toggle.checked = theme === 'dark';
});
