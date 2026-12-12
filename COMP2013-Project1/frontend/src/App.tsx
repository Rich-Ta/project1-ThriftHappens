import "./App.css";
import HomePage from "./components/HomePage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BrowsePage from "./components/BrowsePage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import PrivateRoute from "./components/PrivateRoute";
import CustomerPage from "./components/CustomerPage";
import AdminPage from "./components/AdminPage";
import NotAuthorizedPage from "./components/NotAuthourizedPage";
import PageNotFound from "./components/PageNotFound";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/browse" element={<BrowsePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route element={<PrivateRoute requiredRole="customer" />}>
          <Route path="/shop" element={<CustomerPage />} />
        </Route>

        <Route element={<PrivateRoute requiredRole="admin" />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        <Route path="/not-authorized" element={<NotAuthorizedPage />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
