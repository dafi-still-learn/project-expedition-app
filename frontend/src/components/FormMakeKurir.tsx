import React, { useState, useEffect, FormEvent } from "react";
import { OnInputWilayah } from "../services/inputAutoCompleteWilayah";
import { postDataKurir } from "../services/dataKurir";
import { ConfirmKurir } from "./ConfirmKurir";
import { ConfirmAlertKurir } from "./AlertFormKurir";
import { HandlePembayaran } from "../services/MetodePembayaran";
import { useAuth } from "../auth/AuthContext";

type FormDeliveryProps = {
  setNameD: (value: string) => void;
  setJalurKurirD: (value: string) => void;
  setDaerahKurirD: (value: string) => void;
  setStatusKurirD: (value: string) => void;
  setNomorHpKurirD: (value: string) => void;
  setAlamatKurirD: (value: string) => void;
};

function FormMakeKurir({
  setNameD,
  setJalurKurirD,
  setDaerahKurirD,
  setStatusKurirD,
  setNomorHpKurirD,
  setAlamatKurirD,
}: FormDeliveryProps): React.JSX.Element {
  const [handleConfirm, setHandleConfirm] = useState<boolean>(false);
  const [handleConfirmAlert, setHandleConfirmAlert] = useState<boolean>(false);

  const [result, setResult] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(true);

  const [name, setName] = useState<string>("");
  const [jalur, setJalurKurir] = useState<string>("");
  const [daerah, setDaerahKurir] = useState<string>("");
  const [status, setStatusKurir] = useState<string>("");
  const [nomorHP, setNomorHpKurir] = useState<string>("");
  const [alamat, setAlamatKurir] = useState<string>("");

  const [idDaerahKurir, setIdDaerahKurir] = useState<string>("");

  const { token } = useAuth();

  // console.log("isi dari jarak", jarak);
  useEffect(() => {
    setNameD(name);
    setJalurKurirD(jalur);
    setDaerahKurirD(daerah);
    setStatusKurirD(status);
    setNomorHpKurirD(nomorHP);
    setAlamatKurirD(alamat);
  }, [name, jalur, daerah, status, alamat]);

  const handleDataPengiriman = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      name == "" ||
      jalur == "" ||
      daerah == "" ||
      status == "" ||
      nomorHP == "" ||
      alamat == ""
    ) {
      console.log("ISI FORM DATA PENGIRIMAN DENGAN BENAR");
    } else {
      try {
        const result = await postDataKurir(
          token,
          name,
          jalur,
          daerah,
          status,
          nomorHP,
          alamat,
        );

        console.log("ini isi dari data pengiriman ", result?.data);

        if (result?.data == true) {
          setHandleConfirmAlert(true);
          setHandleConfirm(false);
        } else {
          setHandleConfirmAlert(false);
          setHandleConfirm(true);
        }
      } catch (err) {
        throw err;
      } finally {
        setLoading(false);
      }
    }

    {
      loading && (
        <div>
          <h1>sedang menambahkan data ke backend...</h1>
        </div>
      );
    }
  };

  const handleConfirmAlertToggle = () => {
    setHandleConfirmAlert(false);
  };

  const handleConfirmToggle = () => {
    setHandleConfirm(false);
  };

  return (
    <>
      <div className="h-full w-full row-span-14">
        <form
          action=""
          className="flex flex-col gap-10"
          id="form-packet"
          onSubmit={handleDataPengiriman}
        >
          <div className="flex flex-col gap-6">
            <label htmlFor="packet-name" className="flex flex-col">
              nama kurir
              <input
                type="text"
                name="packet-name"
                id=""
                placeholder="enter name packet"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label htmlFor="packet-jumlah" className="flex flex-col">
              jalur kurir
              <select
                name=""
                id=""
                onChange={(e) => setJalurKurir(e.target.value)}
              >
                <option value="motor">motor</option>
                <option value="mobil">mobil</option>
                <option value="truck box">truck box</option>
                <option value="truck kontainer">truck kontainer</option>
                <option value="truck kontainer terbuka">
                  truck kontainer terbuka
                </option>
                <option value="speed boat">speed boat</option>
                <option value="motor air">motor air</option>
                <option value="kapal ferry">kapal ferry</option>
                <option value="kapal container">kapal kontainer</option>
                <option value="pesawat komersial">pesawat komersial</option>
                <option value="pesawat kargo">pesawat kargo</option>
              </select>
            </label>
            <label htmlFor="packet-jenis" className="flex flex-col">
              daerah kurir
              <OnInputWilayah
                setName={setDaerahKurir}
                setIdDaerah={setIdDaerahKurir}
              />
            </label>
            <label htmlFor="packet-jumlah" className="flex flex-col">
              status kurir
              <select
                name=""
                id=""
                onChange={(e) => setStatusKurir(e.target.value)}
              >
                <option value="paruh waktu">paruh waktu</option>
                <option value="waktu penuh">waktu penuh</option>
                <option value="kontrak">kontrak</option>
                <option value="harian">harian</option>
              </select>
            </label>

            <label htmlFor="packet-berat" className="flex flex-col">
              nomor hp kurir
              <input
                type="text"
                name="packet-berat"
                id=""
                placeholder="enter name packet"
                onChange={(e) => setNomorHpKurir(e.target.value)}
              />
            </label>
            <label htmlFor="packet-nomorHp-pengirim" className="flex flex-col">
              alamat kurir
              <input
                type="text"
                onChange={(e) => setAlamatKurir(e.target.value)}
              />
            </label>
          </div>
          <button type="submit" className="w-[200px] h-[50px] button-form">
            daftar kurir
          </button>
        </form>
      </div>

      {handleConfirmAlert && (
        <ConfirmAlertKurir onConfirmAlert={handleConfirmAlertToggle} />
      )}

      {handleConfirm && <ConfirmKurir onConfirm={handleConfirmToggle} />}
    </>
  );
}
export default FormMakeKurir;
