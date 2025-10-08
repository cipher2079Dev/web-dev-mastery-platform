import React, { useEffect, useState } from 'react';
import { fetchRevenueData } from '../utils/adminApi';
import './RevenueReports.css';

const RevenueReports = () => {
    const [revenueData, setRevenueData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getRevenueData = async () => {
            try {
                const data = await fetchRevenueData();
                setRevenueData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getRevenueData();
    }, []);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="revenue-reports">
            <h2>Revenue Reports</h2>
            <table className="revenue-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {revenueData.map((report) => (
                        <tr key={report.id}>
                            <td>{new Date(report.date).toLocaleDateString()}</td>
                            <td>${report.amount.toFixed(2)}</td>
                            <td>{report.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RevenueReports;