import TourCard from './TourCard';
import EmptyState from '../common/EmptyState';

const TourGrid = ({ tours }) => {
  if (!tours || tours.length === 0) {
    return <EmptyState message="No tours available at the moment" />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {tours.map((tour) => (
        <TourCard key={tour._id} tour={tour} />
      ))}
    </div>
  );
};

export default TourGrid;
