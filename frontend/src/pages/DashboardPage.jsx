import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import OrderHistory from '../components/OrderHistory';
import SubscriptionManager from '../components/SubscriptionManager';

const DashboardPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // If no token, redirect to login page
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div>
      <h2>Your Dashboard</h2>
      <p>Here you can view your order history and manage your subscription.</p>

      {/* Subscription Management Section */}
      <SubscriptionManager />

      {/* Order History Section */}
      <OrderHistory />
    </div>
  );
};

export default DashboardPage;
