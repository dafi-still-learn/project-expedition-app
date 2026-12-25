import "../css/Profil.css";
import "../index.css";
import React, { useState } from "react";
import { usePutDataProfil } from "../services/dataProfil";
import { toast } from "react-toastify";

function EditProfil({ onComplete, onClose }: any): React.JSX.Element {
  // Prefill dari localStorage jika ada, jadi user tidak perlu ketik ulang
  const { mutate: editProfil, isPending } = usePutDataProfil();
  const userIdRaw = localStorage.getItem("userId");

  console.log("isi dari user id di edit profil", userIdRaw);
  const email_user = localStorage.getItem("emailUser") ?? "";
  const user_id = userIdRaw ? Number(userIdRaw) : null;

  // Gunakan tanggal lahir dari localStorage jika ada, format YYYY-MM-DD
  const storedTglLahir = localStorage.getItem("tanggal_lahir_user");
  const [tanggalLahir, setTanggalLahir] = useState<any>(
    storedTglLahir ? storedTglLahir.slice(0, 10) : "",
  );

  const [nama, setNama] = useState<string>(
    localStorage.getItem("nama_user") ?? "",
  );
  const [panggilan, setPanggilan] = useState<string>(
    localStorage.getItem("nama_panggilan") ?? "",
  );
  const [nomorHp, setNomorHp] = useState<string>(
    localStorage.getItem("nomor_hp_user") ?? "",
  );
  const [alamat, setAlamat] = useState<string>(
    localStorage.getItem("alamat_sekarang") ?? "",
  );
  const [penempatan, setPenempatan] = useState<string>(
    localStorage.getItem("penempatan") ?? "",
  );
  const [jabatan, setJabatan] = useState<string>(
    localStorage.getItem("jabatan_sekarang") ?? "",
  );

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
        editProfil(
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
              toast.success("profil berhasil di edit");

              console.log("response profil ", data?.data.email_user);
              localStorage.setItem("email_user", data?.data.email_user);
              localStorage.setItem("nama_user", data?.data.nama_user);
              localStorage.setItem("nama_panggilan", data?.data.nama_panggilan);
              localStorage.setItem(
                "tanggal_lahir_user",
                data?.data.tanggal_lahir_user,
              );
              localStorage.setItem("nomor_hp_user", data?.data.nomor_hp_user);
              localStorage.setItem(
                "alamat_sekarang",
                data?.data.alamat_sekarang,
              );
              localStorage.setItem("penempatan", data?.data.penempatan);
              localStorage.setItem(
                "jabatan_sekarang",
                data?.data.jabatan_sekarang,
              );
              onComplete?.();
            },
          },
        );

        // setelah sukses simpan: tutup form dan refresh data di dashboard
      }
    } catch (err) {
      console.log("terjadi error pada pengiriman data profil", err);
    }
  };

  const handlerBatal = () => {
    onClose?.();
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

          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}
          >
            <button
              type="button"
              onClick={handlerBatal}
              style={{
                padding: "4px 12px",
                background: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "4px",
              }}
            >
              batal
            </button>
            <button
              type="submit"
              style={{
                padding: "4px 12px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
              }}
            >
              simpan
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default EditProfil;
