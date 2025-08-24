import React, { useState, useEffect } from 'react';
import adminService from '../../services/admin.service';

const MenuManager = () => {
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  // Form state
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [basePrice, setBasePrice] = useState(100);
  const [selections, setSelections] = useState({
    daal: [],
    sabji: [],
    rice: [],
    roti: [],
    other: [],
  });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const items = await adminService.getAllMenuItems();
        setAllItems(items);
      } catch (error) {
        setStatus('Failed to load menu items.');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleMultiSelect = (category, selectedOptions) => {
    const selectedIds = Array.from(selectedOptions).map(option => option.value);
    setSelections(prev => ({ ...prev, [category]: selectedIds }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Saving...');
    const menuData = {
      date,
      basePrice,
      options: selections,
    };
    try {
      await adminService.saveDailyMenu(menuData);
      setStatus('Menu saved successfully!');
    } catch (error) {
      setStatus('Failed to save menu.');
    }
  };

  const renderCategorySelector = (category) => {
    const filteredItems = allItems.filter(item => item.category === category);
    return (
      <div key={category} style={{ margin: '10px 0' }}>
        <label><strong>Select {category} Options:</strong></label>
        <select
          multiple
          onChange={(e) => handleMultiSelect(category.toLowerCase(), e.target.selectedOptions)}
          style={{ width: '100%', minHeight: '80px' }}
        >
          {filteredItems.map(item => (
            <option key={item._id} value={item._id}>{item.name} (₹{item.price})</option>
          ))}
        </select>
      </div>
    );
  };

  if (loading) return <p>Loading menu items...</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h3>Set Daily Menu</h3>
      <div>
        <label>Date: </label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>
      <div style={{ margin: '10px 0' }}>
        <label>Base Price (₹): </label>
        <input type="number" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} required />
      </div>

      {renderCategorySelector('Daal')}
      {renderCategorySelector('Sabji')}
      {renderCategorySelector('Rice')}
      {renderCategorySelector('Roti')}

      <button type="submit">Save Daily Menu</button>
      {status && <p>{status}</p>}
    </form>
  );
};

export default MenuManager;
