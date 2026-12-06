import Chart from "chart.js/auto";
import { useRef, useEffect } from "react";

function DiagramMultiLineFinansial({
  dataPengiriman,
  dataPelanggan,
  dataKurir,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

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
  });
  return <canvas ref={canvasRef}></canvas>;
}

export default DiagramMultiLineFinansial;
