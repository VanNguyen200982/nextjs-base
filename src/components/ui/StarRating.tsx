import { Star, StarHalf } from 'lucide-react';
import React from 'react';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, totalStars = 5 }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="text-accent fill-accent" size={20} />
      ))}
      {halfStar && <StarHalf key="half" className="text-accent fill-accent" size={20} />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="text-gray-300 fill-gray-300" size={20} />
      ))}
    </div>
  );
};

export default StarRating;
