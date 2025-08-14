const router = require('express').Router();
const exampleRoutes = require('./example');
const complaintsRoutes = require('./complaints');

// API routes
router.use('/example', exampleRoutes);
router.use('/complaints', complaintsRoutes);

module.exports = router;
