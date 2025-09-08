import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, Typography, Box } from "@mui/material";

// Mock Data
const revenueProfitData = [
  { month: "Jul '24", revenue: 90, profit: 40 },
  { month: "Aug '24", revenue: 85, profit: 45 },
  { month: "Sep '24", revenue: 84, profit: 36 },
  { month: "Oct '24", revenue: 83, profit: 32 },
  { month: "Nov '24", revenue: 79, profit: 42 },
  { month: "Dec '24", revenue: 82, profit: 38 },
  { month: "Jan '25", revenue: 81.6, profit: 39 },
  { month: "Feb '25", revenue: 78, profit: 41 },
  { month: "Mar '25", revenue: 80, profit: 34 },
  { month: "Apr '25", revenue: 82, profit: 37 },
  { month: "May '25", revenue: 84, profit: 40 },
  { month: "Jun '25", revenue: 88, profit: 38 },
];

const marginData = [
  { month: "Jan", revenue: 85.6, opEx: 70.5, cogs: 72.3 },
  { month: "Feb", revenue: 90.2, opEx: 68.7, cogs: 74.1 },
  { month: "Mar", revenue: 85.6, opEx: 71.2, cogs: 78.3 },
  { month: "Apr", revenue: 88.4, opEx: 69.9, cogs: 73.4 },
  { month: "May", revenue: 91.3, opEx: 72.0, cogs: 75.8 },
  { month: "Jun", revenue: 87.5, opEx: 70.4, cogs: 71.9 },
];

export default function DashboardCharts() {
  return (
    <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap",marginTop:'2rem' }}>
      {/* Revenue & Profit Trend */}
      <Card sx={{ flex: "1 1 600px", borderRadius: 2, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            📈 Revenue & Profit Trend
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueProfitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis unit="M" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Revenue"
              />
              <Line
                type="monotone"
                dataKey="profit"
                stroke="#f97316"
                strokeWidth={2}
                name="Profit Trend"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Margin Trends */}
      <Card sx={{ flex: "1 1 400px", borderRadius: 2, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            📊 Margin Trends (Last 6 Months)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={marginData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis unit="M" />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
              <Bar dataKey="opEx" fill="#a855f7" name="Operating Expense" />
              <Bar dataKey="cogs" fill="#facc15" name="COGS" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
