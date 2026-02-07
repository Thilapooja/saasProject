import api from "../../services/api";

export const fetchPlans = async () => {
  const res = await api.get("/plans");
  return res.data;
};
export const subscribeToPlan = async (planId) => {
  const res = await api.post(`/subscribe/${planId}`);
  return res.data;
};

export const getMySubscription = async () => {
  const res = await api.get("/my-subscription");
  return res.data;
};
export const fetchAllSubscriptions = async () => {
  const res = await api.get("/admin/subscriptions");
  return res.data;
};
