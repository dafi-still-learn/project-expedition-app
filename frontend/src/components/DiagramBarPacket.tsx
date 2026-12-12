import Chart from "chart.js/auto";
import React, { useEffect, useRef } from "react";
import { useGetDataPaket } from "../hooks/useGetDataPaket";

type DataFinansialProps = {
  item_data: number;
  item_selesai: number;
};

function DiagramFinansialBar({
  item_data,
  item_selesai,
}: DataFinansialProps): React.JSX.Element {
  const { dataPaket } = useGetDataPaket();
  const canvasRef = useRef(null);

  // const paketMasuk = item_data;
  // const paketSelesai = item_selesai;

  const PaketSemua = item_data + item_selesai;
  useEffect(() => {
    const canvas = canvasRef.current;
    const data = {
      labels: ["baru masuk", "sudah selesai", "jumlah semua paket"],
      datasets: [
        {
          label: "jumlah paket",
          data: [item_data, item_selesai, PaketSemua],
          backgroundColor: [
            "rgba(3, 1, 2, 0.2)",
            "rgba(255, 159, 64, 0.2)",
            "rgba(255, 205, 86, 0.2)",
          ],
          borderColor: [
            "rgb(255, 99, 132)",
            "rgb(255, 159, 64)",
            "rgb(255, 205, 86)",
          ],
          borderWidth: 1,
        },
      ],
    };
    const chart = new Chart(canvas, {
      type: "bar",
      data: data,
      options: {
        responsive: true,
        // maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    return () => chart.destroy();
  }, [item_data, item_selesai]);
  return <canvas ref={canvasRef}></canvas>;
}

export default DiagramFinansialBar;
