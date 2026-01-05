const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container')

const generateRandomColor = () => {
  const chars = '0123456789ABCDEF'
  let color = '#';

  for(let i = 0; i < 6; i++) {
    color += chars[Math.floor(Math.random() * 16)]
  }

  return color;
}

const generatePalette = () => {
  const palette = [];

  for(let i = 0; i < 5; i++) {
    palette.push(generateRandomColor());
  }

  return palette
};

const displayPalette = (palette) => {
  colorBoxes = document.querySelectorAll('.color-box');

  colorBoxes.forEach((box, i) => {
    const color = palette[i];
    console.log(color);
    const colorBox = box.querySelector('.color');
    const hexContainer = box.querySelector('.hex-value');

    colorBox.style.backgroundColor = color;
    hexContainer.textContent = color;
  })
};


// EVENT LISTENERS
generateBtn.addEventListener('click', () => {
  const palette = generatePalette();
  displayPalette(palette);
} );

paletteContainer.addEventListener('click', (e) => {
  const hexValue = e.target.classList.contains('copy-btn') ? (e.target.previousElementSibling.textContent) : '';

  hexValue && navigator.clipboard.writeText(hexValue).then(showCopySuccess).catch(err => console.error(err));
})