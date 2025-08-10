import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, loop = false, className = '' }) => {
  return (
    <video src={src} controls={controls} autoPlay={autoPlay} loop={loop} className={`rounded ${className}`} aria-label="Video content">
      Your browser does not support the video tag.
    </video>
  );
};

export default Video;
