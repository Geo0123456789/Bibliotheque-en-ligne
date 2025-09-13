import axios from 'axios';

const API_URL = 'http://localhost:3001/livres';

export const getLivres = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Erreur lors du chargement des livres", error);
    return [];
  }
};
