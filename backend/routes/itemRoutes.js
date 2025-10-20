const express = require('express');
const router = express.Router();
const { getItems, createItem, getMyItems, deleteItem } = require('../controllers/itemController'); // Add deleteItem
const { protect } = require('../middleware/authMiddleware');
const { sellerMiddleware } = require('../middleware/sellerMiddleware');

router.route('/').get(getItems).post(protect, sellerMiddleware, createItem);
router.route('/myitems').get(protect, sellerMiddleware, getMyItems);
router.route('/:id').delete(protect, sellerMiddleware, deleteItem);

module.exports = router;