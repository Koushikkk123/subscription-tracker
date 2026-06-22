import api from "../services/api";

function SubscriptionTable({
  subscriptions,
  refresh,
}) {
  const toggleStatus = async (id) => {
    await api.patch(
      `/subscriptions/toggle/${id}`
    );

    refresh();
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Cost</th>
            <th>Cycle</th>
            <th>Renewal</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {subscriptions.map((sub) => {
            const daysLeft = Math.ceil(
              (new Date(sub.nextRenewalDate) -
                new Date()) /
                (1000 * 60 * 60 * 24)
            );

            return (
              <tr
                key={sub._id}
                className={`text-center border-b ${
                  sub.status === "Paused"
                    ? "opacity-50"
                    : ""
                }`}
              >
                <td>{sub.serviceName}</td>

                <td>₹{sub.cost}</td>

                <td>{sub.billingCycle}</td>

                <td>
                  {new Date(
                    sub.nextRenewalDate
                  ).toLocaleDateString()}

                  {daysLeft <= 7 &&
                    daysLeft >= 0 && (
                      <span className="bg-yellow-400 px-2 py-1 rounded ml-2 text-sm">
                        Renewing Soon
                      </span>
                    )}
                </td>

                <td>{sub.status}</td>

                <td>
                  <button
                    onClick={() =>
                      toggleStatus(sub._id)
                    }
                    className="bg-indigo-500 text-white px-3 py-1 rounded"
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default SubscriptionTable;