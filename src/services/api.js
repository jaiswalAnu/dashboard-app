const API_URL = import.meta.env.VITE_API_URL;

export const fetchDashboardData = async () => {
  const res = await fetch(`${API_URL}/dashboard`);
  return res.json();
};
