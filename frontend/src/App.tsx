import "./index.css";
import "./css/Dashboard.css";
import { Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import LupaPassword from "./page/ResetPassword";
import ResetPasswordToken from "./page/ResetPasswordToken";
import { verifyEmail as VerifyEmail } from "./page/verifyEmail";
import Register from "./page/Register";
import { Navigate } from "react-router-dom";
import Layout from "./api/Layout";
import Pengiriman from "./page/Delivery";
import Buat_pengiriman from "./page/MakeDelivery";
import Buat_kurir from "./page/MakeKurir";
import Buat_mitra from "./page/MakeMitra";
import Lacak_paket from "./page/PacketTrack";
import Pelanggan from "./page/Customers";
import Kurir from "./page/Courier";
import Lokasi from "./page/Location";
import Pembayaran from "./page/Payment";
import Laporan from "./page/Report";
import Dashboard from "./page/Dashboard";
import ProtectedRoute from "./auth/ProctedRoute";

function App() {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/lupa_password" element={<LupaPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/reset-password" element={<ResetPasswordToken />} />

        {/* Protected routes - semua butuh autentikasi */}
        <Route path="/" element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            {/* Halaman yang bisa diakses ADMIN dan OPERATOR */}
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="buat_pengiriman" element={<Buat_pengiriman />} />
            <Route path="buat_kurir" element={<Buat_kurir />} />
            <Route path="lacak_paket" element={<Lacak_paket />} />
            <Route path="lokasi" element={<Lokasi />} />

            {/* Halaman yang HANYA bisa diakses ADMIN */}

            <Route
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}></ProtectedRoute>
              }
            >
              <Route path="laporan" element={<Laporan />} />
              <Route path="pengiriman" element={<Pengiriman />} />
              <Route path="kurir" element={<Kurir />} />
              <Route path="pelanggan" element={<Pelanggan />} />
              <Route path="pembayaran" element={<Pembayaran />} />
              <Route path="buat_mitra" element={<Buat_mitra />} />
              <Route path="buat_kurir" element={<Buat_kurir />} />
            </Route>

            {/* <Route
              path="laporan"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Laporan />
                </ProtectedRoute>
              }
            />
            <Route
              path="buat_mitra"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Buat_mitra />
                </ProtectedRoute>
              }
            />
            <Route
              path="pengiriman"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Pengiriman />
                </ProtectedRoute>
              }
            />
            <Route
              path="pelanggan"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Pelanggan />
                </ProtectedRoute>
              }
            />
            <Route
              path="kurir"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Kurir />
                </ProtectedRoute>
              }
            />
            <Route
              path="pembayaran"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <Pembayaran />
                </ProtectedRoute>
              }
            /> */}
          </Route>
        </Route>

        {/* Catch-all - harus di paling bawah */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
