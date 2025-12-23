import { Routes, Route } from "react-router-dom";
import MobileVerify from "../pages/auth/MobileVerify";
import OtpVerify from "../pages/auth/OtpVerify";
import SignUp from "../pages/auth/SignUp";
import Login from "../pages/auth/Login";
import Home from "../pages/auth/Home";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MobileVerify />} />
    <Route path="/verify-otp" element={<OtpVerify />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/login" element={<Login />} />
    <Route path="/home" element={<Home />} />
  </Routes>
);

export default AppRoutes;
