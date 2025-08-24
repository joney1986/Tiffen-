import React, { useState, useEffect } from 'react';
import orderService from '../services/order.service';

const ThaliBuilder = ({ menu }) => {
  const [selections, setSelections] = useState({
    daal: null,
    sabji: null,
    rice: null,
  });
  const [totalPrice, setTotalPrice] = useState(menu.basePrice);
  const [deliverySlot, setDeliverySlot] = useState('2 PM - 3 PM'); // Default lunch slot
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  useEffect(() => {
    // Recalculate price whenever selections change
    let currentTotal = menu.basePrice;
    const selectedItems = Object.values(selections).filter(Boolean); // Get all non-null selections

    for (const itemId of selectedItems) {
      // Find the item in the menu options to get its price
      const daalItem = menu.options.daal.find(d => d._id === itemId);
      const sabjiItem = menu.options.sabji.find(s => s._id === itemId);
      const riceItem = menu.options.rice.find(r => r._id === itemId);

      const item = daalItem || sabjiItem || riceItem;
      if (item) {
        currentTotal += item.price;
      }
    }
    setTotalPrice(currentTotal);
  }, [selections, menu]);

  const handleSelection = (category, itemId) => {
    setSelections(prev => ({ ...prev, [category]: itemId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    if (!selections.daal || !selections.sabji || !selections.rice) {
        setStatus({ loading: false, error: 'Please select one item from each category.', success: '' });
        return;
    }

    const orderItems = Object.values(selections).map(itemId => ({ item: itemId, quantity: 1 }));

    const orderData = {
      items: orderItems,
      deliverySlot,
      paymentMethod,
    };

    try {
      const result = await orderService.placeOrder(orderData);
      setStatus({ loading: false, error: '', success: `Order placed successfully! Order ID: ${result.order._id}` });
    } catch (err) {
      setStatus({ loading: false, error: err.response?.data?.message || 'Failed to place order.', success: '' });
    }
  };

  const renderOptions = (category) => (
    <div key={category}>
      <h4>Choose your {category}:</h4>
      {menu.options[category].map(item => (
        <label key={item._id} style={{ display: 'block', margin: '5px' }}>
          <input
            type="radio"
            name={category}
            value={item._id}
            onChange={() => handleSelection(category, item._id)}
            checked={selections[category] === item._id}
          />
          {item.name} (+₹{item.price})
        </label>
      ))}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      {renderOptions('daal')}
      {renderOptions('sabji')}
      {renderOptions('rice')}

      <hr />

      <div>
        <h4>Delivery Slot</h4>
        <select value={deliverySlot} onChange={(e) => setDeliverySlot(e.target.value)}>
          <option value="2 PM - 3 PM">Lunch (2 PM - 3 PM)</option>
          <option value="8 PM - 9 PM">Dinner (8 PM - 9 PM)</option>
        </select>
      </div>

      <div>
        <h4>Payment Method</h4>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
        </select>
      </div>

      <hr />

      <h3>Total Price: ₹{totalPrice.toFixed(2)}</h3>

      <button type="submit" disabled={status.loading}>
        {status.loading ? 'Placing Order...' : 'Place Order'}
      </button>

      {status.error && <p style={{ color: 'red', marginTop: '10px' }}>{status.error}</p>}
      {status.success && <p style={{ color: 'green', marginTop: '10px' }}>{status.success}</p>}
    </form>
  );
};

export default ThaliBuilder;
