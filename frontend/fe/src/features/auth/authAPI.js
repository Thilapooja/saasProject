import api from "../../services/api";

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};
export const registerUser = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};
