import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

export default function StatCard({ title, value, change, positive }) {
  return (
    <Card
      sx={{
        flex: "1 1 250px",
        minWidth: 200,
        borderRadius: 2,
        boxShadow: 2,
      }}
    >
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold">
          {value}
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          mt={1}
          color={positive ? "success.main" : "error.main"}
        >
          {positive ? (
            <ArrowUpwardIcon fontSize="small" />
          ) : (
            <ArrowDownwardIcon fontSize="small" />
          )}
          <Typography variant="body2" ml={0.5}>
            {change}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
