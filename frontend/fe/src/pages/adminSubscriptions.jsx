import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchAllSubscriptions } from "../features/subscriptions/subscriptionAPI";

export default function AdminSubscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log("Admin subscriptions:", subscriptions);
  useEffect(() => {
    const loadSubscriptions = async () => {
      try {
        const data = await fetchAllSubscriptions();
        setSubscriptions(data);
      } catch (error) {
        console.error("Failed to load subscriptions");
      } finally {
        setLoading(false);
      }
    };
    loadSubscriptions();
  }, []);

  return (
    <>
      <Navbar />
      <div className="plans-container">
        <h1 className="plans-title">All Subscriptions</h1>

        {loading && <p>Loading...</p>}

        {!loading && subscriptions.length === 0 && (
          <p>No subscriptions found</p>
        )}
        {!loading && Array.isArray(subscriptions) && subscriptions.length > 0 && (
  <table className="admin-table">
    <thead>
      <tr>
        <th>User</th>
        <th>Email</th>
        <th>Plan</th>
        <th>Price</th>
        <th>Status</th>
        <th>Start Date</th>
        <th>End Date</th>
      </tr>
    </thead>
    <tbody>
      {subscriptions.map((sub) => (
        <tr key={sub._id}>
          <td>{sub.user_id?.name}</td>
          <td>{sub.user_id?.email}</td>
          <td>{sub.plan_id?.name}</td>
          <td>₹{sub.plan_id?.price}</td>

          <td>
            <span
              className={`status-badge ${
                sub.status === "active"
                  ? "status-active"
                  : "status-expired"
              }`}
            >
              {sub.status}
            </span>
          </td>

          <td>{new Date(sub.start_date).toLocaleDateString()}</td>
          <td>{new Date(sub.end_date).toLocaleDateString()}</td>
        </tr>
      ))}
    </tbody>
  </table>
)}
      </div>
    </>
  );
}
