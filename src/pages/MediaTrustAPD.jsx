import React from 'react';
import MediaEventGallery from './MediaEventGallery';

const title = 'Experience Golf in collaboration with The Golf Trust - APD - 14 November 2026';
const galleryFiles = [
  'DSC06360.jpg',
  'DSC06362.jpg',
  'DSC06369.jpg',
  'DSC06377.jpg',
  'DSC06378.jpg',
  'DSC06380.jpg',
  'DSC06386.jpg',
  'DSC06388.jpg',
  'DSC06390.jpg',
  'DSC06391.jpg',
  'DSC06394.jpg',
  'DSC06401.jpg',
  'DSC06404.jpg',
  'DSC06408.jpg',
  'DSC06430.jpg',
  'DSC06436.jpg',
  'DSC06451.jpg',
  'DSC06457.jpg',
  'DSC06460.jpg',
  'DSC06463.jpg',
  'DSC06469.jpg',
  'DSC06478.jpg',
  'DSC06481.jpg',
  'DSC06487.jpg',
  'DSC06491.jpg',
  'DSC06508.jpg',
  'DSC06520.jpg',
  'DSC06535.jpg',
  'DSC06542.jpg',
  'DSC06544.jpg',
  'DSC06549.jpg',
];

const photos = galleryFiles.map((fileName) => {
  const imageName = fileName.replace(/\.[^.]+$/, '');

  return {
    src: require(`../Trust-apd/optimized/thumbs/${imageName}.webp`),
    fullSrc: require(`../Trust-apd/optimized/full/${imageName}.webp`),
    alt: `${title} photo ${fileName}`,
  };
});

const MediaTrustAPD = () => <MediaEventGallery title={title} photos={photos} />;

export default MediaTrustAPD;
