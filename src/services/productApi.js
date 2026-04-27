import axios from 'axios';

const PRODUCT_API = axios.create({
  baseURL: 'http://localhost:8085/product-service/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default PRODUCT_API;