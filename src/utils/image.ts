/* Image utilities */

export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(new Error('Failed to load image: ' + src));
    img.src = src;
  });
};

export const getImageDimensions = (src: string): Promise<{ width: number, height: number }> => {
  return loadImage(src).then(img => ({ width: img.width, height: img.height }));
};