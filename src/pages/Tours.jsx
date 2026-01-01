import { useSelector } from 'react-redux';
import TourGrid from '../components/tours/TourGrid';
import SectionTitle from '../components/common/SectionTitle';

const Tours = () => {
  const tours = useSelector((state) => state.tours.tours);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore All Tours</h1>
          <p className="text-xl text-blue-100">
            Discover amazing destinations across Bangladesh
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            All Available Tours ({tours.length})
          </h2>
        </div>
        <TourGrid tours={tours} />
      </div>
    </div>
  );
};

export default Tours;
