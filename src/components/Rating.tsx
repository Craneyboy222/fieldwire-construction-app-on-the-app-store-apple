import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  initialRating: number;
  onRatingChange: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, initialRating, onRatingChange }) => {
  const [rating, setRating] = useState(initialRating);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRatingChange(rate);
  };

  return (
    <div aria-label="Rating">
      {[...Array(maxRating)].map((_, index) => (
        <span
          key={index}
          className={`cursor-pointer ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          onClick={() => handleRating(index + 1)}
          onKeyPress={() => handleRating(index + 1)}
          role="button"
          tabIndex={0}
          aria-label={`Rate ${index + 1} out of ${maxRating}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;