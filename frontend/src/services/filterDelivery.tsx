import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import baseURL from "../api/Axios";
import { useQuery } from "@tanstack/react-query";

// ===== TIPE DATA =====
type FilterParams = {
  nama_pengirim?: string;
  nama_paket?: string;
  tipe_paket?: string;
  asal_kota?: string;
  tujuan_kota?: string;
  waktu?: string;
};

// ===== CUSTOM HOOK UNTUK FETCH DATA DENGAN FILTER =====
export const useFilterDelivery = (
  filterParams: FilterParams,
  enabled: boolean = false,
) => {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["delivery-filter", filterParams],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (filterParams.nama_pengirim)
        params.append("nama_pengirim", filterParams.nama_pengirim);
      if (filterParams.nama_paket)
        params.append("nama_paket", filterParams.nama_paket);
      if (filterParams.tipe_paket)
        params.append("tipe_paket", filterParams.tipe_paket);
      if (filterParams.asal_kota)
        params.append("asal_kota", filterParams.asal_kota);
      if (filterParams.tujuan_kota)
        params.append("tujuan_kota", filterParams.tujuan_kota);
      if (filterParams.waktu) params.append("waktu", filterParams.waktu);

      const queryString = params.toString();
      const response = await baseURL.get(`/pengiriman/filter?${queryString}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    },
    enabled: enabled, // Hanya fetch jika enabled = true
    staleTime: 30000, // Cache selama 30 detik
  });
};

// ===== KOMPONEN UI FORM FILTER =====
type FilterDeliveryProps = {
  onFilter: (params: FilterParams) => void;
  onClose: () => void;
};

export const FitlerDelivery = ({
  onFilter,
  onClose,
}: FilterDeliveryProps): React.JSX.Element => {
  const [namaPengirim, setNamaPengirim] = useState<string>("");
  const [namaPaket, setNamaPaket] = useState<string>("");
  const [tipePaket, setTipePaket] = useState<string>("");
  const [asalKota, setAsalKota] = useState<string>("");
  const [tujuanKota, setTujuanKota] = useState<string>("");
  const [waktu, setWaktu] = useState<string>("7");

  const handleFilterData = (e: React.FormEvent) => {
    e.preventDefault();

    const filterParams: FilterParams = {};

    if (namaPengirim) filterParams.nama_pengirim = namaPengirim;
    if (namaPaket) filterParams.nama_paket = namaPaket;
    if (tipePaket) filterParams.tipe_paket = tipePaket;
    if (asalKota) filterParams.asal_kota = asalKota;
    if (tujuanKota) filterParams.tujuan_kota = tujuanKota;
    if (waktu) filterParams.waktu = waktu;

    onFilter(filterParams);
    onClose();
  };

  const handleReset = () => {
    setNamaPengirim("");
    setNamaPaket("");
    setTipePaket("");
    setAsalKota("");
    setTujuanKota("");
    setWaktu("7");
  };

  return (
    <>
      <div
        className="p-[20px] w-100 h-80 fixed flex gap-3 bg-white z-1000 rounded-xl translate-x-[-50%] translate-y-[-50%] top-[50%] left-[50%] outline-2 p-10"
        id="filter-pengiriman"
      >
        <button
          onClick={onClose}
          className="fixed right-[10px] top-[10px] cursor-pointer"
        >
          X
        </button>
        <form onSubmit={handleFilterData} className="grid grid-rows-8 gap-2">
          <div className="flex flex-col justify-around gap-2 row-span-6">
            <label htmlFor="nama_pengirim">
              nama pengirim
              <input
                type="text"
                id="nama_pengirim"
                value={namaPengirim}
                onChange={(e) => setNamaPengirim(e.target.value)}
                placeholder="Cari nama pengirim..."
              />
            </label>
            <label htmlFor="nama_paket">
              nama paket
              <input
                type="text"
                id="nama_paket"
                value={namaPaket}
                onChange={(e) => setNamaPaket(e.target.value)}
                placeholder="Cari nama paket..."
              />
            </label>
            <label htmlFor="tipe_paket">
              tipe paket
              <input
                type="text"
                id="tipe_paket"
                value={tipePaket}
                onChange={(e) => setTipePaket(e.target.value)}
                placeholder="Misal: Dokumen, Barang"
              />
            </label>
            <label htmlFor="asal_kota">
              asal kota
              <input
                type="text"
                id="asal_kota"
                value={asalKota}
                onChange={(e) => setAsalKota(e.target.value)}
                placeholder="Kota asal..."
              />
            </label>
            <label htmlFor="tujuan_kota">
              tujuan kota
              <input
                type="text"
                id="tujuan_kota"
                value={tujuanKota}
                onChange={(e) => setTujuanKota(e.target.value)}
                placeholder="Kota tujuan..."
              />
            </label>
          </div>
          <div className="row-span-1">
            <select
              name="waktu"
              id="waktu"
              value={waktu}
              onChange={(e) => setWaktu(e.target.value)}
              className="w-full p-1 border rounded"
            >
              <option value="3">3 hari terakhir</option>
              <option value="7">7 hari terakhir</option>
              <option value="14">14 hari terakhir</option>
              <option value="30">30 hari terakhir</option>
              <option value="">Semua waktu</option>
            </select>
          </div>
          <div className="flex gap-2 row-span-1">
            <button
              type="button"
              onClick={handleReset}
              className="w-1/2 h-10 bg-gray-200 rounded hover:bg-gray-300"
            >
              Reset
            </button>
            <button
              type="submit"
              className="w-1/2 h-10 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Filter
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
