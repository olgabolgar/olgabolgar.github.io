'use strict';
const viewer = document.querySelector('#viewer');
const img = document.querySelector('#viewer-image');
const title = document.querySelector('#viewer-title');
const detail = document.querySelector('#viewer-detail');
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('a.artwork')) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.title;
      detail.textContent = link.dataset.detail;
      img.alt = link.dataset.title;
      img.src = link.href;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { img.removeAttribute('src'); });
}
