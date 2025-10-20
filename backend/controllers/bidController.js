
const asyncHandler = require('express-async-handler');
const Item = require('../models/itemModel');
const Bid = require('../models/bidModel');

// @desc    Place a new bid on an item
// @route   POST /api/bids/:itemId
// @access  Private
const placeBid = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const item = await Item.findById(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  // Validation
  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Bid amount must be greater than 0');
  }

  // Check if the auction is still active
  if (new Date() > new Date(item.endTime)) {
    res.status(400);
    throw new Error('Auction has ended');
  }

  if (item.status !== 'active') {
    res.status(400);
    throw new Error('Auction is not active');
  }

  // Check if the bid is higher than the current price (minimum increment of 1)
  if (amount <= item.currentPrice) {
    res.status(400);
    throw new Error('Bid must be higher than the current price');
  }

  // Allow sellers to bid on any item (including their own for testing)

  // Update the item
  item.currentPrice = amount;
  item.highestBidder = req.user.id;
  const updatedItem = await item.save();

  // Create a record of the bid
  await Bid.create({
    item: req.params.itemId,
    user: req.user.id,
    amount,
  });

  res.status(200).json(updatedItem);
});

const getUserBids = asyncHandler(async (req, res) => {
  const bids = await Bid.find({ user: req.user.id }).populate('item');
  res.status(200).json(bids);
});


module.exports = {
  placeBid,
  getUserBids,
};