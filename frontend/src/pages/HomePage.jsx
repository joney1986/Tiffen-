import React, { useState, useEffect } from 'react';
import menuService from '../services/menu.service';
import ThaliBuilder from '../components/ThaliBuilder';

const HomePage = () => {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await menuService.getTodaysMenu();
        setMenu(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch menu. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []); // The empty dependency array ensures this runs only once on mount

  const renderContent = () => {
    if (loading) {
      return <p>Loading today's menu...</p>;
    }
    if (error) {
      return <p style={{ color: 'red' }}>{error}</p>;
    }
    if (menu) {
      return (
        <div>
          <h2>Today's Thali (Base Price: ₹{menu.basePrice})</h2>
          <p>Customize your thali below!</p>
          <ThaliBuilder menu={menu} />
        </div>
      );
    }
    return <p>No menu available today.</p>;
  }

  return (
    <div>
      <h1>Welcome to the Tiffin Service</h1>
      {renderContent()}
    </div>
  );
};

export default HomePage;
