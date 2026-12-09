import "./index.css";
import "./css/Dashboard.css";
import { Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import LupaPassword from "./page/ResetPassword";
import ResetPasswordToken from "./page/ResetPasswordToken";
import { verifyEmail as VerifyEmail } from "./page/verifyEmail";
import Register from "./page/Register";
import { Navigate } from "react-router-dom";
import ExpeditionPage from "./api/ApiExpedition";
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
import RoleRoute from "./auth/RoleRoute";
// import { AuthContext } from "./auth/AuthContext";

function App() {
  return (
    <>
      <Routes>
        {/* <AuthContext> */}
        <Route path="*" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/lupa_password" element={<LupaPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/reset-password" element={<ResetPasswordToken />} />
        <Route path="/" element={<ExpeditionPage />}>
          {/* PAGE YANG BISA DIAKSES OLEH ADMIN */}
          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute allowedRoles={["ADMIN", "OPERATOR"]} />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="buat_pengiriman" element={<Buat_pengiriman />} />
              <Route path="buat_kurir" element={<Buat_kurir />} />
              <Route path="lacak_paket" element={<Lacak_paket />} />
              <Route path="lokasi" element={<Lokasi />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>
              <Route path="laporan" element={<Laporan />} />
              <Route path="buat_mitra" element={<Buat_mitra />} />
              <Route path="pengiriman" element={<Pengiriman />} />
              <Route path="pelanggan" element={<Pelanggan />} />
              <Route path="kurir" element={<Kurir />} />
              <Route path="pembayaran" element={<Pembayaran />} />
            </Route>
          </Route>

          {/* PAGE YANG BISA DIAKSES OLEH ADMIN DAN OPERATOR */}

          {/* PAGE YANG BISA DIAKSES OLEH OPERATOR */}
        </Route>
        {/* BAGIAN PAGE PAGE FITUR APP */}
        {/* </AuthContext> */}
      </Routes>
    </>
  );
}
export default App;
