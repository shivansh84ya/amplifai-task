import React, { useState } from "react";
import { Box, Typography, Avatar, Chip, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import CompanyHeader from "./CompanyHeader";
import AddCompanyModal from "./Model/AddCompanyModal";

// // Initial mock data
// const initialRows = [
//   {
//     id: 1,
//     company: "Global Tech Solutions",
//     ceo: "Nichol James",
//     revenue: "€245M",
//     profit: "+€35M",
//     ebitda: "+€25M",
//     margin: "28.5%",
//     insights: ["Strong Growth", "Growth Leader : Tech"],
//     profitPositive: true,
//     ebitdaPositive: true,
//     marginPositive: true,
//   },
//   {
//     id: 2,
//     company: "Tech Innovation Corp",
//     ceo: "Alex Morgan",
//     revenue: "€342M",
//     profit: "+€40M",
//     ebitda: "+€5M",
//     margin: "22.3%",
//     insights: ["High Profitability", "Good Growth"],
//     profitPositive: true,
//     ebitdaPositive: true,
//     marginPositive: true,
//   },
//   // ...other rows
// ];

const initialRows = [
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

// Columns (same as before)
const columns = [
  {
    field: "company",
    headerName: "Company Name",
    flex: 1.5,
    renderCell: (params) => (
      <Stack direction="row" alignItems="center" spacing={1}>
        <Avatar sx={{ bgcolor: "primary.main", fontSize: 14 }}>{params.value[0]}</Avatar>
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
        <Avatar sx={{ bgcolor: "secondary.main", fontSize: 14 }}>{params.value[0]}</Avatar>
        <Typography>{params.value}</Typography>
      </Stack>
    ),
  },
  { field: "revenue", headerName: "Revenue", flex: 0.7 },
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
          <Chip key={index} label={tag} size="small" sx={{ bgcolor: "grey.100", fontSize: "0.75rem" }} />
        ))}
      </Stack>
    ),
  },
];

export default function CompanyTable() {
  const [rows, setRows] = useState(initialRows);
  const [filteredRows, setFilteredRows] = useState(initialRows);
  const [openModal, setOpenModal] = useState(false);

  const handleAddCompany = (newCompany) => {
    const newRow = {
      id: rows.length + 1,
      ...newCompany,
      profitPositive: newCompany.profit?.startsWith("+"),
      ebitdaPositive: newCompany.ebitda?.startsWith("+"),
      marginPositive: !newCompany.margin?.startsWith("-"),
    };
    const newRows = [...rows, newRow];
    setRows(newRows);
    setFilteredRows(newRows); // refresh filtered table
  };

  const handleSearch = (query) => {
    const filtered = rows.filter(
      (row) =>
        row.company.toLowerCase().includes(query.toLowerCase()) ||
        row.ceo.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRows(filtered);
  };

  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [columns.map((c) => c.headerName).join(",")]
        .concat(
          filteredRows.map((row) =>
            columns.map((c) => {
              const val = row[c.field];
              return Array.isArray(val) ?   `"${val.join(";")}"`   : val;
            }).join(",")
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "companies.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ margin: "0rem 3rem 0rem 5rem" }}>
      <CompanyHeader onAddClick={() => setOpenModal(true)} onSearch={handleSearch} onExport={handleExport} />
      <DataGrid
        rows={filteredRows}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        disableSelectionOnClick
        autoHeight
      />
      <AddCompanyModal open={openModal} onClose={() => setOpenModal(false)} onSave={handleAddCompany} />
    </Box>
  );
}