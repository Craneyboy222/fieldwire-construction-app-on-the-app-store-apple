import React from 'react';

interface ReviewProps {
  userName: string;
  userReview: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ userName, userReview, rating }) => {
  return (
    <div className="p-4 border rounded-lg">
      <div className="flex items-center">
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200"></div>
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">{userName}</p>
          <div className="flex items-center mt-1">
            {[...Array(5)].map((star, index) => (
              <svg
                key={index}
                className={`h-4 w-4 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.388 2.428a1 1 0 00-.36 1.118l1.287 3.97c.3.922-.755 1.688-1.54 1.118l-3.388-2.428a1 1 0 00-1.175 0l-3.388 2.428c-.784.57-1.838-.196-1.54-1.118l1.287-3.97a1 1 0 00-.36-1.118L2.34 9.398c-.784-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.97z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-600">{userReview}</p>
    </div>
  );
};

export default Review;
