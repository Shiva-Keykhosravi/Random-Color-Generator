
const button = document.getElementById('colorButton');
const display = document.getElementById('colorDisplay');
const body = document.body;


function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}


button.addEventListener('click', () => {
    const color1 = getRandomColor();
    const color2 = getRandomColor();


    display.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;

    display.style.opacity = 0;
    setTimeout(() => {
        display.textContent = `RGB: ${color1}, ${color2}`;
        display.style.opacity = 1;
    }, 100);

    const rgb = color1.match(/\d+/g).map(Number);
    const brightness = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
    display.style.color = brightness > 186 ? '#000' : '#fff';

    const bg1 = getRandomColor();
    const bg2 = getRandomColor();
    body.style.background = `linear-gradient(135deg, ${bg1}, ${bg2})`;
});
