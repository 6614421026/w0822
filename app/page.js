"use client";

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/top-total")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  const chartData = {
    labels: data.map((item) => item.Song),
    datasets: [
      {
        label: "Total Views (All Platforms)",
        data: data.map((item) => item.Total_Views),
        backgroundColor: "rgba(255, 99, 132, 0.8)",
      },
    ],
  };

  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      <h1>Top 10 Songs (Total Views)</h1>
      <Bar data={chartData} />
    </div>
  );
}