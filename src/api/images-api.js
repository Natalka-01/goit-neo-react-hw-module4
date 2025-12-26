import axios from "axios";

// Вказуємо базовий URL для всіх запитів
axios.defaults.baseURL = "https://api.unsplash.com/";

export const fetchImages = async (query, page = 1) => {
  const response = await axios.get("/search/photos", {
    params: {
      query: query,
      page: page,
      per_page: 12,
      client_id: "YCrYP93cL4Q_1DBs_-9vv0anWOkMWHv-qZmZs1ayvio", 
      orientation: "landscape",
    },
  });

  // Повертаємо дані у зручному форматі
  return {
    results: response.data.results,
    total_pages: response.data.total_pages,
  };
};