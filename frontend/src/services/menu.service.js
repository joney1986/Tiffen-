import api from './api';

const getTodaysMenu = async () => {
  try {
    const response = await api.get('/menu/today');
    return response.data;
  } catch (error) {
    // It's good practice to handle potential errors,
    // like when the backend server is down or no menu is set.
    console.error("Error fetching today's menu:", error.response?.data?.message || error.message);
    // Re-throw the error so the component can handle it (e.g., show an error message)
    throw error;
  }
};

export default {
  getTodaysMenu,
};
