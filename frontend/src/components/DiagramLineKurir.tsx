import Chart, { ChartData, ChartOptions } from "chart.js/auto";
import React, { useEffect, useRef } from "react";

type DiagramLineProps = {
  labels?: any;
  data: any;
  titleChart?: any;
  typeChart?: any;
};
export const DiagramLineKurir = ({
  labels,
  data,
  titleChart,
  typeChart,
}: DiagramLineProps): React.JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Safety: pastikan data adalah array sebelum .map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataChart: ChartData<"line"> = {
      labels: labels,
      datasets: [
        {
          label: titleChart,
          data: data,
          borderColor: "rgb(75, 192, 192)",
          tension: 0.1,
        },
      ],
    };

    const options: ChartOptions<"line"> = {
      responsive: true,
      maintainAspectRatio: false,
    };

    const chart = new Chart(canvas, {
      type: typeChart,
      data: dataChart,
      options: options,
    });

    return () => chart.destroy();
  }, [labels, data, titleChart, typeChart]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative"
      style={{ minHeight: "200px" }}
    >
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};
