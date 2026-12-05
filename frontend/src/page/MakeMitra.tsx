import "../css/MakeDelivery.css";

import FormMakeMitra from "../components/FormMakeMitra";
import React, { useState } from "react";

function Buat_mitra(): React.JSX.Element {
  const [nameWilayah, setNameWilayahD] = useState<string>("");
  const [alamatMitra, setAlamatMitraD] = useState<string>("");
  const [jumlahKaryawan, setJumlahKaryawanMitraD] = useState<string>("");
  const [jumlahKendaraan, setJumlahKendaraanMitraD] = useState<string>("");
  const [status, setStatusMitraD] = useState<string>("");

  return (
    <>
      <section className="w-screen h-screen" id="Container-make-delivery">
        <div className="h-[95%] w-full grid grid-cols-5 gap-6">
          <div className="col-span-3 make-delivery-card">
            <div className="grid grid-rows-15 gap-6 ">
              <h1 className="row-span-1">Buat Mitra</h1>
              <FormMakeMitra
                setNameWilayahMitraD={setNameWilayahD}
                setAlamatMitraD={setAlamatMitraD}
                setJumlahKaryawanMitraD={setJumlahKaryawanMitraD}
                setJumlahKendaraanMitraD={setJumlahKendaraanMitraD}
                setStatusMitraD={setStatusMitraD}
              />
            </div>
          </div>
          <div
            className="col-span-2 h-full flex flex-col make-delivery-card overflow-y-scroll"
            id="detail-make-delivery"
          >
            <div className="row-span-10">
              <h1>Detail Data Mitra</h1>
              <ul className="flex flex-col gap-4">
                <li>
                  <h1>NAMA WILAYAH MITRA:</h1>
                  <h1>{nameWilayah}</h1>
                </li>
                <li>
                  <h1>ALAMAT MITRA:</h1>
                  <h1>{alamatMitra}</h1>
                </li>
                <li>
                  <h1>JUMLAH KARYAWAN:</h1>
                  <h1>{jumlahKaryawan}</h1>
                </li>
                <li>
                  <h1>JUMLAH KENDARAAN:</h1>
                  <h1>{jumlahKendaraan}</h1>
                </li>
                <li>
                  <h1>STATUS MITRA:</h1>
                  <h1>{status}</h1>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Buat_mitra;
