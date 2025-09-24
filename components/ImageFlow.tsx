import React from 'react';
import ImageShowcase from './ImageShowcase';

const ImageFlow: React.FC = () => {
  return (
    <div className="relative flex items-center justify-center [transform-style:preserve-3d]">
      <ImageShowcase />
    </div>
  );
};

export default ImageFlow;
