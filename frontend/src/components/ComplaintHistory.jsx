import React, { useEffect, useState } from 'react';

const ComplaintHistory = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch('/api/complaints');
        const data = await res.json();
        if (res.ok) {
          setComplaints(data);
        } else {
          setError(data.error || 'Failed to fetch complaints.');
        }
      } catch {
        setError('Network error.');
      }
      setLoading(false);
    };
    fetchComplaints();
  }, []);

  if (loading) return <div>Loading complaint history...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #e5e7eb', padding: 24 }}>
      <h2 style={{ textAlign: 'center', color: '#2563eb', marginBottom: 20 }}>My Complaint History</h2>
      {complaints.length === 0 ? (
        <div>No complaints found.</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6' }}>
              <th style={{ padding: 8, border: '1px solid #e5e7eb' }}>Type</th>
              <th style={{ padding: 8, border: '1px solid #e5e7eb' }}>Location</th>
              <th style={{ padding: 8, border: '1px solid #e5e7eb' }}>Date</th>
              <th style={{ padding: 8, border: '1px solid #e5e7eb' }}>Status</th>
              <th style={{ padding: 8, border: '1px solid #e5e7eb' }}>Image</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c._id}>
                <td style={{ padding: 8, border: '1px solid #e5e7eb' }}>{c.type}</td>
                <td style={{ padding: 8, border: '1px solid #e5e7eb' }}>{c.location}</td>
                <td style={{ padding: 8, border: '1px solid #e5e7eb' }}>{new Date(c.date).toLocaleString()}</td>
                <td style={{ padding: 8, border: '1px solid #e5e7eb' }}>{c.status}</td>
                <td style={{ padding: 8, border: '1px solid #e5e7eb' }}>
                  {c.imageUrl ? <img src={c.imageUrl} alt="complaint" style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }} /> : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ComplaintHistory;
