import * as React from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { FileDocIcon } from "@phosphor-icons/react/dist/ssr/FileDoc";
import { FileHtmlIcon } from "@phosphor-icons/react/dist/ssr/FileHtml";
import { FilePptIcon } from "@phosphor-icons/react/dist/ssr/FilePpt";
import { MarkdownLogoIcon } from "@phosphor-icons/react/dist/ssr/MarkdownLogo";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr/Trash";
import { UploadIcon } from "@phosphor-icons/react/dist/ssr/Upload";
import { Toaster } from "sonner";

import { FileDropzone } from "@/components/core/file-dropzone";
import { FileListView } from "@/components/file-list/file-list-view";
import { FormatListView } from "@/components/format-list/format-list-view";
import { useConvertFromMd } from "@/hooks/useConvertFromMd";

const FORMAT_OPTIONS = [
  {
    id: "docx",
    label: "Word",
    ext: ".docx",
    description: "Microsoft Word document",
    Icon: FileDocIcon,
    color: "primary",
  },
  {
    id: "pptx",
    label: "PowerPoint",
    ext: ".pptx",
    description: "Microsoft PowerPoint presentation",
    Icon: FilePptIcon,
    color: "warning",
  },
  {
    id: "html",
    label: "HTML",
    ext: ".html",
    description: "Web page",
    Icon: FileHtmlIcon,
    color: "info",
  },
];

