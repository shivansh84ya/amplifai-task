import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Stack,
} from "@mui/material";

// Mock Data
const companies = [
  {
    name: "NextGen Software Ltd.",
    logo: "🟠", // replace with <img src="..." /> if you have icons
    revenue: "€68.3M",
    profit: "€8.1M",
    ebitda: "+26.5%",
    ebitdaPositive: true,
    cashflow: "€6.8M",
    wcCycle: "52",
  },
  {
    name: "Global Tech Solutions",
    logo: "🔴",
    revenue: "€62.6M",
    profit: "€6.3M",
    ebitda: "+19.3%",
    ebitdaPositive: true,
    cashflow: "€4.5M",
    wcCycle: "76",
  },
  {
    name: "Innovative Tech Solutions",
    logo: "🔵",
    revenue: "€54.6M",
    profit: "€5.3M",
    ebitda: "+18.5%",
    ebitdaPositive: true,
    cashflow: "€3.8M",
    wcCycle: "45",
  },
  {
    name: "Creative Design Group",
    logo: "🟢",
    revenue: "€36.5M",
    profit: "€4.1M",
    ebitda: "+0.9%",
    ebitdaPositive: true,
    cashflow: "€2.3M",
    wcCycle: "88",
  },
  {
    name: "Digital Dynamics Inc.",
    logo: "🟤",
    revenue: "€30.2M",
    profit: "€3.9M",
    ebitda: "-3.9%",
    ebitdaPositive: false,
    cashflow: "€1.9M",
    wcCycle: "25",
  },
  {
    name: "Helix Digital Innovations",
    logo: "🟣",
    revenue: "€22.3M",
    profit: "€0.3M",
    ebitda: "-1.5%",
    ebitdaPositive: false,
    cashflow: "€0.8M",
    wcCycle: "36",
  },
];

export default function EntityPerformance() {
  return (
    <Box display="grid" gridTemplateColumns="2fr 1fr" gap={2} sx={{marginTop:'2rem' }}>
      {/* Left: Entity-wise Performance */}
      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Entity-wise Performance
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Company Name</TableCell>
                  <TableCell>Revenue</TableCell>
                  <TableCell>Net Profit</TableCell>
                  <TableCell>EBITDA</TableCell>
                  <TableCell>Cash Flow (€M)</TableCell>
                  <TableCell>WC Cycle (Days)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {companies.map((c, i) => (
                  <TableRow
                    key={i}
                    sx={{
                      bgcolor: i % 2 === 0 ? "grey.50" : "white", // row striping
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        {/* <Avatar sx={{ bgcolor: "transparent", fontSize: 24 }}>
                          {c.logo}
                        </Avatar> */}
                        <Typography>{c.name}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{c.revenue}</TableCell>
                    <TableCell>{c.profit}</TableCell>
                    <TableCell>
                      <Typography
                        color={c.ebitdaPositive ? "success.main" : "error.main"}
                      >
                        {c.ebitda}
                      </Typography>
                    </TableCell>
                    <TableCell>{c.cashflow}</TableCell>
                    <TableCell>{c.wcCycle}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Right: Insights */}
      <Card sx={{ bgcolor: "#FFF7F0" }}>
        <CardContent>
          <Typography
            variant="h6"
            fontWeight="bold"
            color="orange"
            gutterBottom
          >
            Insights
          </Typography>

          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Monthly Variance Summaries
          </Typography>
          <Typography variant="body2" gutterBottom>
            <b style={{ color: "orange" }}>Helix Digital Innovations</b> reported
            an 8% decline in profit this month, primarily driven by increased
            logistics expenses.
          </Typography>

          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Recommended Actions
          </Typography>
          <Typography variant="body2" gutterBottom>
            Reduce payroll costs in{" "}
            <b style={{ color: "orange" }}>Crestview Technologies</b> by 12% to
            improve efficiency.
          </Typography>

          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Market Trends
          </Typography>
          <Typography variant="body2" gutterBottom>
            <b style={{ color: "orange" }}>Quantum Innovations LLC</b> has seen a
            15% increase in customer demand, attributed to the launch of their
            new product line.
          </Typography>

          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Future Projections
          </Typography>
          <Typography variant="body2">
            Analysts predict a 10% growth in revenue for{" "}
            <b style={{ color: "orange" }}>Helix Digital Innovations</b> next
            quarter, as new partnerships are expected to enhance market reach.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
