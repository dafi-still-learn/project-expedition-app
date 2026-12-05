import "../css/MakeDelivery.css";

import React, { useState } from "react";
import FormMakeKurir from "../components/FormMakeKurir";

function Buat_kurir(): React.JSX.Element {
  const [name, setNameD] = useState<string>("");
  const [jalur, setJalurKurirD] = useState<string>("");
  const [daerah, setDaerahKurirD] = useState<string>("");
  const [status, setStatusKurirD] = useState<string>("");
  const [nomorHP, setNomorHpKurirD] = useState<string>("");
  const [alamat, setAlamatKurirD] = useState<string>("");
  return (
    <>
      <section className="w-screen h-screen" id="Container-make-delivery">
        <div className="h-[95%] w-full grid grid-cols-5 gap-6">
          <div className="col-span-3 make-delivery-card">
            <div className="grid grid-rows-15 gap-6 ">
              <h1 className="row-span-1">Buat Kurir</h1>
              <FormMakeKurir
                setNameD={setNameD}
                setJalurKurirD={setJalurKurirD}
                setDaerahKurirD={setDaerahKurirD}
                setStatusKurirD={setStatusKurirD}
                setNomorHpKurirD={setNomorHpKurirD}
                setAlamatKurirD={setAlamatKurirD}
              />
            </div>
          </div>
          <div
            className="col-span-2 h-full flex flex-col make-delivery-card overflow-y-scroll"
            id="detail-make-delivery"
          >
            <div className="row-span-10">
              <h1>Detail Data Kurir</h1>
              <ul className="flex flex-col gap-4">
                <li>
                  <h1>NAMA PAKET:</h1>
                  <h1>{name}</h1>
                </li>
                <li>
                  <h1>JALUR KURIR:</h1>
                  <h1>{jalur}</h1>
                </li>
                <li>
                  <h1>DAERAH KURIR:</h1>
                  <h1>{daerah}</h1>
                </li>
                <li>
                  <h1>STATUS KURIR:</h1>
                  <h1>{status}</h1>
                </li>
                <li>
                  <h1>NOMOR HP KURIR:</h1>
                  <h1>{nomorHP}</h1>
                </li>
                <li>
                  <h1>ALAMAT KURIR:</h1>
                  <h1>{alamat}</h1>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Buat_kurir;
