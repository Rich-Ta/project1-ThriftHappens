import ItemCard from "./ItemCard";
import type { ClothingProduct } from "../data/data";
import type { ItemsContainerProps } from "../types/appTypes";

export default function ItemsContainer({
  products,
  mode,
  itemQuantity = [],
  handleItemQuantityChange,
  handleAddToCheckout,
  handleDeleteItem,
  handleEditItem,
}: ItemsContainerProps) {
  return (
    <div className="items-container">
      {products.map((product: ClothingProduct) => {
        const selectedItem = itemQuantity.find(
          (item) => item.id === product.id,
        );

        if (!selectedItem) return null;

        return (
          <ItemCard
            key={product.id}
            product={product}
            mode={mode}
            userQuantity={selectedItem?.userQuantity ?? 0}
            remainQuantity={selectedItem?.remainQuantity ?? product.quantity}
            handleItemQuantityChange={handleItemQuantityChange}
            handleAddToCheckout={handleAddToCheckout}
            handleDeleteItem={handleDeleteItem}
            handleEditItem={handleEditItem}
          />
        );
      })}
    </div>
  );
}
