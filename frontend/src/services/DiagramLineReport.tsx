import React from "react";
import { DiagramLine } from "../components/DiagramLine";
import { useGetDataPaket } from "../hooks/useGetDataPaket";
import { useGetDataPelanggan } from "../hooks/useGetDataPelanggan";
import { useGetDataKurir } from "../hooks/useGetDataKurir";

import DiagramMultiLineFinansial from "../components/DiagramMultiLinFinansial";
import { DiagramLinePaket } from "../components/DiagramLinePaket";
import { DiagramLinePelanggan } from "../components/DiagramLinePelanggan";
import { DiagramLineKurir } from "../components/DiagramLineKurir";

export const DiagramLineReport = (): React.JSX.Element => {
  const { dataPaket } = useGetDataPaket();
  const { dataPelanggan } = useGetDataPelanggan();
  const { dataKurir } = useGetDataKurir();

  // Ambil nilai tipe diagram dari localStorage (bisa null/undefined)
  const diagramDataPaket       = localStorage.getItem("paketDiagram");
  const diagramDataPelanggan   = localStorage.getItem("pelangganDiagram");
  const diagramDataPembayaran  = localStorage.getItem("pembayaranDiagram");
  const diagramDataKurir       = localStorage.getItem("kurirDiagram");

  // Pastikan tiap tipe chart selalu memiliki nilai default "line"
  // sehingga Chart.js tidak menerima "undefined" sebagai controller
  const diagramDataPaketFinal       = diagramDataPaket ?? "line";
  const diagramDataPelangganFinal   = diagramDataPelanggan ?? "line";
  const diagramDataKurirFinal       = diagramDataKurir ?? "line";

  const chartTypePaket = diagramDataPaketFinal === "line" ? "line" : "bar";
  const chartTypePelanggan = diagramDataPelangganFinal === "line" ? "line" : "bar";
  const chartTypeKurir = diagramDataKurirFinal === "line" ? "line" : "bar";

  // Validasi apakah dataPaket benar-benar array sebelum diproses
  const isPaketArray = Array.isArray(dataPaket);
  const isPelangganArray = Array.isArray(dataPelanggan);
  const isKurirArray = Array.isArray(dataKurir);

  // Hitung harga pengiriman (hanya jika dataPaket adalah array)
  const harga_pengiriman = isPaketArray
    ? dataPaket.map((item) => {
        const raw = String(item.harga_pengiriman ?? "0");
        // Bersihkan format Indonesia: "Rp10.240.750,00" → 10240750
        const cleaned = raw.replace(/[^\d,]/g, "").replace(",", ".");
        return parseFloat(cleaned) || 0;
      })
    : [];

  // Siapkan ID- dan label untuk paket
  const id_pengiriman = isPaketArray
    ? dataPaket.map((p) => {
        const raw = p ?? "";
        return raw.id;
      })
    : [];

  const labelsPaket = isPaketArray
    ? dataPaket.map((item) =>
        new Date(item.tanggal_pengiriman).toLocaleDateString("id-ID"),
      )
    : [];

  // Siapkan ID- dan label untuk pelanggan
  const id_pelanggan = isPelangganArray
    ? dataPelanggan.map((p) => {
        const raw = p ?? "";
        return raw.id;
      })
    : [];

  const labelsPelanggan = isPelangganArray
    ? dataPelanggan.map((item) =>
        new Date(item.tanggal_pengiriman).toLocaleDateString("id-ID"),
      )
    : [];

  // Siapkan ID- dan label untuk kurir
  const id_kurir = isKurirArray
    ? dataKurir.map((p) => {
        const raw = p ?? "";
        return raw.id;
      })
    : [];

  const labelsKurir = isKurirArray
    ? dataKurir.map((item) =>
        new Date(item.waktu_registrasi_kurir).toLocaleDateString("id-ID"),
      )
    : [];

  return (
    <>
      {/* Diagram paket – gunakan tipe chart dengan default "line" */}
      <div className="shadow-lg">
        <DiagramLinePaket
          data={harga_pengiriman}
          labels={labelsPaket}
          titleChart={"jumlah uang pengiriman"}
          typeChart={chartTypePaket}
        />
      </div>

      {/* Diagram pelanggan – gunakan tipe chart pelanggan */}
      <div className="shadow-lg">
        <DiagramLinePelanggan
          data={id_pelanggan}
          labels={labelsPelanggan}
          titleChart={"jumlah pelanggan"}
          typeChart={chartTypePelanggan}
        />
      </div>

      {/* Diagram kurir – gunakan tipe chart kurir */}
      <div className="shadow-lg">
        <DiagramLineKurir
          data={id_kurir}
          labels={labelsKurir}
          titleChart={"jumlah kurir"}
          typeChart={chartTypeKurir}
        />
      </div>

      {/* Diagram gabungan */}
      <div className="shadow-lg">
        <DiagramMultiLineFinansial
          dataPengiriman={id_pengiriman}
          dataPelanggan={id_pelanggan}
          dataKurir={id_kurir}
        />
      </div>
    </>
  );
};
