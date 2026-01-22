import productsData from "../../assets/data/products-data.json";
import { Product } from "../Class/ProductClass.js";

console.log("productsApi.js laddad");

export async function fetchProducts() {
  try {
    const list = Array.isArray(productsData.products)
      ? productsData.products
      : [];

    const products = list.map((item) => new Product(item));

    console.log("fetchProducts ok, antal:", products.length);

    return products;
  } catch (error) {
    console.error("fetchProducts error:", error);
    return [];
  }
}
