import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin, Users, DollarSign, Navigation, Star } from 'lucide-react';
import { selectTour } from '../features/tours/toursSlice';
import ReviewList from '../components/reviews/ReviewList';
import { reviews as allReviews } from '../data/reviews';

const TourDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const selectedTour = useSelector((state) => state.tours.selectedTour);
  const tours = useSelector((state) => state.tours.tours);

  useEffect(() => {
    dispatch(selectTour(id));
  }, [id, dispatch]);

  if (!selectedTour) {
    const tour = tours.find(t => t._id === id);
    if (!tour) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tour Not Found</h2>
            <button
              onClick={() => navigate('/tours')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Back to Tours
            </button>
          </div>
        </div>
      );
    }
  }

  const tour = selectedTour;
  const tourReviews = allReviews.filter(review => review.tourId === tour._id);
  const avgRating = tourReviews.length > 0
    ? (tourReviews.reduce((sum, r) => sum + r.rating, 0) / tourReviews.length).toFixed(1)
    : 0;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="relative h-96 md:h-[500px]">
        <img
          src={tour.photo}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {tour.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>{tour.address}</span>
              </div>
              {avgRating > 0 && (
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{avgRating}</span>
                  <span className="text-gray-300">({tourReviews.length} reviews)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Tour</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{tour.desc}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">City</h3>
                    <p className="text-gray-600">{tour.city}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Navigation className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Distance</h3>
                    <p className="text-gray-600">{tour.distance} km</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Max Group Size</h3>
                    <p className="text-gray-600">{tour.maxGroupSize} people</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Reviews ({tourReviews.length})
                </h2>
                {avgRating > 0 && (
                  <div className="flex items-center space-x-2">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold text-gray-900">{avgRating}</span>
                  </div>
                )}
              </div>
              <ReviewList reviews={tourReviews} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-8 sticky top-24">
              <div className="mb-6">
                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-4xl font-bold text-blue-600">
                    ৳{tour.price.toLocaleString()}
                  </span>
                  <span className="text-gray-500">/ person</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-semibold text-gray-900">{tour.distance} km</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Max Group Size</span>
                  <span className="font-semibold text-gray-900">{tour.maxGroupSize} people</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-600">City</span>
                  <span className="font-semibold text-gray-900">{tour.city}</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
