const note = document.querySelector('.sticky-note');
let isDragging = false;
let offsetX, offsetY;

note.addEventListener('mousedown', (e) => {
    if(e.target.tagName === 'TEXTAREA') return;
    isDragging = true;
    offsetX = e.clientX - note.offsetLeft;
    offsetY = e.clientY - note.offsetTop;
    // Set position to absolute if not already
    note.style.position = 'absolute';
    note.style.zIndex = 1000;
});

document.addEventListener('mousemove', (e) => {
    if(!isDragging) return;
    note.style.left = e.clientX - offsetX + 'px';
    note.style.top = e.clientY - offsetY + 'px';
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});