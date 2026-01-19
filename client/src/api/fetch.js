import axios from "axios";

const BASE_URL = "https://eneba-server.onrender.com";

export const fetchGames = async (query) => {
  const response = await axios.get(`${BASE_URL}/games/list`, {
    params: query ? { search: query } : {},
  });
  return response;
};
