document.getElementById('year').textContent = new Date().getFullYear();

const tabs = document.querySelector('.sitebar nav');
const current = tabs.querySelector('[aria-current]');
tabs.scrollLeft = current.offsetLeft + current.offsetWidth / 2 - tabs.clientWidth / 2;
