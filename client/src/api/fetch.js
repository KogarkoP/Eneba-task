import axios from "axios";

const BASE_URL = "http://localhost:3003";

export const fetchGames = async (query) => {
  const response = await axios.get(`${BASE_URL}/games/list`, {
    params: query ? { search: query } : {},
  });
  return response;
};
