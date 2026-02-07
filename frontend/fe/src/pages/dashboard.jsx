import { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import { getMySubscription } from "../features/subscriptions/subscriptionAPI";

export default function Dashboard() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubscription = async () => {
      try {
        const data = await getMySubscription();
        setSubscription(data);
      } catch (error) {
        console.error("No active subscription");
      } finally {
        setLoading(false);
      }
    };

    loadSubscription();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

        {loading && <p>Loading subscription...</p>}

        {!loading && !subscription && (
          <p>No active subscription</p>
        )}

        {subscription?.plan_id && (
          <div className="border p-4 rounded">
            <h2 className="text-xl font-bold">
              {subscription.plan_id.name} Plan
            </h2>
            <p>Status: {subscription.status}</p>
            <p>
              Expires on:{" "}
              {new Date(subscription.end_date).toDateString()}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

