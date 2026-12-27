document.getElementById('year').textContent = new Date().getFullYear();

const openGuide = () => {
  const guide = location.hash.startsWith('#tool-') && document.getElementById(location.hash.slice(1));
  if (!guide) return;
  guide.open = true;
  guide.scrollIntoView();
};
addEventListener('hashchange', openGuide);
addEventListener('load', openGuide);

const tabs = document.querySelector('.sitebar nav');
const current = tabs.querySelector('[aria-current]');
tabs.scrollLeft = current.offsetLeft + current.offsetWidth / 2 - tabs.clientWidth / 2;

fetch('/tools/', { method: 'HEAD' }).then((answer) => {
  if (answer.ok) document.querySelectorAll('[data-toolkit]').forEach((link) => { link.href = '/tools/'; });
}).catch(() => {});
