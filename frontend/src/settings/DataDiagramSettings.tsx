import React from "react";

export const DataDiagram = (): React.JSX.Element => {
  const [paketDiagram, setPaketDiagram] = React.useState<string>("");
  const [pelangganDiagram, setPelangganDiagram] = React.useState<string>("");
  const [pembayaranDiagram, setPembayaranDiagram] = React.useState<string>("");
  const [kurirDiagram, setKurirDiagram] = React.useState<string>("");

  const handleDiagramChange = () => {
    localStorage.setItem("paketDiagram", paketDiagram);
    localStorage.setItem("pelangganDiagram", pelangganDiagram);
    localStorage.setItem("pembayaranDiagram", pembayaranDiagram);
    localStorage.setItem("kurirDiagram", kurirDiagram);
  };

  return (
    <>
      <div className="w-full h-full row-span-9 grid gap-3">
        <div>
          <h1>diagram paket</h1>
          <select
            name=""
            id=""
            onChange={(e) => setPaketDiagram(e.target.value)}
          >
            <option value="chart">Batang</option>
            <option value="line">Garis</option>
            <option value="pie">Pie</option>
            <option value="scatter">Scatter</option>
          </select>
        </div>

        <div>
          <h1>diagram pelanggan</h1>
          <select
            name=""
            id=""
            onChange={(e) => setPelangganDiagram(e.target.value)}
          >
            <option value="chart">Batang</option>
            <option value="line">Garis</option>
            <option value="pie">Pie</option>
            <option value="scatter">Scatter</option>
          </select>
        </div>

        <div>
          <h1>diagram pembayaran</h1>
          <select
            name=""
            id=""
            onChange={(e) => setPembayaranDiagram(e.target.value)}
          >
            <option value="chart">Batang</option>
            <option value="line">Garis</option>
            <option value="pie">Pie</option>
            <option value="scatter">Scatter</option>
          </select>
        </div>

        <div>
          <h1>diagram kurir</h1>
          <select
            name=""
            id=""
            onChange={(e) => setKurirDiagram(e.target.value)}
          >
            <option value="chart">Batang</option>
            <option value="line">Garis</option>
            <option value="pie">Pie</option>
            <option value="scatter">Scatter</option>
          </select>
        </div>

        <button onClick={handleDiagramChange}>simpan</button>
      </div>
    </>
  );
};
