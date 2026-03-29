import { useQuery } from '@tanstack/react-query';
import { fetchDashboardStats } from './adminApi';

const Dashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: fetchDashboardStats,
  });

  const generateBoxIcon = () => (
    <svg xmlns="http://www.w3.org/-svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );

  const generateStarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  const generateClipboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );

  const getMongoDate = (id) => {
    try {
      if (!id) return '2026-03-27';
      const timestamp = parseInt(id.substring(0, 8), 16) * 1000;
      return new Date(timestamp).toISOString().split('T')[0];
    } catch {
      return '2026-03-27';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">Welcome to the admin panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Total Products</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data?.productsCount}</p>
          </div>
          <div className="h-12 w-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-sm">
            {generateBoxIcon()}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Reviews</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data?.reviewsCount}</p>
          </div>
          <div className="h-12 w-12 bg-yellow-500 rounded-xl flex items-center justify-center shadow-sm">
            {generateStarIcon()}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Orders</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data?.ordersCount}</p>
          </div>
          <div className="h-12 w-12 bg-green-500 rounded-xl flex items-center justify-center shadow-sm">
            {generateClipboardIcon()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-base font-bold text-gray-900 mb-6">Recent Products</h3>
          <div className="space-y-4">
            {data?.recentProducts?.map((item) => (
              <div key={item._id} className="bg-gray-50/50 hover:bg-gray-50 rounded-xl p-3 flex items-center gap-4 transition-colors">
                <div className="w-14 h-14 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {item.pictures?.[0] ? (
                    <img src={item.pictures[0]} alt={item.name} className="w-10 h-10 object-contain mix-blend-multiply" />
                  ) : (
                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">${item.price}</p>
                </div>
              </div>
            ))}
            {(!data?.recentProducts || data.recentProducts.length === 0) && (
              <p className="text-sm text-gray-500 text-center py-4">No recent products.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-base font-bold text-gray-900 mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {data?.recentOrders?.map((order) => {
              const orderDate = getMongoDate(order._id);
              const isPending = order.status?.toLowerCase() === 'pending';
              const displayStatus = order.status?.toLowerCase() || 'pending';
              
              return (
                <div key={order._id} className="bg-gray-50/50 hover:bg-gray-50 rounded-xl p-4 flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 truncate">#{order._id?.slice(-6) || 'N/A'}</p>
                    <p className="text-xs text-gray-400 mt-1">{orderDate}</p>
                  </div>
                  <span className={`px-3 py-1 text-[11px] font-medium rounded-full whitespace-nowrap ${isPending ? 'bg-yellow-100/80 text-yellow-700' : 'bg-yellow-100/80 text-yellow-700'}`}>
                    {displayStatus}
                  </span>
                </div>
              )
            })}
            {(!data?.recentOrders || data.recentOrders.length === 0) && (
              <p className="text-sm text-gray-500 text-center py-4">No recent orders.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
