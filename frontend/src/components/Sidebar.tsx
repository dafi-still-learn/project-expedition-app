import {
  Dashboard,
  Truck,
  PlusCircle,
  PaperPlane,
  Community,
  Location,
  Report,
  WalletNote,
  Timeline,
} from "@boxicons/react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Dafi from "../assets/dafi.jpg";

function Sidebar({ openSettingsUsers }: any) {
  const { role } = useAuth();

  const username = localStorage.getItem("nama_user");

  return (
    <>
      <div
        className="fixed col-span-3 grid grid-cols-1 h-full justify-around bg-amber-300 border-r border-gray-300"
        id="Container-sidebar"
      >
        <div className="row-span-10 grid grid-rows-7 justify-between">
          <div id="logo" className="row-span-1">
            {/* LOGO ATAU NAMA */}
            <h1>Logistra</h1>
          </div>
          <div className="row-span-10 grid grid-rows-7">
            {role === "OPERATOR" && (
              <>
                <div
                  className="grid grid-rows-10 h-full row-span-6"
                  id="fiture"
                >
                  <Link to={"/dashboard"} className="button_link">
                    <Dashboard />
                    Dashboard
                  </Link>
                  <Link to={"/buat_pengiriman"} className="button_link">
                    <PlusCircle />
                    Buat Pengiriman
                  </Link>
                  <Link to={"/lacak_paket"} className="button_link">
                    <Timeline />
                    Lacak Paket
                  </Link>
                  <Link to={"/lokasi"} className="button_link">
                    <Location />
                    Lokasi
                  </Link>
                </div>
              </>
            )}

            {role == "ADMIN" && (
              <>
                <div
                  className="grid grid-rows-10 h-full row-span-6"
                  id="fiture"
                >
                  <Link to={"/dashboard"} className="button_link">
                    <Dashboard />
                    Dashboard
                  </Link>
                  <Link to={"/buat_pengiriman"} className="button_link">
                    <PlusCircle />
                    Buat Pengiriman
                  </Link>
                  <Link to={"/lacak_paket"} className="button_link">
                    <Timeline />
                    Lacak Paket
                  </Link>
                  <Link to={"/lokasi"} className="button_link">
                    <Location />
                    Lokasi
                  </Link>
                  <Link to={"/laporan"} className="button_link">
                    <Report />
                    Laporan
                  </Link>
                  <Link to={"/pengiriman"} className="button_link">
                    <PaperPlane />
                    Pengiriman
                  </Link>
                  <Link to={"/pelanggan"} className="button_link">
                    <Community />
                    Pelanggan
                  </Link>
                  <Link to={"/kurir"} className="button_link">
                    <Truck />
                    Kurir
                  </Link>
                  <Link to={"/pembayaran"} className="button_link">
                    <WalletNote />
                    Pembayaran
                  </Link>
                  <Link to={"/buat_kurir"} className="button_link">
                    <PlusCircle />
                    Buat Kurir
                  </Link>
                  <Link to={"/buat_mitra"} className="button_link">
                    <PlusCircle />
                    Buat Mitra
                  </Link>
                </div>
              </>
            )}
          </div>

          <button
            onClick={openSettingsUsers}
            className="cursor-pointer flex gap-4 place-items-center
          "
          >
            <img src={Dafi} alt="" className="w-[30px] rounded-[50%]" />{" "}
            <h1>{username}</h1>
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
