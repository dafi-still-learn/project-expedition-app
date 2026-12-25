import "../css/Profil.css";
import "../index.css";
import React, { useState } from "react";
import { usePostDataProfil } from "../services/dataProfil";
import { toast } from "react-toastify";

function Profil({ onComplete }: any): React.JSX.Element {
  const { mutate: postProfil, isPending } = usePostDataProfil();

  const [nama, setNama] = useState<string>("");
  const [panggilan, setPanggilan] = useState<string>("");
  const [tanggalLahir, setTanggalLahir] = useState<any>("");
  const [nomorHp, setNomorHp] = useState<string>("");
  const [alamat, setAlamat] = useState<string>("");
  const [penempatan, setPenempatan] = useState<string>("");
  const [jabatan, setJabatan] = useState<string>("");

  const userIdRaw = localStorage.getItem("userId");
  const email_user = localStorage.getItem("emailUser") ?? "";
  const user_id = userIdRaw ? Number(userIdRaw) : null;

  const handlerProfil = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (
        nama == "" ||
        panggilan == "" ||
        tanggalLahir == "" ||
        nomorHp == "" ||
        alamat == "" ||
        penempatan == "" ||
        jabatan == ""
      ) {
        alert("isi profil dengan benar");
      } else {
        if (!user_id) {
          alert("user_id tidak ditemukan di localStorage");
          return;
        }
        postProfil(
          {
            user_id: user_id,
            email_user: email_user,
            nama_user: nama,
            nama_panggilan: panggilan,
            tanggal_lahir_user: tanggalLahir,
            nomor_hp_user: nomorHp,
            alamat_sekarang: alamat,
            penempatan: penempatan,
            jabatan_sekarang: jabatan,
          },
          {
            onSuccess: (data) => {
              toast.success("profil berhasil ditambahkan");

              console.log("response profil ", data?.email_user);
              localStorage.setItem("email_user", data?.email_user);
              localStorage.setItem("nama_user", data?.nama_user);
              localStorage.setItem("nama_panggilan", data?.nama_panggilan);
              localStorage.setItem(
                "tanggal_lahir_user",
                data?.tanggal_lahir_user,
              );
              localStorage.setItem("nomor_hp_user", data?.nomor_hp_user);
              localStorage.setItem("alamat_sekarang", data?.alamat_sekarang);
              localStorage.setItem("penempatan", data?.penempatan);
              localStorage.setItem("jabatan_sekarang", data?.jabatan_sekarang);
              onComplete;
            },
          },
        );
      }
    } catch (err) {
      console.log("terjadi error pada pengiriman data profil", err);
    }
  };

  return (
    // DIGUNAKAN UNTUK FORM PENGISINA DATA PROFIL
    <>
      <div id="profil-container">
        <h1>buat profil</h1>
        <form onSubmit={handlerProfil} className="gr">
          <label htmlFor="nama">
            masukkan nama
            <input
              type="text"
              name="nama"
              id="nama"
              onChange={(e) => setNama(e.target.value)}
            />
          </label>

          <label htmlFor="panggilan">
            masukkan panggilan
            <input
              type="text"
              name="panggilan"
              id="panggilan"
              onChange={(e) => setPanggilan(e.target.value)}
            />
          </label>

          <label htmlFor="tanggalLahir">
            masukkan tanggal lahir
            <input
              type="date"
              name="tanggalLahir"
              id="tanggalLahir"
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
            />
          </label>

          <label htmlFor="nomorHp">
            masukkan nomor hp
            <input
              type="text"
              name="nomorHp"
              id="nomorHp"
              onChange={(e) => setNomorHp(e.target.value)}
            />
          </label>

          <label htmlFor="alamat">
            masukkan alamat sekarang
            <input
              type="text"
              name="alamat"
              id="alamat"
              onChange={(e) => setAlamat(e.target.value)}
            />
          </label>

          <label htmlFor="penempatan">
            masukkan penempatan sekarang
            <input
              type="text"
              name="penempatan"
              id="penempatan"
              onChange={(e) => setPenempatan(e.target.value)}
            />
          </label>

          <label htmlFor="jabatan">
            masukkan jabatan sekarang
            <input
              type="text"
              name="jabatan"
              id="jabatan"
              onChange={(e) => setJabatan(e.target.value)}
            />
          </label>

          <button type="submit">kirim</button>
        </form>
      </div>
    </>
  );
}

export default Profil;
