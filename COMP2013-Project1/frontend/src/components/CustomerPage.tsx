import useProducts from "../hooks/useProducts";
import useCart from "../hooks/useCart";
import ItemsContainer from "./ItemsContainer";
import CheckoutContainer from "./CheckoutContainer";

export default function CustomerPage() {
  const { products } = useProducts();
  const {
    itemQuantity,
    checkoutItems,
    handleAddToCheckout,
    handleItemQuantityChange,
    handleRemoveFromCheckout,
  } = useCart(products);

  return (
    <div>
      <h1>Welcome to Thrift Happens</h1>
      <div className="MainAppBody">
        <ItemsContainer
          products={products}
          mode="customer"
          itemQuantity={itemQuantity}
          handleAddToCheckout={handleAddToCheckout}
          handleItemQuantityChange={handleItemQuantityChange}
        />

        <CheckoutContainer
          checkoutItems={checkoutItems}
          handleRemoveFromCheckout={handleRemoveFromCheckout}
        />
      </div>
    </div>
  );
}
