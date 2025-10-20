
import { useDispatch, useSelector } from 'react-redux';
import { deleteItem } from '../features/items/itemSlice';
import ItemCard from './ItemCard';

function SellerItemGrid({ items }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleDelete = (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      dispatch(deleteItem(itemId));
    }
  };

  return (
    <div className='item-grid'>
      {items && items.length > 0 ? (
        items.map((item) => (
          <div key={item._id} className='item-container'>
            <ItemCard item={item} />
            {user && user.role === 'seller' && item.user === user._id && (
              <button
                onClick={() => handleDelete(item._id)}
                className='delete-btn'
                style={{ marginTop: '10px', backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
              >
                Delete Item
              </button>
            )}
          </div>
        ))
      ) : (
        <h3>No items to display</h3>
      )}
    </div>
  );
}

export default SellerItemGrid;
