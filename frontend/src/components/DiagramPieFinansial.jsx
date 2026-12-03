import Chart from "chart.js/auto";
import { useRef, useEffect } from "react";
import { useGetDataPaket } from "../hooks/useGetDataPaket";

function DiagramFinansial({ item_data }) {
  const { dataPaket } = useGetDataPaket();

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const data = {
      labels: ["sisa saldo", "pemasukkan", "pengeluaran"],
      datasets: [
        {
          label: "Diagram Expedition",
          data: item_data,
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
  }, [item_data]);
  return <canvas ref={canvasRef}></canvas>;
}

export default DiagramFinansial;
