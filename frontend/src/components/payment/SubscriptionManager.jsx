import React, { useState, useEffect } from 'react';
import { fetchSubscriptionDetails, updateSubscription } from '../../utils/api';

const SubscriptionManager = () => {
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadSubscription = async () => {
            try {
                const data = await fetchSubscriptionDetails();
                setSubscription(data);
            } catch (err) {
                setError('Failed to load subscription details.');
            } finally {
                setLoading(false);
            }
        };

        loadSubscription();
    }, []);

    const handleUpdate = async (newPlan) => {
        setLoading(true);
        try {
            const updatedSubscription = await updateSubscription(newPlan);
            setSubscription(updatedSubscription);
        } catch (err) {
            setError('Failed to update subscription.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Your Subscription</h2>
            <p>Current Plan: {subscription.plan}</p>
            <p>Next Billing Date: {subscription.nextBillingDate}</p>
            <button onClick={() => handleUpdate('basic')}>Switch to Basic Plan</button>
            <button onClick={() => handleUpdate('premium')}>Switch to Premium Plan</button>
        </div>
    );
};

export default SubscriptionManager;