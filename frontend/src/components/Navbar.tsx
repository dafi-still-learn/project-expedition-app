import { Bell } from "@boxicons/react";
import React from "react";
import dafi from "../assets/dafi.jpg";

export const Navbar = ({
  openProfilPage,
  openNotification,
}: {
  openProfilPage: React.Dispatch<React.SetStateAction<boolean>>;
  openNotification: React.Dispatch<React.SetStateAction<boolean>>;
}): React.JSX.Element => {
  const namaUser = localStorage.getItem("nama_panggilan");

  return (
    <>
      <div className="w-full h-full row-span-2 flex place-items-center">
        <div id="container-navbar" className="w-full h-full">
          <div className="flex justify-between w-full h-full">
            <button
              className="cursor-pointer flex gap-2 col-span-1"
              id="button-profil"
              onClick={() => openProfilPage(true)}
            >
              <img src={dafi} alt="" className="w-[30px] rounded-[50%]" />
              <h1>Hai, selamat datang {namaUser}</h1>
            </button>
            <div className="col-span-1 flex">
              <button
                className="cursor-pointer"
                onClick={() => openNotification(true)}
              >
                <Bell />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
