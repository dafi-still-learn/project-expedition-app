import Chart from "chart.js/auto";
import React, { useRef, useEffect } from "react";

type DataPengirimanProps = {
  id_pengiriman: number[];
};

type DataPelangganProps = {
  id_pelanggan: (number | string)[];
};

type DataKurirProps = {
  id_kurir: number[];
};

type DiagramMultilineFinansialProps = {
  dataPengiriman: DataPengirimanProps;
  dataPelanggan: DataPelangganProps;
  dataKurir: DataKurirProps;
};

function DiagramMultiLineFinansial({
  dataPengiriman,
  dataPelanggan,
  dataKurir,
}: DiagramMultilineFinansialProps): React.JSX.Element {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const data = {
      labels: ["senin", "selasa", "rabu", "kamis", "jum'at", "sabtu", "minggu"],
      datasets: [
        {
          label: "jumlah pengiriman",
          data: dataPengiriman,
          fill: false,
          borderColor: "rgb(255, 159, 64)",
          tension: 0.1,
        },
        {
          label: "jumlah pelanggan",
          data: dataPelanggan,
          fill: false,
          borderColor: "rgb(75, 192, 192)",
          tension: 0.1,
        },
        {
          label: "jumlah kurir",
          data: dataKurir,
          fill: false,
          borderColor: "rgb(255, 205, 86)",
          tension: 0.1,
        },
      ],
    };
    const chart = new Chart(canvas, {
      type: "line",
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    return () => chart.destroy();
  }, [dataPengiriman, dataPelanggan, dataKurir]);
  return <canvas ref={canvasRef}></canvas>;
}

export default DiagramMultiLineFinansial;
