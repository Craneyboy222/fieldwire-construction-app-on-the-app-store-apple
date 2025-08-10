import React from 'react';
import classNames from 'classnames';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium', className }) => {
  const sizeClasses = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12',
    large: 'h-16 w-16'
  };

  return (
    <img
      src={src}
      alt={alt}
      className={classNames(
        'rounded-full',
        sizeClasses[size],
        className
      )}
    />
  );
};

export default Avatar;