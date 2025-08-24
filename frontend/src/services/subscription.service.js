import api from './api';

const getMySubscription = async () => {
  try {
    const response = await api.get('/subscriptions/my');
    return response.data;
  } catch (error) {
    console.error("Error fetching subscription:", error.response?.data?.message || error.message);
    throw error;
  }
};

const pauseSubscription = async () => {
  try {
    const response = await api.put('/subscriptions/pause');
    return response.data;
  } catch (error) {
    console.error("Error pausing subscription:", error.response?.data?.message || error.message);
    throw error;
  }
};

const resumeSubscription = async () => {
  try {
    const response = await api.put('/subscriptions/resume');
    return response.data;
  } catch (error) {
    console.error("Error resuming subscription:", error.response?.data?.message || error.message);
    throw error;
  }
};

const createSubscription = async (planType) => {
    try {
        const response = await api.post('/subscriptions', { planType });
        return response.data;
    } catch (error) {
        console.error("Error creating subscription:", error.response?.data?.message || error.message);
        throw error;
    }
}

export default {
  getMySubscription,
  pauseSubscription,
  resumeSubscription,
  createSubscription,
};
