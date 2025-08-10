import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  size?: string;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ icon: IconComponent, size = '24px', color = 'currentColor' }) => {
  return <IconComponent size={size} color={color} />;
};

export default Icon;
