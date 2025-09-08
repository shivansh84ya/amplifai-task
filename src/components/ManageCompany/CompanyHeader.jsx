import { Box, Button, IconButton, Stack, TextField } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function CompanyHeader({ onAddClick, onSearch, onExport }) {
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            size="small"
            placeholder="Search companies..."
            variant="outlined"
            onChange={(e) => onSearch(e.target.value)}
          />
          <IconButton color="primary">
            <FilterListIcon />
          </IconButton>
        </Stack>

        {/* Export & Add Company */}
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={onExport}>
            Export
          </Button>
          <Button variant="outlined" startIcon={<AddIcon />} onClick={onAddClick}>
            Add Company
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}