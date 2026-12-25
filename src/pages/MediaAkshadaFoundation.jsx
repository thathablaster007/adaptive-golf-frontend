import React from 'react';
import MediaEventGallery from './MediaEventGallery';

const title = 'Discover Golf at Bangalore Golf Club - Akshada Foundation - 15 November 2026';
const galleryFiles = [
  'DSC00063.jpg',
  'DSC00069.jpg',
  'DSC00074.jpg',
  'DSC00075.jpg',
  'DSC00076.jpg',
  'DSC00079.jpg',
  'DSC00080.jpg',
  'DSC00084.jpg',
  'DSC00096.jpg',
  'DSC00103.jpg',
  'DSC00107.jpg',
  'DSC00122.jpg',
  'DSC00128.jpg',
  'DSC00131.jpg',
];

const photos = galleryFiles.map((fileName) => {
  const imageName = fileName.replace(/\.[^.]+$/, '');

  return {
    src: require(`../akshada/optimized/thumbs/${imageName}.webp`),
    fullSrc: require(`../akshada/optimized/full/${imageName}.webp`),
    alt: `${title} photo ${fileName}`,
  };
});

const MediaAkshadaFoundation = () => <MediaEventGallery title={title} photos={photos} />;

export default MediaAkshadaFoundation;
