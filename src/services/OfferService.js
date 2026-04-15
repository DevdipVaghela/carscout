import axios from "axios";

const BASE_URL = "http://localhost:5000/api/offers";

export const createOfferApi = (offerData) => {
  return axios.post(`${BASE_URL}/create`, offerData);
};

export const getSellerOffersApi = (sellerId) => {
  return axios.get(`${BASE_URL}/seller/${sellerId}`);
};

export const getBuyerOffersApi = (buyerId) => {
  return axios.get(`${BASE_URL}/buyer/${buyerId}`);
};

export const updateOfferStatusApi = (offerId, data) => {
  return axios.put(`${BASE_URL}/update/${offerId}`, data);
};