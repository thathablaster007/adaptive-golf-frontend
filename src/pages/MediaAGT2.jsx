import React from 'react';
import MediaEventGallery from './MediaEventGallery';

const title = '2nd India Adaptive Golf Open 2026';
const galleryFiles = [
  'C5Y00002.jpg',
  'C5Y00008.jpg',
  'C5Y00017.jpg',
  'C5Y00023.jpg',
  'C5Y00044.jpg',
  'C5Y00050.jpg',
  'C5Y00061.jpg',
  'C5Y00068.jpg',
  'C5Y00109.jpg',
  'C5Y00137.jpg',
  'C5Y00164.jpg',
  'C5Y00171.jpg',
  'C5Y00185.jpg',
  'TVK00003.jpg',
  'TVK00004.jpg',
  'TVK00006.jpg',
  'TVK00009.jpg',
  'TVK00013.jpg',
  'TVK00016.jpg',
  'TVK00023.jpg',
  'TVK00027.jpg',
  'TVK00031.jpg',
  'TVK00034.jpg',
  'TVK00040.jpg',
  'TVK00046.jpg',
  'TVK00048.jpg',
  'TVK00052.jpg',
  'TVK00060.jpg',
  'TVK00075.jpg',
  'TVK00080.jpg',
  'TVK00148.jpg',
  'TVK00157.jpg',
  'TVK00165.jpg',
  'TVK00194.jpg',
  'TVK00252.jpg',
  'TVK00254.jpg',
  'TVK00266.jpg',
  'TVK00279.jpg',
  'TVK00281.jpg',
  'TVK00288.jpg',
  'TVK00297.jpg',
  'TVK00300.jpg',
  'TVK00305.jpg',
  'TVK00326.jpg',
  'TVK00328.jpg',
  'TVK00329.jpg',
  'TVK00330.jpg',
  'TVK00331.jpg',
  'TVK00332.jpg',
  'TVK00333.jpg',
  'TVK00334.jpg',
  'TVK00336.jpg',
  'TVK00337.jpg',
  'TVK00338.jpg',
  'TVK00339.jpg',
  'TVK00340.jpg',
  'TVK00342.jpg',
  'TVK00343.jpg',
  'TVK00346.jpg',
];

const photos = galleryFiles.map((fileName) => {
  const imageName = fileName.replace(/\.[^.]+$/, '');

  return {
    src: require(`../AGT2/optimized/thumbs/${imageName}.webp`),
    fullSrc: require(`../AGT2/optimized/full/${imageName}.webp`),
    alt: `${title} photo ${fileName}`,
  };
});

const MediaAGT2 = () => <MediaEventGallery title={title} photos={photos} />;

export default MediaAGT2;
