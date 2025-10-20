
const express = require('express');
const router = express.Router();
const { placeBid, getUserBids } = require('../controllers/bidController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:itemId').post(protect, placeBid);
router.route('/mybids').get(protect, getUserBids);

module.exports = router;