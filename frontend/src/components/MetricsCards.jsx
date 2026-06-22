function MetricsCards({ metrics }) {
  return (
    <div className="grid md:grid-cols-2 gap-4 mb-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">
          Monthly Burn Rate
        </h3>

        <p className="text-3xl font-bold">
          ₹ {metrics.burnRate}
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">
          Upcoming Renewals
        </h3>

        <p className="text-3xl font-bold">
          {metrics.upcomingRenewals}
        </p>
      </div>
    </div>
  );
}

export default MetricsCards;