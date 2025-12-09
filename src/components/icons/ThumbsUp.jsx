import React from 'react';
import thumbsSvg from '../../../public/thumbs.svg';

export const ThumbsUp = ({ className = '' }) => (
  <img 
    src={thumbsSvg} 
    alt="Thumbs up" 
    className={`w-12 h-12 ${className}`} 
  />
);