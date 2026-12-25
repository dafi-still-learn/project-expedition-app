import "../index.css";
import { useState } from "react";
import { Filter } from "@boxicons/react";
import DetailDelivery from "../components/DetailDelivery";
import { useGetDataPaket } from "../hooks/useGetDataPaket";
import { FitlerDelivery, useFilterDelivery } from "../services/filterDelivery";

type FilterParams = {
  nama_pengirim?: string;
  nama_paket?: string;
  tipe_paket?: string;
  asal_kota?: string;
  tujuan_kota?: string;
  waktu?: string;
};

const Pengiriman = () => {
  const { dataPaket } = useGetDataPaket();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [openFilter, setOpenFilter] = useState<boolean>(false);
  const [filterParams, setFilterParams] = useState<FilterParams | null>(null);

  // Gunakan TanStack Query untuk filter (hanya aktif jika filterParams tidak null)
  const { data: filteredData, isLoading: loadingFilter } = useFilterDelivery(
    filterParams ?? {},
    filterParams !== null,
  );

  // Data yang akan dirender: jika filter aktif gunakan hasil filter, else gunakan dataPaket
  const displayData =
    filterParams !== null && Array.isArray(filteredData)
      ? filteredData
      : dataPaket;

  const handleFilter = (params: FilterParams) => {
    // Jika semua parameter kosong, reset filter
    const hasFilter = Object.values(params).some((v) => v && v.trim() !== "");
    setFilterParams(hasFilter ? params : null);
  };

  const handleResetFilter = () => {
    setFilterParams(null);
  };

  return (
    <>
      {/* filter modal */}
      {openFilter && (
        <FitlerDelivery
          onFilter={handleFilter}
          onClose={() => setOpenFilter(false)}
        />
      )}

      <div className="w-screen h-screen relative" id="Container-delivery">
        <div className="w-full h-full relative" id="delivery">
          <div className="grid gap-6 grid-cols-5 w-full h-full">
            <div className="col-span-4 overflow-y-scroll grid gap-2 grid-rows-10">
              {/* header & tombol filter */}
              <div className="flex justify-between items-center bg-amber-200 row-span-1 delivery-card p-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-semibold">pengiriman</h1>
                  {filterParams && (
                    <span className="text-sm text-gray-700 bg-white/60 px-2 py-1 rounded">
                      Filter aktif
                      <button
                        onClick={handleResetFilter}
                        className="ml-2 text-red-600 hover:underline"
                      >
                        (reset)
                      </button>
                    </span>
                  )}
                </div>

                <button
                  className="cursor-pointer p-2 hover:bg-amber-300 rounded"
                  onClick={() => setOpenFilter(true)}
                  title="Filter pengiriman"
                >
                  <Filter />
                </button>
              </div>

              {/* daftar paket */}
              <div className="overflow-y-scroll row-span-9 flex flex-col delivery-card grid gap-3">
                {loadingFilter ? (
                  <p className="text-center text-gray-500">Memuat data...</p>
                ) : displayData.length === 0 ? (
                  <p className="text-center text-gray-500">Tidak ada data</p>
                ) : (
                  displayData.map((item) => (
                    <ul
                      key={item.id}
                      className="grid grid-cols-28 cursor-pointer h-[130px] pengiriman-card-detail"
                      onClick={() => setSelectedItem(item)}
                    >
                      <li className="col-span-2">paket: {item.id}</li>
                      <li className="col-span-3">nama: {item.nama_pengirim}</li>
                      <li className="col-span-5">
                        nama paket: {item.nama_paket}
                      </li>
                      <li className="col-span-4">
                        asal pengiriman: {item.asal_paket}
                      </li>
                      <li className="col-span-4">
                        tujuan pengiriman: {item.tujuan_paket}
                      </li>
                      <li className="col-span-5">
                        tanggal pengiriman:
                        {item.tanggal_pengiriman
                          ? typeof item.tanggal_pengiriman === "object" &&
                            item.tanggal_pengiriman instanceof Date
                            ? item.tanggal_pengiriman.toLocaleDateString(
                                "id-ID",
                              )
                            : new Date(
                                item.tanggal_pengiriman,
                              ).toLocaleDateString("id-ID")
                          : "Belum ada"}
                      </li>
                      <li className="col-span-4">
                        harga pengiriman: {item.harga_pengiriman}
                      </li>
                      <li className="col-span-1">
                        jumlah paket: {item.jumlah_paket}
                      </li>
                    </ul>
                  ))
                )}
              </div>
            </div>
            {/* detail yang muncul setelah item dipilih */}
            <DetailDelivery
              id={selectedItem?.id}
              nama={selectedItem?.nama_pengirim}
              nama_paket={selectedItem?.nama_paket}
              asal_paket={selectedItem?.asal_paket}
              tujuan_paket={selectedItem?.tujuan_paket}
              harga_paket={selectedItem?.harga_pengiriman}
              jumlah_paket={selectedItem?.jumlah_paket}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Pengiriman;
