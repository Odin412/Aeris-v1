const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium">Total Deals</h3>
          <p className="text-3xl font-bold mt-2">24</p>
          <p className="text-green-600 text-sm mt-1">↑ 12% from last month</p>
        </div>
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium">Active Listings</h3>
          <p className="text-3xl font-bold mt-2">156</p>
          <p className="text-green-600 text-sm mt-1">↑ 8% from last month</p>
        </div>
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium">Revenue</h3>
          <p className="text-3xl font-bold mt-2">$284K</p>
          <p className="text-green-600 text-sm mt-1">↑ 23% from last month</p>
        </div>
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium">New Leads</h3>
          <p className="text-3xl font-bold mt-2">47</p>
          <p className="text-red-600 text-sm mt-1">↓ 5% from last month</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
