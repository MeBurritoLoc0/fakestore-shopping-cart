import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import {
  getProducts,
  getCategories,
  getProductsByCategory,
} from "./services/productApi";

import Cart from "./components/Cart";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", selectedCategory],
    queryFn: () =>
      selectedCategory === "all"
        ? getProducts()
        : getProductsByCategory(selectedCategory),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) {
    return <h2>Loading products...</h2>;
  }

  if (isError) {
    return <h2>Something went wrong loading products.</h2>;
  }

  return (
    <main>
      <h1>FakeStore Shopping Cart</h1>
      <h2>Items in Cart: {cartItems.length}</h2>

      <Cart />

      <label>
        Select Category:{" "}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Products</option>

          {categories?.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <section className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h2>{product.title}</h2>
            <img
              src={product.image}
              alt={product.title}
              width="150"
              onError={(e) => {
                e.target.src = "https://placehold.co/150x150?text=No+Image";
              }}
            />
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
            <p>{product.description}</p>
            <p>Rating: {product.rating.rate}</p>

            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}

export default App;