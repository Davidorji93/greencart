import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import { Toaster } from "react-hot-toast";
import Footer from "./components/footer/Footer";
import { useAppContext } from "./context/AppContext";
import Login from "./components/login/Login";
import Products from "./pages/products/Products";
import ProductCategory from "./pages/product-category/ProductCategory";
import ProductDetails from "./pages/product-details/ProductDetails";
import Cart from "./pages/cart/Cart";
import AddAddress from "./pages/add-address/AddAddress";
import MyOrders from "./pages/my-orders/MyOrders";
import SellerLogin from "./components/seller/seller-login/SellerLogin";
import SellerLayout from "./pages/seller/seller-layout/SellerLayout";
import AddProduct from "./pages/seller/add-product/AddProduct";
import ProductList from "./pages/seller/product-list/ProductList";
import Orders from "./pages/seller/orders/Orders";
import VerifyPayment from "./pages/verify-payment/VerifyPayment";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller } = useAppContext();

  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <Login /> : null}
      <Toaster />
      <div
        className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>

        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/products/:category/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/verify-payment" element={<VerifyPayment />} />
          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>
      {!isSellerPath && <Footer />}
    </div>
  );
};

export default App;
