import React, { useEffect, useState } from 'react';
import { fetchUserAnalytics } from '../utils/adminApi';
import './UserAnalytics.css';

const UserAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAnalyticsData = async () => {
      try {
        const data = await fetchUserAnalytics();
        setAnalyticsData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getAnalyticsData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="user-analytics">
      <h2>User Analytics</h2>
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Courses Enrolled</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {analyticsData.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.coursesEnrolled}</td>
              <td>{user.progress}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserAnalytics;