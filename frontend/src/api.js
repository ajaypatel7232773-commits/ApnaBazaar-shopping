import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

let productsRequest;

export const fetchProducts = () => {
  if (!productsRequest) {
    productsRequest = api
      .get("/products")
      .then((r) =>
        r.data.map((product) => ({
          ...product,
          id: product._id ?? product.id,
        }))
      )
      .catch((err) => {
        productsRequest = null;
        throw err;
      });
  }

  return productsRequest;
};

export const placeOrder = (payload) =>
  api.post("/orders", payload).then((r) => r.data);

export const fetchOrders = () => api.get("/orders").then((r) => r.data);

export const fetchProfile = () => api.get("/profile").then((r) => r.data);

export const saveProfile = (payload) =>
  api.put("/profile", payload).then((r) => r.data);

export default api;