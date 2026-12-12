import { Navbar } from "../components/navbar";

import DiagramFinansial from "../components/DiagramPieFinansial";
import DiagramFinansialBar from "../components/DiagramBarPacket";

import Profil from "../components/Profil";
import { DiagramLine } from "../components/DiagramLine";
import { useGetDataPaket } from "../hooks/useGetDataPaket";
import { useGetDataPelanggan } from "../hooks/useGetDataPelanggan";
import { useState, useEffect } from "react";
import { ProfilPage } from "../page/ProfilPage";

import { NotificationPage } from "../page/NotficationPage";
import Pelanggan from "../hooks/useGetDataPelanggan";
import baseURL from "../api/Axios";

function Dashboard() {
  const [openProfil, setOpenProfil] = useState(
    localStorage.getItem("profilComplete") !== null,
  );

  const [openNotification, setOpenNotification] = useState<boolean>(false);

  const [openProfilPage, setOpenProfilPage] = useState<boolean>(false);

  const { dataPaket, loadingPaket } = useGetDataPaket();
  const { dataPelanggan, loadingPelanggan } = useGetDataPelanggan();

  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [sisaSaldo, setSisaSaldo] = useState(0);

  const [totalPaket, setTotalPaket] = useState(0);

  useEffect(() => {
    const computeTotals = () => {
      const income = dataPelanggan.reduce((sum, pelanggan) => {
        const raw = String(pelanggan.harga_paket ?? "0");
        const cleaned = raw.replace(/[^\d,]/g, "").replace(",", ".");
        const value = parseFloat(cleaned) || 0;
        return sum + value;
      }, 0);

      const expense = dataPaket.reduce((sum, paket) => {
        const raw = String(paket.harga_pengiriman ?? "0");
        const cleaned = raw.replace(/[^\d,]/g, "").replace(",", ".");
        const value = parseFloat(cleaned) || 0;
        return sum + value;
      }, 0);

      const jumlahPelanggan = dataPaket.reduce((sum, paket) => {
        const raw = String(paket.id ?? "0");
        const cleaned = raw.replace(/[^\d,]/g, "").replace(",", ".");
        const value = parseFloat(cleaned) || 0;
        return sum + value;
      }, 0);

      setTotalIncome(income);
      setTotalExpense(expense);
      setSisaSaldo(income - expense);

      setTotalPaket(jumlahPelanggan);
    };

    computeTotals();
  }, [dataPelanggan, dataPaket]);

  console.log(Array.isArray(dataPelanggan));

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

  const id_paket = Array.isArray(dataPaket.map((item) => item.id))
    ? dataPaket.map((p) => p.id ?? 0)
    : [];

  return (
    <>
      <section className="w-screen h-screen" id="Container-dashboard">
        {openProfil && (
          <Profil onComplete={() => setOpenProfil(false)}></Profil>
        )}
        {openProfilPage && <ProfilPage setClose={setOpenProfilPage} />}

        {openNotification && (
          <NotificationPage setClose={setOpenNotification}></NotificationPage>
        )}

        <div className="grid grid-rows-16 gap-5 overflow-hidden h-[calc(100vh-80px)]">
          <Navbar
            openProfilPage={setOpenProfilPage}
            openNotification={setOpenNotification}
          ></Navbar>
          <div
            className="row-span-14 grid gap-1 grid-rows-2 w-full
            overflow-hidden"
            id="dashboard-card"
          >
            {/* BERISI CARD UNTUK SETIAP FITUR YANG PENTING */}
            <div className="row-span-1 grid grid-cols-3 gap-2  overflow-hidden">
              <div className="shadow-lg" id="pendapatan-card">
                <div>
                  <ul>
                    <li>
                      <h1>total: Rp {sisaSaldo.toLocaleString("id-ID")}</h1>
                    </li>
                    <li>
                      <h1>
                        pemasukkan: Rp {totalIncome.toLocaleString("id-ID")}
                      </h1>
                    </li>
                    <li>
                      <h1>
                        pengeluaran: Rp {totalExpense.toLocaleString("id-ID")}
                      </h1>
                    </li>
                  </ul>
                </div>
                {/* <DiagramFinansial
                  item_pemasukkan={harga_pengiriman}
                  item_pengeluaran={harga_pengiriman}
                /> */}
              </div>
              <div className="shadow-lg flex w-full h-full">
                <DiagramFinansialBar
                  item_data={totalPaket}
                  item_selesai={totalPaket}
                />
              </div>
              <div className="shadow-lg h-full w-full">
                <h1>hasil pengiriman</h1>
                <div>
                  <h1>pengiriman berhasil:</h1>
                  <ul></ul>
                </div>
                <div>
                  <h1>pengiriman gagal:</h1>
                  <ul></ul>
                </div>
              </div>
            </div>
            <div className="row-span-1 grid grid-cols-3 gap-2 w-full h-full overflow-hidden">
              <div className="shadow-lg grid gap-1 grid-cols-1 col-span-2">
                {loadingPaket ? (
                  <p>Memuat data paket..</p>
                ) : dataPaket.map((item) => item.harga_pengiriman).length ===
                    0 ||
                  dataPaket.map((item) => item.tanggal_pengiriman).length ===
                    0 ? (
                  <p>Belum ada data paket..</p>
                ) : (
                  <>
                    <DiagramLine
                      data={harga_pengiriman}
                      labels={dataPaket.map((item) =>
                        new Date(item.tanggal_pengiriman).toLocaleDateString(
                          "id-ID",
                        ),
                      )}
                    />
                  </>
                )}
              </div>
              <div
                className="shadow-lg flex flex-col gap-5
             overflow-y-auto overflow-x-hidden p-3"
              >
                <h1>Daftar pelanggan</h1>
                {loadingPelanggan ? (
                  <p>Memuat data pelanggan...</p>
                ) : dataPelanggan.length === 0 ? (
                  <p>Belum ada data pelanggan</p>
                ) : (
                  dataPelanggan.map((pelanggan, index) => (
                    <ul
                      key={pelanggan.id ?? index}
                      className="border rounded p-10 text-sm list-item-dashboard"
                    >
                      <li>Nama: {pelanggan.nama_pelanggan ?? "-"}</li>
                      <li>No. HP: {pelanggan.nomor_hp ?? "-"}</li>
                      <li>Paket: {pelanggan.nama_paket ?? "-"}</li>
                      <li>
                        Rute: {pelanggan.asal_pengiriman ?? "-"} →{" "}
                        {pelanggan.tujuan_pengiriman ?? "-"}
                      </li>
                      <li>Jumlah: {pelanggan.jumlah_paket ?? "-"}</li>
                      <li>Harga: {pelanggan.harga_paket ?? "-"}</li>
                    </ul>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Dashboard;
