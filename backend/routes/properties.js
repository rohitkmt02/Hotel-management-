const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');

router.post('/', propertyController.createProperty);
router.get('/search', propertyController.searchProperties);
router.get('/all', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyDetails);

module.exports = router;
