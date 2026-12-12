import useProducts from "../hooks/useProducts";
import ItemsContainer from "./ItemsContainer";

export default function BrowsePage() {
  const { products } = useProducts();
  return (
    <div>
      <h1>Browse Inventory</h1>
      <ItemsContainer products={products} mode="public" />
    </div>
  );
}
