import { useSelector } from 'react-redux';
import TourGrid from './TourGrid';
import SectionTitle from '../common/SectionTitle';

const FeaturedTours = () => {
  const featuredTours = useSelector((state) => state.tours.featuredTours);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Explore"
          title="Our Featured Tours"
        />
        <TourGrid tours={featuredTours} />
      </div>
    </section>
  );
};

export default FeaturedTours;
