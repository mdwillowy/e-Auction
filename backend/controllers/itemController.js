
const asyncHandler = require('express-async-handler');
const Item = require('../models/itemModel');

// Helper function to update expired auctions
const updateExpiredAuctions = async () => {
  const now = new Date();
  const expiredItems = await Item.find({ status: 'active', endTime: { $lt: now } });
  for (const item of expiredItems) {
    if (item.highestBidder) {
      item.status = 'sold';
    } else {
      item.status = 'expired';
    }
    await item.save();
  }
};

// @desc    Get all ACTIVE items with pagination and search
// @route   GET /api/items
// @access  Public
const getItems = asyncHandler(async (req, res) => {
  // Update expired auctions before fetching
  await updateExpiredAuctions();

  const { page = 1, limit = 10, search = '' } = req.query;
  const query = { status: 'active' };
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  const items = await Item.find(query)
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);
  const total = await Item.countDocuments(query);

  res.status(200).json({
    items,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  });
});

// @desc    Create a new item
// @route   POST /api/items
// @access  Private/Seller
const createItem = asyncHandler(async (req, res) => {
  const { name, description, startingPrice, endTime, imageUrl } = req.body;

  if (!name || !description || !startingPrice || !endTime) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  // Validation
  const sanitizedName = name.trim();
  const sanitizedDescription = description.trim();
  if (sanitizedName.length < 3) {
    res.status(400);
    throw new Error('Item name must be at least 3 characters long');
  }
  if (sanitizedDescription.length < 10) {
    res.status(400);
    throw new Error('Description must be at least 10 characters long');
  }
  if (startingPrice <= 0) {
    res.status(400);
    throw new Error('Starting price must be greater than 0');
  }
  const endDate = new Date(endTime);
  if (endDate <= new Date()) {
    res.status(400);
    throw new Error('End time must be in the future');
  }
  if (imageUrl && !/^https?:\/\/.+\.(jpg|jpeg|png|gif)$/i.test(imageUrl)) {
    res.status(400);
    throw new Error('Image URL must be a valid image link');
  }

  const item = await Item.create({
    user: req.user.id,
    name: sanitizedName,
    description: sanitizedDescription,
    startingPrice,
    endTime: endDate,
    imageUrl,
  });

  res.status(201).json(item);
});

// @desc    Get items for the logged-in seller
// @route   GET /api/items/myitems
// @access  Private/Seller
const getMyItems = asyncHandler(async (req, res) => {
  const items = await Item.find({ user: req.user.id });
  console.log('getMyItems: user id', req.user.id);
  console.log('getMyItems: found items', items);
  res.status(200).json(items);
});

// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Private/Seller
const deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  // Check if the logged-in user is the owner
  if (item.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Item.findByIdAndDelete(req.params.id);
  res.status(200).json({ id: req.params.id });
});

module.exports = {
  getItems,
  createItem,
  getMyItems,
  deleteItem,
};