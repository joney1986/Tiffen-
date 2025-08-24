import React, { useState, useEffect } from 'react';
import orderService from '../services/order.service';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await orderService.getOrderHistory();
        setOrders(data);
      } catch (err) {
        setError('Failed to fetch order history.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <p>Loading order history...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Your Order History</h3>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {orders.map((order) => (
            <li key={order._id} style={{ border: '1px solid #555', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
              <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              <p><strong>Total Price:</strong> ₹{order.totalPrice.toFixed(2)}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <div>
                <strong>Items:</strong>
                <ul>
                  {order.items.map(itemDetail => (
                    <li key={itemDetail._id}>{itemDetail.item.name} x {itemDetail.quantity}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderHistory;
