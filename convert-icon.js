const sharp = require('sharp');

sharp('/Users/nickazish/Downloads/help-2.svg')
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile('/Users/nickazish/Downloads/help-2.png')
  .then(() => {
    console.log('✓ Icon converted to PNG: /Users/nickazish/Downloads/help-2.png');
  })
  .catch(err => {
    console.error('Error converting icon:', err);
    process.exit(1);
  });
