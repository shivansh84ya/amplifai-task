import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function AddCompanyModal({ open, onClose, onSave }) {
  const [formData, setFormData] = React.useState({
    company: "",
    ceo: "",
    revenue: "",
    profit: "",
    ebitda: "",
    margin: "",
    insights: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    // convert insights (comma separated string → array)
    const formattedData = {
      ...formData,
      insights: formData.insights
        ? formData.insights.split(",").map((i) => i.trim())
        : [],
    };
    onSave(formattedData);
    setFormData({
      company: "",
      ceo: "",
      revenue: "",
      profit: "",
      ebitda: "",
      margin: "",
      insights: "",
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Company</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField label="Company Name" name="company" value={formData.company} onChange={handleChange} fullWidth />
          <TextField label="CEO/Key Person" name="ceo" value={formData.ceo} onChange={handleChange} fullWidth />
          <TextField label="Revenue" name="revenue" value={formData.revenue} onChange={handleChange} fullWidth />
          <TextField label="Profit" name="profit" value={formData.profit} onChange={handleChange} fullWidth />
          <TextField label="EBITDA" name="ebitda" value={formData.ebitda} onChange={handleChange} fullWidth />
          <TextField label="Gross Margin" name="margin" value={formData.margin} onChange={handleChange} fullWidth />
          <TextField
            label="Key Insights (comma separated)"
            name="insights"
            value={formData.insights}
            onChange={handleChange}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}