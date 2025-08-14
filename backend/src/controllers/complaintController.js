const Complaint = require('../models/complaint');
const path = require('path');

// Create a new complaint
exports.createComplaint = async (req, res) => {
  try {
    const { type, location, description, lat, lng } = req.body;
    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }
    const complaint = new Complaint({
      type,
      location,
      description,
      coordinates: lat && lng ? { lat, lng } : undefined,
      imageUrl
    });
    await complaint.save();
    res.status(201).json({ message: 'Complaint submitted successfully', complaint });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit complaint' });
  }
};

// Optionally: Get all complaints
exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};
