import axios from "axios";

const API_BASE = "https://api.cryptik.tech";

export const fetchPositions = async () => {
  const response = await axios.get(`${API_BASE}/positions`, {
    headers: {
      "X-API-Key": import.meta.env.VITE_CRYPTIK_API_KEY,
    },
  });

  // IMPORTANT: return response.data ONLY
  return response.data;
};
