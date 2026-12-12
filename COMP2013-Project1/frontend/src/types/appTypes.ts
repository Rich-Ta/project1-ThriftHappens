import type { ClothingProduct } from "../data/data";
import type { ChangeEvent, SubmitEvent } from "react";
import type { CardMode } from "./authTypes";

export interface ItemsContainerProps {
  mode: CardMode;
  products: ClothingProduct[];
  itemQuantity?: ItemQuantity[];
  handleItemQuantityChange?: (
    id: number,
    delta: number,
    quantity: number,
  ) => void;
  handleAddToCheckout?: (
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) => void;
  handleDeleteItem?: (id: number) => void;
  handleEditItem?: (id: number) => void;
}

export interface ItemQuantity {
  id: number;
  userQuantity: number;
  remainQuantity: number;
}

export interface CheckoutItems {
  id: number;
  name: string;
  price: number;
  userQuantity: number;
  quantity: number;
  image: string;
}

export interface CheckoutContainerProps {
  checkoutItems: CheckoutItems[];
  checkoutTotal: number;
  handleRemoveFromCheckout: (id: number) => void;
  handleEmptyCheckout: () => void;
}

export interface FormComponentProps {
  clothesArticle: ClothingProduct;
  responseMessage: string;
  handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleOnChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
}
