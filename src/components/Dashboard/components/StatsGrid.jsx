import React from "react";
import { Box } from "@mui/material";
import StatCard from "./StatCard";

// Mock data
const statsData = [
  {
    title: "Consolidated Revenue",
    value: "€24.5B",
    change: "+12.5%",
    positive: true,
  },
  {
    title: "Net Profit",
    value: "€40.5M",
    change: "+8.3% YoY",
    positive: true,
  },
  {
    title: "EBITDA Margin",
    value: "14.6%",
    change: "-3.6% YoY",
    positive: false,
  },
  {
    title: "Working Capital",
    value: "€25.7M",
    change: "-3.3% YoY",
    positive: false,
  },
];

export default function StatsGrid() {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      {statsData.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          positive={stat.positive}
        />
      ))}
    </Box>
  );
}
