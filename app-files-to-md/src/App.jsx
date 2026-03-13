import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { MarkdownLogoIcon } from "@phosphor-icons/react/dist/ssr/MarkdownLogo";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr/Trash";
import { Toaster } from "sonner";

import { FileDropzone } from "@/components/core/file-dropzone";
import { FileListView } from "@/components/file-list/file-list-view";
import { useFileUpload } from "@/hooks/useFileUpload";

const SUPPORTED_FORMATS = [
  { label: "PDF", color: "error" },
  { label: "DOCX", color: "primary" },
  { label: "PPTX", color: "warning" },
  { label: "XLSX", color: "success" },
  { label: "HTML", color: "info" },
  { label: "Images", color: "secondary" },
  { label: "CSV", color: "default" },
  { label: "TXT", color: "default" },
  { label: "XML", color: "default" },
  { label: "ZIP", color: "default" },
];

export default function App() {
  const { selectedFiles, isUploading, progress, handleFilesSelected, handleRemoveFile, handleClearAll, handleUpload } =
    useFileUpload();

  const onDrop = (acceptedFiles) => {
    handleFilesSelected(acceptedFiles);
  };

  return (
    <Box
      sx={{
        bgcolor: "var(--mui-palette-background-default)",
        minHeight: "100vh",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack spacing={1} sx={{ mb: 5, alignItems: "center", textAlign: "center" }}>
          <Avatar
            sx={{
              bgcolor: "var(--mui-palette-primary-main)",
              width: 56,
              height: 56,
              mb: 1,
            }}
          >
            <MarkdownLogoIcon fontSize="var(--icon-fontSize-lg)" weight="bold" />
          </Avatar>
          <Typography variant="h4" fontWeight={600}>
            Files to Markdown
          </Typography>
          <Typography color="text.secondary" variant="body1">
            Convert PDF, DOCX, PPTX, XLSX, HTML, images and more into clean Markdown files.
          </Typography>
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
          {/* Main panel */}
          <Stack spacing={3} sx={{ flex: 1, width: "100%" }}>
            {/* Dropzone card */}
            <Card>
              <CardContent>
                <FileDropzone
                  onDrop={onDrop}
                  multiple
                  disabled={isUploading}
                  caption="PDF · DOCX · PPTX · XLSX · HTML · Images and more"
                />
              </CardContent>
            </Card>

            {/* Progress */}
            {isUploading && (
              <Card>
                <CardContent>
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Converting...
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {Math.round(progress)}%
                      </Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={progress} />
                  </Stack>
                </CardContent>
              </Card>
            )}

            {/* File list */}
            {selectedFiles.length > 0 && (
              <Card>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="subtitle2">
                      {selectedFiles.length} file{selectedFiles.length > 1 ? "s" : ""} selected
                    </Typography>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<TrashIcon />}
                      onClick={handleClearAll}
                      disabled={isUploading}
                    >
                      Clear all
                    </Button>
                  </Stack>
                  <FileListView files={selectedFiles} onRemoveFile={handleRemoveFile} />
                </CardContent>
              </Card>
            )}

            {/* Convert button */}
            <Button
              variant="contained"
              size="large"
              startIcon={isUploading ? null : <ArrowDownIcon />}
              disabled={selectedFiles.length === 0 || isUploading}
              onClick={handleUpload}
              fullWidth
            >
              {isUploading
                ? "Converting..."
                : selectedFiles.length === 0
                  ? "Select files to convert"
                  : `Convert ${selectedFiles.length} file${selectedFiles.length > 1 ? "s" : ""} to Markdown`}
            </Button>
          </Stack>

          {/* Sidebar */}
          <Box sx={{ width: { xs: "100%", md: 280 }, flexShrink: 0 }}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ mb: 2 }}>
                  Supported formats
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {SUPPORTED_FORMATS.map((fmt) => (
                    <Chip key={fmt.label} label={fmt.label} color={fmt.color} size="small" variant="outlined" />
                  ))}
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Typography variant="caption" color="text.secondary">
                  Multiple files are packaged into a ZIP archive. Each Excel sheet generates a separate .md file.
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Stack>
      </Container>
      <Toaster position="bottom-right" richColors />
    </Box>
  );
}
