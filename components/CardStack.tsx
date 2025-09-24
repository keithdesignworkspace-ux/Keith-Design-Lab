import React, { useState, useEffect } from 'react';

interface CardStackProps {
  direction: 'left' | 'right';
}

const keywords = ['minimal', 'architecture', 'abstract', 'nature', 'texture', 'minimalist', 'lines'];
const cardCount = 5;

const getRandomKeyword = () => keywords[Math.floor(Math.random() * keywords.length)];

const generateImageUrl = (width: number, height: number) => {
  return `https://source.unsplash.com/random/${width}x${height}?${getRandomKeyword()}&sig=${Math.random()}`;
};

// Tighter configuration for 5 cards
const cardConfigs = [
  { tx: 0,  hoverTx: 0 },
  { tx: 8, hoverTx: 25 },
  { tx: 16, hoverTx: 50 },
  { tx: 24, hoverTx: 75 },
  { tx: 32, hoverTx: 100 },
];

const placeholderColorsLight = ['#e5e7eb', '#d1d5db', '#9ca3af', '#6b7280', '#4b5563'];
const placeholderColorsDark = ['#374151', '#4b5563', '#6b7280', '#9ca3af', '#d1d5db'];

const CardStack: React.FC<CardStackProps> = ({ direction }) => {
  const isLeft = direction === 'left';
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  
  useEffect(() => {
    const urls = Array.from({ length: cardCount }, () => generateImageUrl(640, 400));
    // Preload images to ensure they are cached before displaying
    let loadedCount = 0;
    urls.forEach(url => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === cardCount) {
          setImageUrls(urls);
        }
      };
    });
  }, []);

  return (
    <div className="relative group w-48 h-32 sm:w-64 sm:h-40 xl:w-80 xl:h-52 [transform-style:preserve-3d]">
      {cardConfigs.map((config, index) => {
        const sign = isLeft ? -1 : 1;
        
        const initialTransform = `[transform:translateX(${sign * config.tx}px)_rotateY(${sign * 30}deg)]`;
        const hoverTransform = `group-hover:[transform:translateX(${sign * config.hoverTx}px)_rotateY(${sign * 35}deg)]`;

        const placeholderColor = isLeft ? placeholderColorsLight[index] : placeholderColorsDark[index];
        const imageUrl = imageUrls[index];

        return (
          <div
            key={index}
            className={`absolute w-full h-full rounded-lg shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] border border-black/20 bg-cover bg-center ${initialTransform} ${hoverTransform}`}
            style={{
              backgroundColor: placeholderColor,
              backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
              zIndex: cardConfigs.length - index,
            }}
          />
        );
      })}
    </div>
  );
};

export default CardStack;