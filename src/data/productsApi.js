import productsData from "../../assets/data/products-data.json";
import { Product } from "./ProductClass.js";

console.log("productsApi.js laddad");

export async function fetchProducts() {
  const list = Array.isArray(productsData.products) ? productsData.products : [];
  const products = list.map((item) => new Product(item));

  console.log("fetchProducts ok, antal:", products.length);
  console.log("första:", products[0]);

  return products;
}
