import React from "react";
import "../css/Profil.css";

function ProfilPage({ setOpenEditProfilPage }: any): React.JSX.Element {
  return (
    <>
      <section
        className="w-screen h-screen overflow-auto"
        id="Container-customer"
      >
        <div>
          <h1>data profil</h1>
          <div>
            <h1>FOTO DIRI</h1>
          </div>
          <div>
            <h1>Nama</h1>
          </div>
          <div>
            <h1>Panggilan</h1>
          </div>
          <div>
            <h1>Tanggal lahir</h1>
          </div>
          <div>
            <h1>Nomor HP</h1>
          </div>
          <div>
            <h1>Alamat</h1>
          </div>
          <div>
            <h1>Penempatan</h1>
          </div>
          <div>
            <h1>Jabatan</h1>
          </div>
        </div>
        <div>
          <button className="button-form" onClick={setOpenEditProfilPage}>
            edit profil
          </button>
        </div>
      </section>
    </>
  );
}

export default ProfilPage;
