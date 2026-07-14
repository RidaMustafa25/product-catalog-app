import { useState } from "react";

function AddProductForm({ onAddProduct }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newProduct = {
      title,
      price: Number(price),
      description,
      category,
      thumbnail,
    };

    onAddProduct(newProduct);

    setTitle("");
    setPrice("");
    setDescription("");
    setCategory("");
    setThumbnail("");
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      <input
        type="text"
        placeholder="Image URL"
        value={thumbnail}
        onChange={(event) => setThumbnail(event.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Product Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        required
      />
       
      <textarea
        placeholder="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      ></textarea>

      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProductForm;