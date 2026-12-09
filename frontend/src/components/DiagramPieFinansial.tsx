import Chart from "chart.js/auto";
import React, { useRef, useEffect } from "react";
import { useGetDataPaket } from "../hooks/useGetDataPaket";

type DataFinansialProps = {
  item_pemasukkan: number[];
  item_pengeluaran: number[];
};

function DiagramFinansial({
  item_pemasukkan,
  item_pengeluaran,
}: DataFinansialProps): React.JSX.Element {
  const { dataPaket } = useGetDataPaket();

  const canvasRef = useRef(null);

  const sisaSaldo = item_pemasukkan - item_pengeluaran;

  useEffect(() => {
    const canvas = canvasRef.current;
    const data = {
      labels: ["pemasukkan", "pengeluaran", "sisa saldo"],
      datasets: [
        {
          label: "Diagram Expedition",
          data: item_pemasukkan,
          item_pengeluaran,
          sisaSaldo,
          backgroundColor: [
            "rgb(255, 99, 132)",
            "rgb(54, 162, 235)",
            "rgb(255, 205, 86)",
          ],
          hoverOffset: 6,
          options: {
            responsive: true,
            maintainAspectRatio: false,
          },
          BorderWidth: "100px",
        },
      ],
    };
    const chart = new Chart(canvas, {
      type: "pie",
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    return () => chart.destroy();
  }, [item_pemasukkan, item_pengeluaran]);
  return <canvas ref={canvasRef}></canvas>;
}

export default DiagramFinansial;
