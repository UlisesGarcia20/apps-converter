import { useState } from "react";
import { toast } from "sonner";
import { uploadFiles } from "@/services/api";

export function useFileUpload() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFilesSelected = (incoming) => {
    setSelectedFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name));
      const newFiles = incoming.filter((f) => !existingNames.has(f.name));
      return [...prev, ...newFiles];
    });
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setSelectedFiles([]);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15;
        return next >= 90 ? 90 : next;
      });
    }, 200);

    try {
      const fileList = new DataTransfer();
      selectedFiles.forEach((f) => fileList.items.add(f));
      const blob = await uploadFiles(fileList.files);

      clearInterval(interval);
      setProgress(100);

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = blob.type.includes("zip")
        ? "converted_files.zip"
        : `${selectedFiles[0].name.split(".")[0]}.md`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success("Conversion complete! File downloaded.");

      setTimeout(() => {
        setIsUploading(false);
        setProgress(0);
        setSelectedFiles([]);
      }, 1000);
    } catch (error) {
      clearInterval(interval);
      setIsUploading(false);
      setProgress(0);
      toast.error(error instanceof Error ? error.message : "Upload failed");
    }
  };

  return {
    selectedFiles,
    isUploading,
    progress,
    handleFilesSelected,
    handleRemoveFile,
    handleClearAll,
    handleUpload,
  };
}
