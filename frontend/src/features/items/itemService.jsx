
import axios from 'axios';

const API_URL = '/api/items';

// Create new item
const createItem = async (itemData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, itemData, config);
  return response.data;
};

const getItems = async (page = 1, limit = 10, search = '') => {
  const response = await axios.get(`${API_URL}?page=${page}&limit=${limit}&search=${search}`);
  return response.data;
};

const getMyItems = async (token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.get(`${API_URL}/myitems`, config);
  console.log('getMyItems service: response data', response.data);
  return response.data;
};

const getUserBids = async (token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.get('/api/bids/mybids', config);
  return response.data;
};

//Delate item
const deleteItem = async (itemId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(`${API_URL}/${itemId}`, config);
  return response.data;
};

const placeBid = async (itemId, amount, config) => {
  const response = await axios.post(`/api/bids/${itemId}`, { amount }, config);
  return response;
};

const itemService = {
  createItem,
  getItems,
  getMyItems,
  getUserBids,
  deleteItem,
  placeBid,
};

export default itemService;
