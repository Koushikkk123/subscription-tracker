import { useState } from "react";
import api from "../services/api";

function SubscriptionForm({ refresh }) {
  const [form, setForm] = useState({
    serviceName: "",
    cost: "",
    billingCycle: "Monthly",
    nextRenewalDate: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/subscriptions", form);

    setForm({
      serviceName: "",
      cost: "",
      billingCycle: "Monthly",
      nextRenewalDate: "",
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="serviceName"
        placeholder="Service Name"
        value={form.serviceName}
        onChange={handleChange}
      />

      <input
        type="number"
        name="cost"
        placeholder="Cost"
        value={form.cost}
        onChange={handleChange}
      />

      <select
        name="billingCycle"
        value={form.billingCycle}
        onChange={handleChange}
      >
        <option>Monthly</option>
        <option>Yearly</option>
      </select>

      <input
        type="date"
        name="nextRenewalDate"
        value={form.nextRenewalDate}
        onChange={handleChange}
      />

      <button type="submit">
        Add Subscription
      </button>
    </form>
  );
}

export default SubscriptionForm;