import { Box, Button, IconButton, Stack, TextField } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function CompanyHeader() {
  return (
    <Box>
      {/* Search + Filter + Buttons */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        {/* Search & Filter */}
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            size="small"
            placeholder="Search companies..."
            variant="outlined"
          />
          <IconButton color="primary">
            <FilterListIcon />
          </IconButton>
        </Stack>

        {/* Export & Add Company */}
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<FileDownloadIcon />}>
            Export
          </Button>
          <Button variant="outlined" startIcon={<AddIcon />}>
            Add Company
          </Button>
        </Stack>
      </Stack>

      {/* Data Table */}
    </Box>
  );
}
