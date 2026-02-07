
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchPlans } from "../features/subscriptions/subscriptionAPI";
import { subscribeToPlan } from "../features/subscriptions/subscriptionAPI";
import { useNavigate } from "react-router-dom";

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await fetchPlans();
        setPlans(data);
      } catch (err) {
        console.error("Failed to fetch plans");
      } finally {
        setLoading(false);
      }
    };
    loadPlans();
  }, []);

  return (
    <>
      <Navbar />

      <div className="plans-container">
        <h1 className="plans-title">Choose Your Plan</h1>

        {loading && <p>Loading plans...</p>}

        <div className="plans-grid">
          {plans.map((plan) => (
            <div className="plan-card" key={plan._id}>
              <h2 className="plan-name">{plan.name}</h2>

              <p className="plan-price">
                ₹{plan.price}
                <span className="plan-duration">
                  {" "} / {plan.duration} days
                </span>
              </p>

              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>✔ {feature}</li>
                ))}
              </ul>

              <button
                className="plan-button"
                onClick={async () => {
                  try {
                    await subscribeToPlan(plan._id);
                    alert("Subscribed successfully 🎉");
                    navigate("/dashboard");
                  } catch (err) {
                    alert(
                      err.response?.data?.message ||
                      "Subscription failed"
                    );
                  }
                }}
              >
                Subscribe
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
