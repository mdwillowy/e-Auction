
function BuyerBidList({ bids }) {
  if (!bids || bids.length === 0) {
    return <h3>You haven't placed any bids yet.</h3>;
  }

  return (
    <div className='bid-list'>
      <h2>Your Bidding Activity</h2>
      {bids.map((bid) => (
        <div key={bid._id} className='bid-item'>
          <h4>{bid.item.name}</h4>
          <p>Your Bid: ${bid.amount}</p>
          <p>Current Price: ${bid.item.currentPrice}</p>
          <p>Status: <span className='status'>{bid.item.status}</span></p>
        </div>
      ))}
    </div>
  );
}

export default BuyerBidList;