export default function App() {
  const {
    mdFiles,
    outputFormat,
    setOutputFormat,
    useDefaultTemplate,
    setUseDefaultTemplate,
    templateFile,
    isConverting,
    progress,
    error,
    templateInputRef,
    handleMdFilesSelected,
    handleRemoveMdFile,
    handleClearAllMdFiles,
    handleConvert,
    clearTemplateFile,
    handleTemplateFileSelected,
  } = useConvertFromMd();

  const onDropMd = (acceptedFiles) => {
    const mdOnly = acceptedFiles.filter((f) => f.name.endsWith(".md"));
    if (mdOnly.length > 0) handleMdFilesSelected(mdOnly);
  };

  const onDropTemplate = (acceptedFiles) => {
    if (acceptedFiles[0]) handleTemplateFileSelected(acceptedFiles[0]);
  };

  const supportsTemplate = outputFormat === "docx" || outputFormat === "pptx";
  const fileCount = mdFiles.length;

  return (
    <Box sx={{ bgcolor: "var(--mui-palette-background-default)", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack spacing={1} sx={{ mb: 5, alignItems: "center", textAlign: "center" }}>
          <Avatar
            sx={{ bgcolor: "var(--mui-palette-primary-main)", width: 56, height: 56, mb: 1 }}
          >
            <MarkdownLogoIcon fontSize="var(--icon-fontSize-lg)" weight="bold" />
          </Avatar>
          <Typography variant="h4" fontWeight={600}>
            Markdown to Files
          </Typography>
          <Typography color="text.secondary" variant="body1">
            Convert one or more Markdown files to DOCX, PPTX, or HTML with a single click.
          </Typography>
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
          {/* Main panel */}
          <Stack spacing={3} sx={{ flex: 1, width: "100%" }}>
            {/* Dropzone */}
            <Card>
              <CardContent>
                <FileDropzone
                  onDrop={onDropMd}
                  accept={{ "text/markdown": [".md"] }}
                  multiple
                  disabled={isConverting}
                  caption="Only .md files are accepted"
                />
              </CardContent>
            </Card>

            {/* File list */}
            {fileCount > 0 && (
              <Card>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="subtitle2">
                      {fileCount} file{fileCount > 1 ? "s" : ""} selected
                    </Typography>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<TrashIcon />}
                      onClick={handleClearAllMdFiles}
                      disabled={isConverting}
                    >
                      Clear all
                    </Button>
                  </Stack>
                  <FileListView files={mdFiles} onRemoveFile={handleRemoveMdFile} />
                </CardContent>
              </Card>
            )}

            {/* Output format selector */}
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ mb: 2 }}>
                  Output format
                </Typography>
                <Stack direction="row" spacing={2}>
                  {FORMAT_OPTIONS.map((opt) => {
                    const selected = outputFormat === opt.id;
                    return (
                      <Box
                        key={opt.id}
                        onClick={() => setOutputFormat(opt.id)}
                        sx={{
                          flex: 1,
                          border: "2px solid",
                          borderColor: selected
                            ? "var(--mui-palette-primary-main)"
                            : "var(--mui-palette-divider)",
                          borderRadius: 2,
                          p: 2,
                          cursor: "pointer",
                          textAlign: "center",
                          transition: "border-color 0.15s",
                          "&:hover": { borderColor: "var(--mui-palette-primary-main)" },
                        }}
                      >
                        <Stack alignItems="center" spacing={0.5}>
                          <opt.Icon
                            size={28}
                            color={
                              selected
                                ? "var(--mui-palette-primary-main)"
                                : "var(--mui-palette-text-secondary)"
                            }
                          />
                          <Typography variant="subtitle2" color={selected ? "primary" : "text.primary"}>
                            {opt.label}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {opt.ext}
                          </Typography>
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            {/* Template options */}
            {supportsTemplate && (
              <Card>
                <CardContent>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={useDefaultTemplate}
                        onChange={(e) => {
                          setUseDefaultTemplate(e.target.checked);
                          if (e.target.checked) clearTemplateFile();
                        }}
                      />
                    }
                    label="Use default template"
                  />
                  {!useDefaultTemplate && (
                    <Box sx={{ mt: 2 }}>
                      {templateFile ? (
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Typography variant="body2" sx={{ flex: 1 }} noWrap>
                            {templateFile.name}
                          </Typography>
                          <Button size="small" color="error" onClick={clearTemplateFile}>
                            Remove
                          </Button>
                        </Stack>
                      ) : (
                        <>
                          <input
                            ref={templateInputRef}
                            type="file"
                            accept={`.${outputFormat}`}
                            style={{ display: "none" }}
                            onChange={(e) => {
                              if (e.target.files?.[0]) handleTemplateFileSelected(e.target.files[0]);
                            }}
                          />
                          <FileDropzone
                            onDrop={onDropTemplate}
                            accept={{ "*/*": [`.${outputFormat}`] }}
                            multiple={false}
                            caption={`Upload a .${outputFormat} template`}
                          />
                        </>
                      )}
                    </Box>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Error */}
            {error && <Alert severity="error">{error}</Alert>}

            {/* Progress */}
            {isConverting && (
              <Card>
                <CardContent>
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">Converting...</Typography>
                      <Typography variant="body2" color="text.secondary">{Math.round(progress)}%</Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={progress} />
                  </Stack>
                </CardContent>
              </Card>
            )}

            {/* Convert button */}
            <Button
              variant="contained"
              size="large"
              startIcon={<ArrowsClockwiseIcon />}
              disabled={fileCount === 0 || isConverting}
              onClick={handleConvert}
              fullWidth
            >
              {isConverting
                ? "Converting..."
                : fileCount === 0
                  ? "Select .md files to convert"
                  : fileCount === 1
                    ? `Convert to ${outputFormat.toUpperCase()}`
                    : `Convert ${fileCount} files to ${outputFormat.toUpperCase()} (ZIP)`}
            </Button>
          </Stack>

          {/* Sidebar */}
          <Box sx={{ width: { xs: "100%", md: 280 }, flexShrink: 0 }}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Output formats
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {FORMAT_OPTIONS.map((fmt) => (
                    <Chip key={fmt.id} label={fmt.ext} color={fmt.color} size="small" variant="outlined" />
                  ))}
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Typography variant="caption" color="text.secondary">
                  You can upload a custom .docx or .pptx template to apply your own styles and branding.
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <UploadIcon size={16} color="var(--mui-palette-text-secondary)" />
                  <Typography variant="subtitle2">How it works</Typography>
                </Stack>
                <Stack spacing={1}>
                  <Typography variant="caption" color="text.secondary">1. Upload one or more .md files</Typography>
                  <Typography variant="caption" color="text.secondary">2. Choose the output format</Typography>
                  <Typography variant="caption" color="text.secondary">3. Optionally upload a template</Typography>
                  <Typography variant="caption" color="text.secondary">4. Click Convert — single file downloads directly, multiple files as a ZIP</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Stack>
      </Container>
      <Toaster position="bottom-right" richColors />
    </Box>
  );
}
