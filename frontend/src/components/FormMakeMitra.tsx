import React, { useState, useEffect, FormEvent } from "react";
import { OnInputWilayah } from "../services/inputAutoCompleteWilayah";
import { postDataMitra } from "../services/dataMitra";
import { ConfirmPay } from "./ConfirmPay";
import { HandlePembayaran } from "../services/MetodePembayaran";
import { useAuth } from "../auth/AuthContext";

type FormDeliveryProps = {
  setNameWilayahMitraD: (value: string) => void;
  setAlamatMitraD: (value: string) => void;
  setJumlahKaryawanMitraD: (value: string) => void;
  setJumlahKendaraanMitraD: (value: string) => void;
  setStatusMitraD: (value: string) => void;
};

function FormMakeMitra({
  setNameWilayahMitraD,
  setAlamatMitraD,
  setJumlahKaryawanMitraD,
  setJumlahKendaraanMitraD,
  setStatusMitraD,
}: FormDeliveryProps): React.JSX.Element {
  const [handleConfirm, setHandleConfirm] = useState<boolean>(false);
  const [handlePayment, setHandelPayment] = useState<boolean>(false);

  const [nameWilayah, setNameWilayahMitra] = useState<string>("");
  const [alamatMitra, setAlamatMitra] = useState<string>("");
  const [jumlahKaryawan, setJumlahKaryawanMitra] = useState<string>("");
  const [jumlahKendaraan, setJumlahKendaraanMitra] = useState<string>("");
  const [statusMitra, setStatusMitra] = useState<string>("");

  const [idWilayahMitra, setIdWilayahMitra] = useState<string>("");

  const { token } = useAuth();

  // console.log("isi dari jarak", jarak);
  useEffect(() => {
    setNameWilayahMitraD(nameWilayah);
    setAlamatMitraD(alamatMitra);
    setJumlahKaryawanMitraD(jumlahKaryawan);
    setJumlahKendaraanMitraD(jumlahKendaraan);
    setStatusMitraD(statusMitra);
  }, [nameWilayah, alamatMitra, jumlahKaryawan, jumlahKendaraan, statusMitra]);

  const handleDataPengiriman = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      nameWilayah == "" ||
      alamatMitra == "" ||
      jumlahKaryawan == "" ||
      jumlahKendaraan == "" ||
      statusMitra == "" ||
      idWilayahMitra == ""
    ) {
      console.log("ISI FORM DATA PENGIRIMAN DENGAN BENAR");
    } else {
      try {
        const result = await postDataMitra(
          token,
          nameWilayah,
          alamatMitra,
          jumlahKaryawan,
          jumlahKendaraan,
          statusMitra,
          idWilayahMitra,
        );

        console.log("ini isi dari data pengiriman ", result);
        setHandleConfirm(true);
      } catch (err) {
        throw err;
      }
    }
  };

  // UNTUK TOMBOL YANG MENGATUR MEMASTIKAN BAHWA PEMERITAHUAN PENGISIAN DATA TELAH DIBACA OLEH USER
  const handleConfirmToggle = () => {
    setHandleConfirm(false);
  };
  // UNTUK TOMBOL YANG MEMASITKAN BAHWA USER SETUJU KE TAHAP SELANJUTNYA YAITU PEMBAYARAN DAN METODE NYA
  const handleConfirmTogglePay = () => {
    setHandleConfirm(false);
    setHandelPayment(true);
  };

  const handleConfirmPayment = () => {
    setHandelPayment(false);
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
            <label htmlFor="packet-nomorHp-pengirim" className="flex flex-col">
              wilayah mitra
              <OnInputWilayah
                setName={setNameWilayahMitra}
                setIdDaerah={setIdWilayahMitra}
              />
            </label>
            <label htmlFor="packet-pengirim" className="flex flex-col">
              alamat mitra
              <input
                type="text"
                name="packet-pengirim"
                id=""
                placeholder="enter name pengirim"
                onChange={(e) => setAlamatMitra(e.target.value)}
              />
            </label>
            <label htmlFor="packet-pengirim" className="flex flex-col">
              jumlah karyawan mitra
              <input
                type="text"
                name="packet-pengirim"
                id=""
                placeholder="enter name pengirim"
                onChange={(e) => setJumlahKaryawanMitra(e.target.value)}
              />
            </label>
            <label htmlFor="packet-pengirim" className="flex flex-col">
              jumlah kendaraan mitra
              <input
                type="text"
                name="packet-pengirim"
                id=""
                placeholder="enter name pengirim"
                onChange={(e) => setJumlahKendaraanMitra(e.target.value)}
              />
            </label>
            <label htmlFor="packet-jumlah" className="flex flex-col">
              status mitra
              <select
                name=""
                id=""
                onChange={(e) => setStatusMitra(e.target.value)}
              >
                <option value="kepala cabang">kepala cabang</option>
                <option value="kota/kabupaten">kota/kabupaten</option>
                <option value="kecamatan">kecamatan</option>
                <option value="desa">desa</option>
              </select>
            </label>
          </div>
          <button type="submit" className="w-[200px] h-[50px] button-form">
            daftar kurir
          </button>
        </form>
      </div>
      {handleConfirm && (
        <ConfirmPay
          onConfirm={handleConfirmToggle}
          onConfirmPay={handleConfirmTogglePay}
        />
      )}

      {handlePayment && (
        <HandlePembayaran onConfirmPembayaran={handleConfirmPayment} />
      )}
    </>
  );
}
export default FormMakeMitra;
