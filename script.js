// Opens a figure full size when it is clicked. Without JavaScript the link
// simply opens the picture itself. Press Escape or click anywhere to close.
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.innerHTML = '<button type="button">Close</button><img alt="">';
viewer.addEventListener('click', () => viewer.close());
document.body.append(viewer);

document.querySelectorAll('a.zoom').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const small = link.querySelector('img');
    const big = viewer.querySelector('img');
    big.src = link.href;
    big.alt = small.alt;
    big.className = small.className;
    viewer.showModal();
  });
});
