import { useEffect, useState } from "react";

import api from "./services/api";

import SubscriptionForm from "./components/SubscriptionForm";
import MetricsCards from "./components/MetricsCards";
import SubscriptionTable from "./components/SubscriptionTable";

function App() {
  const [subscriptions, setSubscriptions] =
    useState([]);

  const [metrics, setMetrics] =
    useState({
      burnRate: 0,
      upcomingRenewals: 0,
    });

  const fetchData = async () => {
    try {
      const subs = await api.get(
        "/subscriptions"
      );

      const dashboard =
        await api.get(
          "/subscriptions/dashboard/metrics"
        );

      setSubscriptions(subs.data);

      setMetrics(dashboard.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6">
        Subscription Tracker
      </h1>

      <MetricsCards metrics={metrics} />

      <SubscriptionForm
        refresh={fetchData}
      />

      <SubscriptionTable
        subscriptions={subscriptions}
        refresh={fetchData}
      />
    </div>
  );
}

export default App;