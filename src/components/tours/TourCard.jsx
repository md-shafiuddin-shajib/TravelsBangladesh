import { Link } from 'react-router-dom';
import { MapPin, Users, Star } from 'lucide-react';
import { reviews } from '../../data/reviews';

const TourCard = ({ tour }) => {
  const tourReviews = reviews.filter(review => review.tourId === tour._id);
  const avgRating = tourReviews.length > 0
    ? (tourReviews.reduce((sum, r) => sum + r.rating, 0) / tourReviews.length).toFixed(1)
    : 0;

  return (
    <Link to={`/`} className="group">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div className="relative h-56 overflow-hidden">
          <img
            src={tour.photo}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {tour.featured && (
            <span className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </span>
          )}
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{tour.city}</span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {tour.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {tour.desc}
          </p>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="ml-1 text-sm font-semibold text-gray-700">
                  {avgRating > 0 ? avgRating : 'New'}
                </span>
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <Users className="w-4 h-4 mr-1" />
                <span>{tour.maxGroupSize}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                ৳{tour.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">per person</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TourCard;
