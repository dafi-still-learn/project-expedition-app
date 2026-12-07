import Chart, { ChartData, ChartOptions, ChartType } from "chart.js/auto";
import React, { useEffect, useRef, useState } from "react";

type DiagramLineProps = {
  labels: any;
  data: any;
  titleChart?: string;
  typeChart?: ChartType;
};

export const DiagramLine = ({
  labels,
  data,
  titleChart = "Diagram",
  typeChart = "line",
}: DiagramLineProps): React.JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    setLoading(false);
    if (!canvas) return;

    if (loading) return;

    // Pastikan typeChart selalu valid (fallback ke "line")
    const validChartType: ChartType = typeChart || "line";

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
      type: validChartType,
      data: dataChart,
      options: options,
    });

    return () => chart.destroy();
  }, [labels, data, loading, titleChart, typeChart]);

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
