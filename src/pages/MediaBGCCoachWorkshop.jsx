import React from 'react';
import MediaEventGallery from './MediaEventGallery';

const title = 'Inclusive Golf Coach Education Programme - The Golf Trust - 15 & 16 November 2026';
const galleryFiles = [
  'C5Y00002.jpg',
  'C5Y00009.jpg',
  'C5Y00020 (1).jpg',
  'C5Y00020.jpg',
  'C5Y00030.jpg',
  'C5Y00031.jpg',
  'C5Y00039.jpg',
  'C5Y00084.jpg',
  'C5Y00114.jpg',
  'C5Y00121 (1).jpg',
  'C5Y00132.jpg',
  'C5Y00149.jpg',
  'C5Y00241.jpg',
  'C5Y00258.jpg',
  'C5Y00264.jpg',
  'C5Y00278 (1).jpg',
  'C5Y00358 (1).jpg',
  'C5Y00361.jpg',
  'C5Y00363.jpg',
  'C5Y00367.jpg',
  'C5Y00370.jpg',
  'C5Y00371.jpg',
  'C5Y00388.jpg',
  'C5Y00400.jpg',
  'C5Y00500.jpg',
  'C5Y00531.jpg',
  'C5Y00577.jpg',
  'C5Y00656.jpg',
  'C5Y00689.jpg',
  'C5Y00830.jpg',
  'C5Y01117.jpg',
  'C5Y01128.jpg',
  'C5Y01136.jpg',
  'C5Y01371.jpg',
  'C5Y01500.jpg',
  'C5Y01503.jpg',
  'DSC00044.jpg',
  'DSC00046.jpg',
  'DSC00053.jpg',
  'DSC00061.jpg',
  'DSC00162.jpg',
  'DSC00163.jpg',
  'DSC00167.jpg',
  'DSC00193.jpg',
  'DSC00199.jpg',
  'DSC00225.jpg',
  'DSC00241.jpg',
  'DSC00246.jpg',
  'DSC00253.jpg',
  'DSC00279.jpg',
  'DSC00282.jpg',
  'DSC00288.jpg',
  'DSC00291.jpg',
  'DSC00294.jpg',
  'DSC00295.jpg',
  'DSC00297.jpg',
  'DSC00301.jpg',
  'DSC00323.jpg',
  'DSC00324.jpg',
  'DSC00326.jpg',
];

const photos = galleryFiles.map((fileName) => {
  const imageName = fileName.replace(/\.[^.]+$/, '');

  return {
    src: require(`../BGC/optimized/thumbs/${imageName}.webp`),
    fullSrc: require(`../BGC/optimized/full/${imageName}.webp`),
    alt: `${title} photo ${fileName}`,
  };
});

const MediaBGCCoachWorkshop = () => <MediaEventGallery title={title} photos={photos} />;

export default MediaBGCCoachWorkshop;
