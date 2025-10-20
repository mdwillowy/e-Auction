
const mongoose = require('mongoose');

const itemSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    imageUrl: {
      type: String,
      required: false, // Make it optional in case some items don't have an image
    },
    startingPrice: {
      type: Number,
      required: [true, 'Please add a starting price'],
    },
    currentPrice: {
      type: Number,
    },
    highestBidder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    endTime: {
      type: Date,
      required: [true, 'Please add an end time'],
    },
    status: {
      type: String,
      required: true,
      enum: ['active', 'sold', 'expired'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

// Set currentPrice to startingPrice initially
itemSchema.pre('save', function (next) {
  if (this.isNew) {
    this.currentPrice = this.startingPrice;
  }
  next();
});

module.exports = mongoose.model('Item', itemSchema);