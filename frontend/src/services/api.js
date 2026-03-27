import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Restaurant API calls
export const getRestaurants = () => axios.get(`${API_BASE_URL}/restaurants`);
export const getRestaurantById = (id) => axios.get(`${API_BASE_URL}/restaurants/${id}`);

// Menu API calls
export const getMenuByRestaurant = (restaurantId) => axios.get(`${API_BASE_URL}/menus/${restaurantId}`);
export const createMenuItem = (data) => axios.post(`${API_BASE_URL}/menus`, data);

// Order API calls
export const getUserOrders = (userId) => axios.get(`${API_BASE_URL}/orders/user/${userId}`);
export const getOrderById = (id) => axios.get(`${API_BASE_URL}/orders/${id}`);
export const createOrder = (data) => axios.post(`${API_BASE_URL}/orders`, data);
export const updateOrderStatus = (id, data) => axios.put(`${API_BASE_URL}/orders/${id}`, data);

// User API calls
export const registerUser = (data) => axios.post(`${API_BASE_URL}/users/register`, data);
export const loginUser = (data) => axios.post(`${API_BASE_URL}/users/login`, data);
export const getUserProfile = (id) => axios.get(`${API_BASE_URL}/users/${id}`);
