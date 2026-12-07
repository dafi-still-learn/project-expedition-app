// BERISI REQUEST KE BACKEND UNTUK MENGEMBAILIKAN DATA YANG DIBUTUHKAN, MISALNYA PAKET, PELANGGAN, PEMBYARAN UNTUK DIGUNAKAN SECARA FISIK LAPORAN

import React, { use, useState } from "react";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";

export const ExportData = (): React.JSX.Element => {
  const [data, setData] = useState<string>("");
  const [format, setFormat] = useState<string>("csv");
  const [waktu, setWaktu] = useState<string>("");
  const { token } = useAuth();

  const exportData = async () => {
    const response = await baseURL.get(
      `/export_data_setting/export_data?data=${data}&waktu=${waktu}&format=${format}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    console.log(response);
  };

  return (
    <>
      <div className="w-full h-full row-span-9">
        <form action="" className="grid gap-3" onSubmit={exportData}>
          <select name="" id="" onChange={(e) => setData(e.target.value)}>
            <option value="paket">paket</option>
            <option value="pelanggan">pelanggan</option>
            <option value="pembayaran">pembayaran</option>
            <option value="kurir">kurir</option>
          </select>

          <select name="" id="" onChange={(e) => setWaktu(e.target.value)}>
            <option value="3">3 Hari</option>
            <option value="7">1 Minggu</option>
            <option value="30">1 Bulan</option>
            <option value="180">6 Bulan</option>
            <option value="365">1 Tahun</option>
          </select>

          <select name="" id="" onChange={(e) => setFormat(e.target.value)}>
            <option value="csv">CSV</option>
            <option value="excel">Excel</option>
          </select>
          <button type="submit">unduh</button>
        </form>
      </div>
    </>
  );
};
