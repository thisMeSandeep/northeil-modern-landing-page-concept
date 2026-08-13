import { Suspense } from "react";
import { headers } from "next/headers";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products</h1>
      <ProductList />
      <Suspense fallback={<p>Loading cart...</p>}>
        <Cart />
      </Suspense>
    </div>
  );
}

async function ProductList() {
  "use cache";
  const products = ["Sneakers", "Backpack", "Water Bottle"];
  return (
    <ul>
      {products.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

async function Cart() {
  await headers(); // forces this to be per-request (dynamic)
  await new Promise((r) => setTimeout(r, 5000)); // artificial delay so you can SEE it stream in
  return <p>Cart: 2 items</p>;
}
