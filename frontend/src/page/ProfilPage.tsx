import React from "react";

export const ProfilPage = ({ setClose }: any): React.JSX.Element => {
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
      <div
        className="fixed w-250 h-200 grid gap-3 p-3 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white shadow-lg rounded-2xl z-50"
        id="container-profil-page"
      >
        <h1>data profil</h1>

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

        <button onClick={() => setClose(false)} className="button-form">
          tutup
        </button>
      </div>
    </>
  );
};
