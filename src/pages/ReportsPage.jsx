import React, { useState, useEffect } from 'react';
import api from '../api';

const ReportsPage = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await api.get('reports/sales/');
                setSalesData(response.data);
            } catch (err) {
                console.error("Error fetching sales report:", err);
                setError("Failed to load sales report from the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchReport();
    }, []);

    if (loading) return <p style={{ color: 'var(--text-muted)', padding: '2rem' }}>Loading report...</p>;
    if (error) return <p className="form-error">{error}</p>;

    return (
        <>
            <div className="page-header">
                <h2>Sales Report</h2>
                <p>Total revenue generated per contact, aggregated by Pandas.</p>
            </div>

            <div className="card">
                {salesData.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📊</div>
                        <p>No sales data available yet.</p>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                                    <th style={{ padding: '0.75rem', fontWeight: 600 }}>Rank</th>
                                    <th style={{ padding: '0.75rem', fontWeight: 600 }}>Contact Name</th>
                                    <th style={{ padding: '0.75rem', fontWeight: 600, textAlign: 'right' }}>Total Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {salesData.map((row, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '0.75rem' }}>#{idx + 1}</td>
                                        <td style={{ padding: '0.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                                            {row.contact_name}
                                        </td>
                                        <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: 600, color: 'var(--status-paid)' }}>
                                            ${row.total_revenue.toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
};

export default ReportsPage;
