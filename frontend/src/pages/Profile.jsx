import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getMyItems } from '../features/items/itemSlice';
import { getUserBids } from '../features/items/bidSlice';
import SellerItemGrid from '../components/SellerItemGrid';
import BuyerBidList from '../components/BuyerBidList';

function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myItems, isLoading: itemsLoading } = useSelector((state) => state.items);
  const { bids, isLoading: bidsLoading } = useSelector((state) => state.bids);

  useEffect(() => {
    if (user?.role === 'seller') {
      dispatch(getMyItems());
    } else if (user?.role === 'buyer') {
      dispatch(getUserBids());
    }
  }, [dispatch, user]);

  console.log('Profile: user', user);
  console.log('Profile: myItems', myItems);
  console.log('Profile: itemsLoading', itemsLoading);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <>
      <section className='heading'>
        <h1>Welcome {user && user.name}</h1>
        <p>Your Personal Profile Page</p>
      </section>

      {user.role === 'seller' ? (
        itemsLoading ? <h1>Loading...</h1> : <SellerItemGrid items={myItems} />
      ) : (
        <div>
          {bidsLoading ? <h1>Loading...</h1> : <BuyerBidList bids={bids} />}
          <div className='won-items'>
            <h2>Your Won Items</h2>
            {bids.filter(bid => bid.item.status === 'sold' && bid.amount === bid.item.currentPrice).length > 0 ? (
              bids.filter(bid => bid.item.status === 'sold' && bid.amount === bid.item.currentPrice).map((bid) => (
                <div key={bid._id} className='won-item'>
                  <h4>{bid.item.name}</h4>
                  <p>Won for: ${bid.amount}</p>
                </div>
              ))
            ) : (
              <p>You haven't won any auctions yet.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Profile;
