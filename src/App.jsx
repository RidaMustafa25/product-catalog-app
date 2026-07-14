import { useEffect, useState } from "react";
import "./App.css";

import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import Loader from "./components/Loader";


function App() {
  
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
 
  useEffect(() => {
    fetchProducts();
  }, []);

 
  async function fetchProducts() {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();

      setProducts(data.products);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }


  async function addProduct(product) {
    try {
      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      const newProduct = await response.json();

      
      setProducts((previousProducts) => [newProduct, ...previousProducts]);
    } catch (error) {
      console.log("Error adding product:", error);
    }
  }

  return (
    <div className="app">
      <h1>Product Catalog</h1>

      <button
  className="toggle-btn"
  onClick={() => setShowForm(!showForm)}
>
  {showForm ? "Close Form" : "Add Product"}
</button>

{showForm && (
  <AddProductForm onAddProduct={addProduct} />
)}

      {loading ? (
        <Loader />
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}

export default App;