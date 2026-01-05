const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container')

// AUXILIARY FUNCTIONS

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

const showCopySuccess = (copyBtn) => {
  copyBtn.classList.remove('far', 'fa-copy');
  copyBtn.classList.add('fas', 'fa-check');
  
  copyBtn.style.color = '#48bb78';

  setTimeout(() => {
    copyBtn.classList.remove('fas', 'fa-check');
    copyBtn.classList.add('far', 'fa-copy');

    copyBtn.style.color = '#64748b';
  }, 1500)
}

// EVENT LISTENERS

generateBtn.addEventListener('click', () => {
  const palette = generatePalette();
  displayPalette(palette);
} );

paletteContainer.addEventListener('click', (e) => {
  const isCopyBtn = e.target.classList.contains('copy-btn');
  const hexValue =  isCopyBtn ? (e.target.previousElementSibling.textContent) : e.target.nextElementSibling.querySelector('.hex-value').textContent;

  hexValue && navigator.clipboard.writeText(hexValue).then(() => {showCopySuccess(isCopyBtn ? e.target : e.target.nextElementSibling.querySelector('.copy-btn'))}).catch(err => console.error(err));
})