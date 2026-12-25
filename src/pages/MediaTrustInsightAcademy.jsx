import React from 'react';
import MediaEventGallery from './MediaEventGallery';

const title = 'Experience Golf in collaboration with The Golf Trust - Insight Academy - 14 November 2026';
const galleryFiles = [
  'DSC05958.jpg',
  'DSC05985.jpg',
  'DSC05988.jpg',
  'DSC05998.jpg',
  'DSC06014.jpg',
  'DSC06023.jpg',
  'DSC06030.jpg',
  'DSC06061.jpg',
  'DSC06065.jpg',
  'DSC06078.jpg',
  'DSC06096.jpg',
  'DSC06147.jpg',
  'DSC06151.jpg',
  'DSC06153.jpg',
  'DSC06205.jpg',
  'DSC06220.jpg',
  'DSC06267.jpg',
  'DSC06274.jpg',
  'DSC06290.jpg',
  'DSC06297.jpg',
  'DSC06306.jpg',
  'DSC06316.jpg',
  'DSC06320.jpg',
];

const photos = galleryFiles.map((fileName) => {
  const imageName = fileName.replace(/\.[^.]+$/, '');

  return {
    src: require(`../Trust/optimized/thumbs/${imageName}.webp`),
    fullSrc: require(`../Trust/optimized/full/${imageName}.webp`),
    alt: `${title} photo ${fileName}`,
  };
});

const MediaTrustInsightAcademy = () => <MediaEventGallery title={title} photos={photos} />;

export default MediaTrustInsightAcademy;
