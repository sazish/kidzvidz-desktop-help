const sharp = require('sharp');

const svgIcon = `
<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <!-- Large question mark with transparency background -->
  <text x="256" y="350" font-size="320" font-weight="900" font-family="Arial, sans-serif" fill="#0099cc" text-anchor="middle" dominant-baseline="central">?</text>
</svg>
`;

sharp(Buffer.from(svgIcon))
  .resize(512, 512)
  .png()
  .toFile('/Users/nickazish/kidzvidz_c/assets/icon.png')
  .then(() => {
    console.log('✓ Icon created - question mark only, no background');
  })
  .catch(err => {
    console.error('Error creating icon:', err);
    process.exit(1);
  });
