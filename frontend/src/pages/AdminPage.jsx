import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import the actual admin components
import MenuManager from '../components/admin/MenuManager';
import OrderManager from '../components/admin/OrderManager';
import UserManager from '../components/admin/UserManager';

const AdminPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('menu'); // 'menu', 'orders', 'users'

    useEffect(() => {
        // This is a placeholder for a more robust auth check with roles
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role'); // Assuming role is stored on login

        if (!token || role !== 'admin') {
            navigate('/login'); // or to a dedicated 'unauthorized' page
        }
    }, [navigate]);

    const renderContent = () => {
        switch (activeTab) {
            case 'menu':
                return <MenuManager />;
            case 'orders':
                return <OrderManager />;
            case 'users':
                return <UserManager />;
            default:
                return <MenuManager />;
        }
    };

    return (
        <div style={{ width: '100%', textAlign: 'left' }}>
            <h2>Admin Panel</h2>
            <nav style={{ borderBottom: '1px solid #555', paddingBottom: '10px', marginBottom: '20px' }}>
                <button onClick={() => setActiveTab('menu')} disabled={activeTab === 'menu'}>Menu Management</button>
                <button onClick={() => setActiveTab('orders')} disabled={activeTab === 'orders'} style={{ marginLeft: '10px' }}>Order Management</button>
                <button onClick={() => setActiveTab('users')} disabled={activeTab === 'users'} style={{ marginLeft: '10px' }}>User Management</button>
            </nav>
            <div>
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminPage;
