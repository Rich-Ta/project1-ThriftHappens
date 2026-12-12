import ItemsContainer from "./ItemsContainer";
import FormComponent from "./FormComponent";
import useInventory from "../hooks/useInventory";
import NavBar from "./NavBar";

export default function AdminPage() {
  const {
    products,
    clothesArticle,
    responseMessage,
    handleOnChange,
    handleOnSubmit,
    handleDeleteItem,
    handleEditItem,
  } = useInventory();

  return (
    <div>
      <h1>Inventory Management</h1>
      <div className="MainAppBody">
        <ItemsContainer
          products={products}
          mode="admin"
          handleDeleteItem={handleDeleteItem}
          handleEditItem={handleEditItem}
        />
        <FormComponent
          clothesArticle={clothesArticle}
          responseMessage={responseMessage}
          handleOnChange={handleOnChange}
          handleOnSubmit={handleOnSubmit}
        />
      </div>
    </div>
  );
}
