const fs = require('fs');
const path = require('path');

// Create build directory if it doesn't exist
const buildDir = path.join(__dirname, 'build');
if (!fs.existsSync(buildDir)) {
  fs.mkdirSync(buildDir, { recursive: true });
}

// Create a simple SVG icon
const iconSvg = `<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <rect width="256" height="256" rx="64" fill="#0067c0"/>
  <path d="M128 64L64 96V160C64 186.51 93.73 208 128 208C162.27 208 192 186.51 192 160V96L128 64Z" stroke="white" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="128" cy="128" r="24" fill="white"/>
  <path d="M104 112L88 96M152 112L168 96" stroke="white" stroke-width="8" stroke-linecap="round"/>
</svg>`;

// Write SVG as placeholder for icon.ico (electron-builder will handle conversion if needed)
fs.writeFileSync(path.join(buildDir, 'icon.svg'), iconSvg);

// Create a simple PNG icon (Base64 encoded 16x16 blue square as placeholder)
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAA0SURBVDiN7ZMxDgAgCANL/v9l3RwcBZpojC4OHloKiAFHLaEJKi6igAqnU/AV9M0r8AL+VQ+jDhD/X0LJqwAAAABJRU5ErkJggg==';
const pngBuffer = Buffer.from(pngBase64, 'base64');
fs.writeFileSync(path.join(buildDir, 'tray-icon.png'), pngBuffer);

console.log('Build resources created successfully!');
console.log('Note: For production, replace build/icon.svg with a proper .ico file.');
