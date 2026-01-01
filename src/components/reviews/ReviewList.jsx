import ReviewCard from './ReviewCard';
import EmptyState from '../common/EmptyState';

const ReviewList = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <EmptyState message="No reviews yet. Be the first to share your experience!" />;
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  );
};

export default ReviewList;
