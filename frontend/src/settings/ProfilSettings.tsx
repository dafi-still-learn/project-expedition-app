// BERESI KOMPONEN UNTUK MENGGAMBARKAN FITUR DARI PENGELOLAAN PROFIL, FOTO, NAMA, EMAIL,

import { C } from "@boxicons/react";
import { JSX } from "react";
import React from "react";

export const ProfilPage = ({ setOpenEditProfilPage }: any): React.JSX.Element => {
  const nama_user = localStorage.getItem("nama_user");
  const nama_panggilan = localStorage.getItem("nama_panggilan");
  const email_user = localStorage.getItem("email_user");
  const tanggal_lahir_user = localStorage.getItem("tanggal_lahir_user");
  const nomor_hp_user = localStorage.getItem("nomor_hp_user");
  const alamat_sekarang = localStorage.getItem("alamat_sekarang");
  const penempatan = localStorage.getItem("penempatan");
  const jabatan_sekarang = localStorage.getItem("jabatan_sekarang");

  return (
    <>
      <div className="w-full h-full row-span-9 grid grid-rows">
        <div className="flex flex-col gap-8">
          <div>
            <h1>nama: </h1>
            <h1>{nama_user}</h1>
          </div>
          <div>
            <h1>panggilan: </h1>
            <h1>{nama_panggilan}</h1>
          </div>
          <div>
            <h1>email: </h1>
            <h1>{email_user}</h1>
          </div>
          <div>
            <h1>tanggal lahir: </h1>
            <h1>{tanggal_lahir_user}</h1>
          </div>
          <div>
            <h1>nomor hp: </h1>
            <h1>{nomor_hp_user}</h1>
          </div>
          <div>
            <h1>alamat: </h1>
            <h1>{alamat_sekarang}</h1>
          </div>
          <div>
            <h1>penempatan: </h1>
            <h1>{penempatan}</h1>
          </div>
          <div>
            <h1>jabatan: </h1>
            <h1>{jabatan_sekarang}</h1>
          </div>
        </div>
        <div>
          <button onClick={() => setOpenEditProfilPage(true)}>edit profil</button>
        </div>
      </div>
    </>
  );
};
