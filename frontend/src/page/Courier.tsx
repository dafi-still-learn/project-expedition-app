import { FilterKurir } from "../services/filterKurir";
import { useState } from "react";
import { useGetDataKurir } from "../hooks/useGetDataKurir";

function Kurir() {
  const { dataKurir } = useGetDataKurir();

  const [dataFilter, setDataFilter] = useState<any[]>([]);

  const displayData =
    Array.isArray(dataFilter) && dataFilter.length > 0 ? dataFilter : dataKurir;
  console.log("data dari filter data ", displayData);
  return (
    <>
      <section className="w-screen h-screen grid" id="Container-courir">
        <div className="grid gap-10 grid-rows-7 overflow-hidden h-full w-full">
          <div className="row-span-1 kurir-card">
            <div className="w-full h-full">
              <FilterKurir filterData={setDataFilter}></FilterKurir>
            </div>
          </div>
          <div className="row-span-6 kurir-card grid gap-3 overflow-y-scroll">
            {displayData.length === 0 ? (
              <p className="text-center text-gray-500">Tidak ada data</p>
            ) : (
              displayData.map((item) => {
                return (
                  <ul className="row-span-1 grid grid-cols-21 kurir-card-detail">
                    <li className="col-span-3">{item.nama_kurir}</li>
                    <li className="col-span-3">{item.jalur_kurir}</li>
                    <li className="col-span-3">{item.daerah_kurir}</li>
                    <li className="col-span-3">{item.status_kurir}</li>
                    <li className="col-span-3">{item.nomor_hp_kurir}</li>
                    <li className="col-span-3">{item.rating_kurir}</li>
                    <li className="col-span-3">{item.alamat_kurir}</li>
                  </ul>
                );
              })
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Kurir;
