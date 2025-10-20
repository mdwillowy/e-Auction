
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { placeBid } from '../features/items/bidSlice';
import { toast } from 'react-toastify';

function ItemCard({ item, refresh }) {
  const [bidAmount, setBidAmount] = useState('');
  const [showBidForm, setShowBidForm] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { isLoading } = useSelector((state) => state.bids);

  const handleBidSubmit = (e) => {
    e.preventDefault();
    if (!bidAmount || bidAmount <= item.currentPrice) {
      toast.error('Bid must be higher than current price');
      return;
    }
    dispatch(placeBid({ itemId: item._id, amount: parseFloat(bidAmount) }))
      .unwrap()
      .then(() => {
        toast.success('Bid placed successfully!');
        setBidAmount('');
        setShowBidForm(false);
        if (refresh) refresh(); // Refresh the item list to show updated price
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const isAuctionActive = item.status === 'active' && new Date(item.endTime) > new Date();
  const canBid = user && user.role === 'buyer' && isAuctionActive && item.user !== user._id;

  return (
    <div className='item-card'>
      {/* Status badge in top-left */}
      <span className={`status status-${item.status} status-top-left`}>{item.status}</span>

      {/* Bid button in top-right */}
      {canBid && (
        <button
          className='bid-btn-top-right'
          onClick={() => setShowBidForm(!showBidForm)}
        >
          {showBidForm ? 'Cancel Bid' : 'Place Bid'}
        </button>
      )}

      {/* Conditionally render the image only if imageUrl exists */}
      {item.imageUrl && (
        <img src={item.imageUrl} alt={item.name} className='item-card-image' />
      )}

      <div className='item-card-body'>
        <h3>{item.name}</h3>
        <p>Current Price: ${item.currentPrice}</p>
        <p>Ends: {new Date(item.endTime).toLocaleString()}</p>
        {showBidForm && (
          <form onSubmit={handleBidSubmit} className='bid-form'>
            <input
              type='number'
              step='0.01'
              placeholder={`Min bid: $${(item.currentPrice + 0.01).toFixed(2)}`}
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              required
            />
            <button type='submit' className='btn' disabled={isLoading}>
              {isLoading ? 'Bidding...' : 'Submit Bid'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ItemCard;
