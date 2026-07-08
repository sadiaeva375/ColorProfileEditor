import { parse } from 'icc';

export function extractICCProfile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = function (e) {
      const buffer = e.target.result;
      const bytes = new Uint8Array(buffer);

      try {
        const iccData = findICCProfile(bytes);
        if (iccData) {
          const profile = parse(iccData);
          resolve(profile.description || 'Unknown Profile');
        } else {
          resolve('sRGB (assumed)');
        }
      } catch (err) {
        resolve('sRGB (assumed)');
      }
    };

    reader.readAsArrayBuffer(file);
  });
}

function findICCProfile(bytes) {
  // JPEG ICC profiles start with APP2 marker (0xFF, 0xE2)
  for (let i = 0; i < bytes.length - 2; i++) {
    if (bytes[i] === 0xFF && bytes[i + 1] === 0xE2) {
      const length = (bytes[i + 2] << 8) | bytes[i + 3];
      const iccStart = i + 2 + 14;
      return bytes.slice(iccStart, i + 2 + length);
    }
  }
  return null;
}