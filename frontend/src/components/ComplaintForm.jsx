import React, { useState } from 'react';
import ComplaintMap from './ComplaintMap';


const ComplaintForm = () => {
  const [form, setForm] = useState({
    type: '',
    location: '',
    description: '',
    lat: '',
    lng: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : '');
  };

  const handleLocationSelect = ({ lat, lng }) => {
    setForm((prev) => ({ ...prev, lat, lng }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('type', form.type);
      formData.append('location', form.location);
      formData.append('description', form.description);
      if (form.lat && form.lng) {
        formData.append('lat', form.lat);
        formData.append('lng', form.lng);
      }
      if (image) {
        formData.append('image', image);
      }
      const res = await fetch('/api/complaints', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Complaint submitted successfully!');
        setForm({ type: '', location: '', description: '', lat: '', lng: '' });
        setImage(null);
        setPreview('');
      } else {
        setMessage(data.error || 'Failed to submit complaint.');
      }
    } catch {
      setMessage('Network error.');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 450, margin: '2rem auto', padding: 24, border: '1px solid #e5e7eb', borderRadius: 12, background: '#fff', boxShadow: '0 2px 8px #e5e7eb' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 20, color: '#2563eb' }}>Submit a Community Complaint</h2>
      <label style={{ fontWeight: 500 }}>Type of Issue:</label>
      <select name="type" value={form.type} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 12 }}>
        <option value="">Select type</option>
        <option value="water">Water</option>
        <option value="electric">Electric</option>
        <option value="road">Road</option>
        <option value="waste">Waste</option>
        <option value="traffic">Traffic</option>
      </select>

      <label style={{ fontWeight: 500 }}>Location (address):</label>
      <input name="location" value={form.location} onChange={handleChange} required placeholder="Enter location" style={{ width: '100%', padding: 8, marginBottom: 12 }} />

      <ComplaintMap onLocationSelect={handleLocationSelect} />

      <label style={{ fontWeight: 500 }}>Description:</label>
      <textarea name="description" value={form.description} onChange={handleChange} required placeholder="Describe the issue" style={{ width: '100%', padding: 8, marginBottom: 12, minHeight: 80 }} />

      <label style={{ fontWeight: 500 }}>Upload Image:</label>
      <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginBottom: 12 }} />
      {preview && <img src={preview} alt="Preview" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', marginBottom: 12, borderRadius: 8 }} />}

      <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px 0', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, fontSize: 16 }}>
        {loading ? 'Submitting...' : 'Submit Complaint'}
      </button>
      {message && <p style={{ color: message.includes('success') ? 'green' : 'red', textAlign: 'center', marginTop: 16 }}>{message}</p>}
    </form>
  );
};

export default ComplaintForm;
