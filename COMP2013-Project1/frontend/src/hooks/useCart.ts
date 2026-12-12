import { useState } from "react";
import type { ClothingProduct } from "../data/data";
import type { ItemQuantity } from "../types/appTypes";
import type { CheckoutItems } from "../types/appTypes";

export default function useCart(products: ClothingProduct[]) {
  const [itemQuantity, setItemQuantity] = useState<ItemQuantity[]>([]);
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItems[]>([]);
  const [previousProducts, setPreviousProducts] = useState(products);

  function createQuantities() {
    return products.map((product) => ({
      id: product.id,
      userQuantity: 0,
      remainQuantity: product.quantity,
    }));
  }

  if (products !== previousProducts) {
    setPreviousProducts(products);
    setItemQuantity(createQuantities());
  }

  function handleItemQuantityChange(
    productId: number,
    delta: number,
    quantity: number,
  ) {
    const updatedItems = itemQuantity.map((product) =>
      product.id === productId
        ? {
            ...product,
            userQuantity:
              product.userQuantity + delta <= quantity &&
              product.userQuantity + delta >= 0
                ? product.userQuantity + delta
                : product.userQuantity,
          }
        : product,
    );

    setItemQuantity(updatedItems);
  }

  function handleAddToCheckout(
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) {
    if (userQuantity <= 0 || userQuantity > quantity) return;

    setCheckoutItems((prevCheckout) => {
      const exists = prevCheckout.some((item) => item.id === id);

      if (exists) {
        return prevCheckout.map((item) =>
          item.id === id
            ? { ...item, userQuantity: item.userQuantity + userQuantity }
            : item,
        );
      }

      return [
        ...prevCheckout,
        { id, image, name, quantity, userQuantity, price },
      ];
    });

    setItemQuantity((prevItems) =>
      prevItems.map((prev) =>
        prev.id === id
          ? {
              ...prev,
              userQuantity: 0,
              remainQuantity: prev.remainQuantity - prev.userQuantity,
            }
          : prev,
      ),
    );
  }

  function handleRemoveFromCheckout(productId: number) {
    const itemToRemove = checkoutItems.find(
      (product) => product.id === productId,
    );

    if (!itemToRemove) return;

    setCheckoutItems(
      checkoutItems.filter((product) => product.id !== productId),
    );

    setItemQuantity((prevItems) =>
      prevItems.map((product) =>
        product.id === productId
          ? {
              ...product,
              remainQuantity:
                product.remainQuantity + itemToRemove.userQuantity,
            }
          : product,
      ),
    );
  }

  function handleEmptyCheckout() {
    setItemQuantity(createQuantities());
    setCheckoutItems([]);
  }

  const checkoutTotal = checkoutItems.reduce(
    (total, item) => total + item.price * item.userQuantity,
    0,
  );

  return {
    itemQuantity,
    checkoutItems,
    checkoutTotal,
    handleAddToCheckout,
    handleRemoveFromCheckout,
    handleItemQuantityChange,
    handleEmptyCheckout,
  };
}
