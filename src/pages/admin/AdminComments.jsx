import { useQuery } from '@tanstack/react-query';
import { fetchAdminComments } from './adminApi';

const AdminComments = () => {
  const { data: comments, isLoading, error } = useQuery({
    queryKey: ['adminComments'],
    queryFn: fetchAdminComments
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  if (error) {
    return <div className="p-6 text-red-500">Error loading comments.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Comments</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {comments?.map((comment) => (
            <li key={comment._id} className="p-6 hover:bg-gray-50/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-sm text-gray-900">{comment.reviewerName || 'Anonymous'}</span>
                <span className="text-yellow-500 text-sm">{'⭐'.repeat(comment.stars || 0)}</span>
              </div>
              <p className="text-sm text-gray-600">{comment.comment}</p>
              {comment.productId?.name && (
                <p className="text-xs text-gray-400 mt-2">Product: {comment.productId.name}</p>
              )}
            </li>
          ))}
          {(!comments || comments.length === 0) && (
            <li className="p-6 text-center text-gray-500">No comments found.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminComments;
