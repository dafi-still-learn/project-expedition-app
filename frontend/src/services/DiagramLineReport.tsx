import React from "react";
import { DiagramLine } from "../components/DiagramLine";
import { useGetDataPaket } from "../hooks/useGetDataPaket";
import { useGetDataPelanggan } from "../hooks/useGetDataPelanggan";
import { useGetDataKurir } from "../hooks/useGetDataKurir";

import DiagramMultiLineFinansial from "../components/DiagramMultiLinFinansial";

export const DiagramLineReport = (): React.JSX.Element => {
  const { dataPaket } = useGetDataPaket();
  const { dataPelanggan } = useGetDataPelanggan();
  const { dataKurir } = useGetDataKurir();

  const diagramDataPaket = localStorage.getItem("paketDiagram");
  const diagramDataPelanggan = localStorage.getItem("pelangganDiagram");
  const diagramDataPembayaran = localStorage.getItem("pembayaranDiagram");
  const diagramDataKurir = localStorage.getItem("kurirDiagram");

  const harga_pengiriman = Array.isArray(
    dataPaket.map((item) => item.harga_pengiriman),
  )
    ? dataPaket.map((p) => {
        const raw = String(p.harga_pengiriman ?? "0");
        // Bersihkan format Indonesia: "Rp10.240.750,00" -> 10240750
        const cleaned = raw.replace(/[^\d,]/g, "").replace(",", ".");
        return parseFloat(cleaned) || 0;
      })
    : [];

  const id_pengiriman = Array.isArray(dataPaket)
    ? dataPaket.map((p: any) => {
        const raw = p ?? "";

        return raw.id;
      })
    : [];

  const id_pelanggan = Array.isArray(dataPelanggan)
    ? dataPelanggan.map((p: any) => {
        const raw = p ?? "";

        return raw.id;
      })
    : [];

  const id_kurir = Array.isArray(dataKurir)
    ? dataKurir.map((p: any) => {
        const raw = p ?? "";

        return raw.id;
      })
    : [];

  return (
    <>
      <div className="shadow-lg">
        <DiagramLine
          data={harga_pengiriman}
          labels={dataPaket.map((item) =>
            new Date(item.tanggal_pengiriman).toLocaleDateString("id-ID"),
          )}
          titleChart={"jumlah uang pengiriman"}
          typeChart={diagramDataPaket}
        />
      </div>
      <div className="shadow-lg">
        <DiagramLine
          data={id_pelanggan}
          labels={dataPaket.map((item) =>
            new Date(item.tanggal_pengiriman).toLocaleDateString("id-ID"),
          )}
          titleChart={"jumlah pelanggan"}
          typeChart={diagramDataPelanggan}
        />
      </div>
      <div className="shadow-lg">
        <DiagramLine
          data={id_kurir}
          labels={dataKurir.map((item) =>
            new Date(item.waktu_registrasi_kurir).toLocaleDateString("id-ID"),
          )}
          titleChart={"jumlah kurir"}
          typeChart={diagramDataKurir}
        />
      </div>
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
