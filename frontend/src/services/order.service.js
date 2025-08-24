import api from './api';

const placeOrder = async (orderData) => {
  try {
    // orderData should look like: { items: [{ item: 'itemId', quantity: 1 }], deliverySlot: '...', paymentMethod: '...' }
    const response = await api.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error("Error placing order:", error.response?.data?.message || error.message);
    throw error;
  }
};

const getOrderHistory = async () => {
    try {
        const response = await api.get('/orders/my-history');
        return response.data;
    } catch (error) {
        console.error("Error fetching order history:", error.response?.data?.message || error.message);
        throw error;
    }
}

export default {
  placeOrder,
  getOrderHistory,
};
