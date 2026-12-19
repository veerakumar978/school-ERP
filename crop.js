// crop.js
const jimpModule = require('jimp');
const Jimp = jimpModule.Jimp || jimpModule;

async function processImage() {
  console.log("Loading original image...");
  const image = await Jimp.read('C:/Users/veera/.gemini/antigravity-ide/brain/f081ceab-c5b8-45c3-9dc6-4b2cfe5af46b/media__1785667315939.png');
  
  const width = image.bitmap.width;
  const height = image.bitmap.height;
  console.log(`Original dimensions: ${width}x${height}`);
  
  let top = height;
  let bottom = 0;
  let left = width;
  let right = 0;
  
  image.scan(0, 0, width, height, function(x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx+1];
    const b = this.bitmap.data[idx+2];
    
    // Check if pixel is NOT white (all channels > 245) AND NOT black (all channels < 30)
    const isWhite = (r > 245 && g > 245 && b > 245);
    const isBlack = (r < 30 && g < 30 && b < 30);
    
    if (!isWhite && !isBlack) {
      if (y < top) top = y;
      if (y > bottom) bottom = y;
      if (x < left) left = x;
      if (x > right) right = x;
    }
  });
  
  console.log(`Crest detected boundary - Top: ${top}, Bottom: ${bottom}, Left: ${left}, Right: ${right}`);
  
  const padding = 5;
  const cropX = Math.max(0, left - padding);
  const cropY = Math.max(0, top - padding);
  const cropWidth = Math.min(width - cropX, (right - left) + 2 * padding);
  const cropHeight = Math.min(height - cropY, (bottom - top) + 2 * padding);
  
  console.log(`Cropping to crest: ${cropWidth}x${cropHeight} at (${cropX}, ${cropY})`);
  image.crop({ x: cropX, y: cropY, w: cropWidth, h: cropHeight });
  
  // Make any remaining white background transparent
  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx+1];
    const b = this.bitmap.data[idx+2];
    
    if (r > 230 && g > 230 && b > 230) {
      this.bitmap.data[idx+3] = 0; // Transparent
    }
  });
  
  await image.write('school_logo.png');
  console.log("Crest cropped and transparency applied successfully!");
}

processImage().catch(err => {
  console.error("Error processing image:", err);
});
