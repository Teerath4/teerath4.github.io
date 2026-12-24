// Click any picture or chart to see all of it, full screen.
// Close with the button, the Escape key or a click anywhere.
// Without JavaScript, a picture's link simply opens the file.
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.setAttribute('aria-label', 'Full picture');
viewer.innerHTML = '<div class="viewer-picture"></div><button type="button">Close</button>';
viewer.addEventListener('click', () => viewer.close());
document.body.append(viewer);

document.querySelectorAll('.zoom').forEach((item) => {
  item.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const picture = item.querySelector('img, svg').cloneNode(true);
    picture.removeAttribute('loading');
    viewer.querySelector('.viewer-picture').replaceChildren(picture);
    viewer.showModal();
  });
});
