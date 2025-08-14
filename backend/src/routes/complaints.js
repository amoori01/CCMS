const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const upload = require('../middleware/upload');

// POST /complaints - submit a new complaint with image
router.post('/', upload.single('image'), complaintController.createComplaint);

// GET /complaints - get all complaints (optional)
router.get('/', complaintController.getComplaints);

module.exports = router;
