import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createItem, reset } from '../features/items/itemSlice';

function CreateItem() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startingPrice: '',
    endTime: '',
    imageUrl: '',
  });

  const { name, description, startingPrice, endTime, imageUrl } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(reset());
  }, [dispatch]);

  // Get user from auth state to protect the route
  const { user } = useSelector((state) => state.auth);

  // Get item state to handle async operations
  const { isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.items
  );

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success('Item created successfully!');
      navigate('/profile');
    }

    // Reset the state on component unmount
    return () => {
      dispatch(reset());
    };
  }, [isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!name || !description || !startingPrice || !endTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (startingPrice <= 0) {
      toast.error('Starting price must be greater than 0');
      return;
    }

    const endDate = new Date(endTime);
    if (endDate <= new Date()) {
      toast.error('End time must be in the future');
      return;
    }

    const itemData = {
      name,
      description,
      startingPrice: parseFloat(startingPrice),
      endTime,
      imageUrl,
    };

    dispatch(createItem(itemData));
  };

  // Guard clause to protect the page
  if (!user || user.role !== 'seller') {
    navigate('/dashboard');
    return null;
  }

  // Handle loading state
  if (isLoading) {
    return <h1>Creating Item...</h1>;
  }

  // Return the component's JSX
  return (
    <>
      <section className='heading'>
        <h1>Create New Item for Auction</h1>
        <p>Please fill out the form below</p>
      </section>

      <section className='form'>
        <form onSubmit={onSubmit}>
          <div className='form-group'>
            <label htmlFor='name'>Item Name</label>
            <input
              type='text'
              className='form-control'
              id='name'
              name='name'
              value={name}
              onChange={onChange}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='description'>Description</label>
            <textarea
              className='form-control'
              id='description'
              name='description'
              value={description}
              onChange={onChange}
              required
            ></textarea>
          </div>
          <div className='form-group'>
            <label htmlFor='startingPrice'>Starting Price</label>
            <input
              type='number'
              step='0.01'
              className='form-control'
              id='startingPrice'
              name='startingPrice'
              value={startingPrice}
              onChange={onChange}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='imageUrl'>Image URL</label>
            <input
              type='url'
              className='form-control'
              id='imageUrl'
              name='imageUrl'
              value={imageUrl}
              onChange={onChange}
              placeholder='https://example.com/image.jpg'
            />
          </div>
          <div className='form-group'>
            <label htmlFor='endTime'>Auction End Time</label>
            <input
              type='datetime-local'
              className='form-control'
              id='endTime'
              name='endTime'
              value={endTime}
              onChange={onChange}
              required
            />
          </div>
          <div className='form-group'>
            <button type='submit' className='btn btn-block' disabled={isLoading}>
              {isLoading ? 'Creating Item...' : 'List Item'}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

export default CreateItem;