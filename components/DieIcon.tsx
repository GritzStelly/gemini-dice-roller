
import React from 'react';

interface DieIconProps {
  className?: string;
}

export const DieIcon: React.FC<DieIconProps> = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
    >
      <path d="M12 2L3.5 7.75L4.5 17.5L12 22L19.5 17.5L20.5 7.75L12 2ZM12 4.1L17.8 8.5L17.1 16L12 19.8L6.9 16L6.2 8.5L12 4.1ZM11 10H13V14H11V10Z" />
      <polygon points="12,4.1 17.8,8.5 12,11.3 6.2,8.5" />
      <polygon points="12,19.8 17.1,16 12,11.3 6.9,16" />
    </svg>
  );
};
