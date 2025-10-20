
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getItems } from '../features/items/itemSlice';
import ItemCard from "../components/ItemCard";

function Dashboard() {
  const dispatch = useDispatch();
  const { items: itemsData, isLoading } = useSelector((state) => state.items);

  // State for the live input value from the user
  const [search, setSearch] = useState('');
  
  // State for the debounced search term that we'll send to the API
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  
  const [page, setPage] = useState(1);

  // --- 1. THIS IS THE DEBOUNCING useEffect ---
  // It watches for changes in the 'search' state (as the user types).
  useEffect(() => {
    // Set up a timer to run after 500ms
    const timer = setTimeout(() => {
      // Once the timer is up, update the debouncedSearch state with the final search term.
      setDebouncedSearch(search);
      // When a new search is performed, always reset the view to page 1.
      setPage(1); 
    }, 500); // 500ms delay

    // This is the cleanup function. It runs every time the user types a new character.
    // It cancels the *previous* timer, so the API call doesn't happen until they stop typing.
    return () => {
      clearTimeout(timer);
    };
  }, [search]); // This effect only runs when the 'search' state changes.


  // --- 2. THIS IS THE DATA FETCHING useEffect ---
  // It now depends on the 'debouncedSearch' state, not the live one.
  // It will only run when the debounced term changes or when the page changes.
  useEffect(() => {
    dispatch(getItems({ page, search: debouncedSearch }));
  }, [dispatch, page, debouncedSearch]);


  const items = itemsData?.items || [];
  const totalPages = itemsData?.totalPages || 1;

  if (isLoading && page === 1 && !items.length) {
    return <h1>Loading...</h1>;
  }

  return (
    <>
      <section className='heading'>
        <h1>Live Auctions</h1>
        <p>Explore and bid on items from sellers around the world</p>
      </section>

      {/* 3. The form no longer needs an onSubmit handler or a button */}
      <div className='search-form'>
        <input
          type='text'
          placeholder='Search items...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='search-input'
        />
      </div>

      <div className='item-grid'>
        {isLoading && <h3 className='loading-text'>Searching...</h3>}
        {!isLoading && items.length === 0 && (
          <h3>No active auctions match your search</h3>
        )}
        {items.map((item) => (
          <ItemCard
            key={item._id}
            item={item}
            refresh={() => dispatch(getItems({ page, search: debouncedSearch }))}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className='pagination'>
          <button
            className='btn'
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button
            className='btn'
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default Dashboard;