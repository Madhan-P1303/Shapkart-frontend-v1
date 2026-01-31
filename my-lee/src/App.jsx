
import { Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';


import Home from "./Component/Home";
import HomeNew from "./Component/HomeNew";
import SignIn from "./Component/SignIn";
import SignUp from "./Component/SignUp";
import ForgotPassword from "./Component/ForgotPassword";
import ResetPassword from "./Component/ResetPassword";
import Profile from "./Component/Profile";
import ProfileHome from "./Component/ProfileHome";
import Shopping from "./Component/Shopping";
import Checkout from "./Component/Checkout";
import Payment from "./Component/Payment";
import Review from "./Component/Review";
import Confirm from "./Component/Confirm";
import Orders from "./Component/Orders";
import Product from "./Component/Product";


import SellerLayout from "./Seller/SellerLayout";
import SellerDashboard from "./Seller/SellerDashboard";
import SellerProducts from "./Seller/SellerProducts";
import SellerOrders from "./Seller/SellerOrders";
import SellerInventory from "./Seller/SellerInventory";
import SellerAnalytics from "./Seller/SellerAnalytics";
import SellerPayments from "./Seller/SellerPayments";
import SellerSettings from "./Seller/SellerSettings";
import SellerAddProduct from "./Seller/SellerAddProduct";


import Audio from "./Product/Audio";
import Computer from "./Product/Computer";
import Camera from "./Product/Camera";
import Gaming from "./Product/Gaming";
import Phone from "./Product/Phone";
import Tablet from "./Product/Tablet";
import Wearable from "./Product/Wearable";


import Wishlist from "./Component/Wishlist";
import Settings from "./Component/Settings";
import OrderDetails from "./Component/OrderDetails";
import AddProduct from "./Component/AddProduct";
import NotFound from "./Component/NotFound";


import AdminLayout from "./Component/Admin/AdminLayout";
import AdminDashboard from "./Component/Admin/AdminDashboard";
import AdminUsers from "./Component/Admin/AdminUsers";
import AdminSellers from "./Component/Admin/AdminSellers";
import AdminProducts from "./Component/Admin/AdminProducts";
import AdminOrders from "./Component/Admin/AdminOrders";
import AdminCategories from "./Component/Admin/AdminCategories";
import AdminReports from "./Component/Admin/AdminReports";
import AdminLogistics from "./Component/Admin/AdminLogistics";
import AdminStaff from "./Component/Admin/AdminStaff";

import DeliveryLayout from "./Delivery/DeliveryLayout";
import DeliveryDashboard from "./Delivery/DeliveryDashboard";
import DeliverySettings from "./Delivery/DeliverySettings";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeNew />} />
        <Route path="/home" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profilehome" element={<ProfileHome />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Shopping />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/review" element={<Review />} />
        <Route path="/confirm" element={<Confirm />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order-details" element={<OrderDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/product" element={<Product />} />
        <Route path="/audio" element={<Audio />} />
        <Route path="/computer" element={<Computer />} />
        <Route path="/phone" element={<Phone />} />
        <Route path="/wearable" element={<Wearable />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/tablet" element={<Tablet />} />
        <Route path="/gaming" element={<Gaming />} />

        <Route path="/seller" element={<SellerLayout />}>
          <Route index element={<SellerDashboard />} />
          <Route path="dashboard" element={<SellerDashboard />} />
          <Route path="products" element={<SellerProducts />} />
          <Route path="add-product" element={<SellerAddProduct />} />
          <Route path="orders" element={<SellerOrders />} />
          <Route path="inventory" element={<SellerInventory />} />
          <Route path="analytics" element={<SellerAnalytics />} />
          <Route path="payments" element={<SellerPayments />} />
          <Route path="settings" element={<SellerSettings />} />
        </Route>

        <Route path="/delivery" element={<DeliveryLayout />}>
          <Route index element={<DeliveryDashboard />} />
          <Route path="dashboard" element={<DeliveryDashboard />} />
          <Route path="settings" element={<DeliverySettings />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="sellers" element={<AdminSellers />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="logistics" element={<AdminLogistics />} />
          <Route path="staff" element={<AdminStaff />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
