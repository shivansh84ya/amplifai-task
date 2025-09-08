import React from "react";
import {
  Box,
  Button,
  Typography,
  Avatar,
  Chip,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import CompanyHeader from "./CompanyHeader";

// Mock company data
const rows = [
  {
    id: 1,
    company: "Global Tech Solutions",
    ceo: "Nichol James",
    revenue: "€245M",
    profit: "+€35M",
    ebitda: "+€25M",
    margin: "28.5%",
    insights: ["Strong Growth", "Growth Leader : Tech"],
    profitPositive: true,
    ebitdaPositive: true,
    marginPositive: true,
  },
  {
    id: 2,
    company: "Tech Innovation Corp",
    ceo: "Alex Morgan",
    revenue: "€342M",
    profit: "+€40M",
    ebitda: "+€5M",
    margin: "22.3%",
    insights: ["High Profitability", "Good Growth"],
    profitPositive: true,
    ebitdaPositive: true,
    marginPositive: true,
  },
  {
    id: 3,
    company: "NexGen Innovations",
    ceo: "Jordan Lee",
    revenue: "€224M",
    profit: "-€10M",
    ebitda: "+€12M",
    margin: "18.5%",
    insights: ["Robust Expansion", "Tech sector leader"],
    profitPositive: false,
    ebitdaPositive: true,
    marginPositive: true,
  },
  {
    id: 4,
    company: "Synergy Solutions",
    ceo: "Martin Luthar",
    revenue: "€85M",
    profit: "+€12M",
    ebitda: "+€20M",
    margin: "13.6%",
    insights: ["Poor Expansion", "Loss making"],
    profitPositive: true,
    ebitdaPositive: true,
    marginPositive: false,
  },
  // add more rows as needed...
];

// Define table columns
const columns = [
  {
    field: "company",
    headerName: "Company Name",
    flex: 1.5,
    renderCell: (params) => (
      <Stack direction="row" alignItems="center" spacing={1}>
        <Avatar sx={{ bgcolor: "primary.main", fontSize: 14 }}>
          {params.value[0]}
        </Avatar>
        <Typography>{params.value}</Typography>
      </Stack>
    ),
  },
  {
    field: "ceo",
    headerName: "CEO/Key Person",
    flex: 1,
    renderCell: (params) => (
      <Stack direction="row" alignItems="center" spacing={1}>
        <Avatar sx={{ bgcolor: "secondary.main", fontSize: 14 }}>
          {params.value[0]}
        </Avatar>
        <Typography>{params.value}</Typography>
      </Stack>
    ),
  },
  {
    field: "revenue",
    headerName: "Revenue",
    flex: 0.7,
  },
  {
    field: "profit",
    headerName: "Profit",
    flex: 0.7,
    renderCell: (params) => (
      <Typography color={params.row.profitPositive ? "success.main" : "error.main"}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: "ebitda",
    headerName: "EBITDA",
    flex: 0.7,
    renderCell: (params) => (
      <Typography color={params.row.ebitdaPositive ? "success.main" : "error.main"}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: "margin",
    headerName: "Gross Margin",
    flex: 0.8,
    renderCell: (params) => (
      <Typography color={params.row.marginPositive ? "success.main" : "error.main"}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: "insights",
    headerName: "Key Insights",
    flex: 2,
    renderCell: (params) => (
      <Stack direction="row" spacing={1} flexWrap="wrap">
        {params.value.map((tag, index) => (
          <Chip
            key={index}
            label={tag}
            size="small"
            sx={{
              bgcolor: "grey.100",
              fontSize: "0.75rem",
            }}
          />
        ))}
      </Stack>
    ),
  },
];

export default function CompanyTable() {
  return (
    <Box sx={{ margin:'0rem 3rem 0rem 5rem'}}>
      {/* Header + Buttons */}
      <CompanyHeader/>

      {/* Data Table */}
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        disableSelectionOnClick
        autoHeight
      />
    </Box>
  );
}
