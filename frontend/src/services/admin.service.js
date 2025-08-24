import api from './api';

// --- Menu Management ---
const getAllMenuItems = async () => {
  try {
    const response = await api.get('/admin/menu-items');
    return response.data;
  } catch (error) {
    console.error("Error fetching all menu items:", error);
    throw error;
  }
};

const saveDailyMenu = async (menuData) => {
  try {
    const response = await api.post('/admin/daily-menu', menuData);
    return response.data;
  } catch (error) {
    console.error("Error saving daily menu:", error);
    throw error;
  }
};

// --- Order Management ---
const getAllOrders = async (date = null) => {
    try {
        const params = date ? { date } : {};
        const response = await api.get('/admin/orders', { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching all orders:", error);
        throw error;
    }
}

const updateOrderStatus = async (orderId, status) => {
    try {
        const response = await api.put(`/admin/orders/${orderId}/status`, { status });
        return response.data;
    } catch (error) {
        console.error("Error updating order status:", error);
        throw error;
    }
}

// --- User Management ---
const getAllUsers = async () => {
    try {
        const response = await api.get('/admin/users');
        return response.data;
    } catch (error) {
        console.error("Error fetching all users:", error);
        throw error;
    }
}

export default {
  getAllMenuItems,
  saveDailyMenu,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
};
