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
    palette.push(generateRandomColor);
  }

  return palette
};

generateBtn.addEventListener('click', generatePalette);