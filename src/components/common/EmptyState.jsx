import { FileQuestion } from 'lucide-react';

const EmptyState = ({ message = "No items found" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      <FileQuestion className="w-16 h-16 mb-4 opacity-50" />
      <p className="text-lg">{message}</p>
    </div>
  );
};

export default EmptyState;
