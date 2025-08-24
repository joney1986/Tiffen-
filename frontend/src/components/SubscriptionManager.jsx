import React, { useState, useEffect } from 'react';
import subscriptionService from '../services/subscription.service';

const SubscriptionManager = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionStatus, setActionStatus] = useState('');

  const fetchSubscription = async () => {
    setLoading(true);
    try {
      const data = await subscriptionService.getMySubscription();
      setSubscription(data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setSubscription(null); // User has no subscription, not an error
      } else {
        setError('Failed to fetch subscription details.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, []);

  const handlePause = async () => {
    setActionStatus('Pausing...');
    try {
      await subscriptionService.pauseSubscription();
      setActionStatus('Paused successfully!');
      fetchSubscription(); // Refresh subscription details
    } catch (err) {
      setActionStatus('Failed to pause.');
    }
  };

  const handleResume = async () => {
    setActionStatus('Resuming...');
    try {
      await subscriptionService.resumeSubscription();
      setActionStatus('Resumed successfully!');
      fetchSubscription(); // Refresh subscription details
    } catch (err) {
      setActionStatus('Failed to resume.');
    }
  };

  const handleCreate = async (planType) => {
    setActionStatus(`Creating ${planType} plan...`);
    try {
        await subscriptionService.createSubscription(planType);
        setActionStatus('Subscription created!');
        fetchSubscription();
    } catch (err) {
        setActionStatus('Failed to create subscription.');
    }
  }

  if (loading) return <p>Loading subscription details...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Your Subscription</h3>
      {subscription ? (
        <div>
          <p><strong>Plan:</strong> {subscription.planType}</p>
          <p><strong>Status:</strong> {subscription.status}</p>
          <p><strong>Ends on:</strong> {new Date(subscription.endDate).toLocaleDateString()}</p>
          {subscription.status === 'active' && (
            <button onClick={handlePause}>Pause Subscription</button>
          )}
          {subscription.status === 'paused' && (
            <button onClick={handleResume}>Resume Subscription</button>
          )}
        </div>
      ) : (
        <div>
            <p>You have no active subscription.</p>
            <button onClick={() => handleCreate('weekly')}>Start Weekly Plan</button>
            <button onClick={() => handleCreate('monthly')} style={{marginLeft: '10px'}}>Start Monthly Plan</button>
        </div>
      )}
      {actionStatus && <p>{actionStatus}</p>}
    </div>
  );
};

export default SubscriptionManager;
