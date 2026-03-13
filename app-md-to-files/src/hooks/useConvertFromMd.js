import { useRef, useState } from "react";
import { toast } from "sonner";
import { convertMarkdown } from "@/services/api";

export function useConvertFromMd() {
  const [mdFiles, setMdFiles] = useState([]);
  const [outputFormat, setOutputFormat] = useState("docx");
  const [useDefaultTemplate, setUseDefaultTemplate] = useState(true);
  const [templateFile, setTemplateFile] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const templateInputRef = useRef(null);

  const handleMdFilesSelected = (incoming) => {
    setMdFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name));
      const newFiles = incoming.filter((f) => !existingNames.has(f.name));
      return [...prev, ...newFiles];
    });
    setError(null);
  };

  const handleRemoveMdFile = (index) => {
    setMdFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAllMdFiles = () => {
    setMdFiles([]);
  };

  const handleTemplateFileSelected = (file) => {
    setTemplateFile(file);
  };

  const clearTemplateFile = () => {
    setTemplateFile(null);
    if (templateInputRef.current) templateInputRef.current.value = "";
  };

  const handleConvert = async () => {
    if (mdFiles.length === 0) return;

    setIsConverting(true);
    setProgress(0);
    setError(null);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 20;
        return next >= 90 ? 90 : next;
      });
    }, 200);

    try {
      const blob = await convertMarkdown(
        mdFiles,
        outputFormat,
        useDefaultTemplate,
        templateFile ?? undefined
      );

      clearInterval(interval);
      setProgress(100);

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const isZip = blob.type.includes("zip");
      a.download = isZip
        ? "converted_files.zip"
        : `${mdFiles[0].name.replace(/\.md$/i, "")}.${outputFormat}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success("Conversion complete! File downloaded.");

      setTimeout(() => {
        setIsConverting(false);
        setProgress(0);
        setMdFiles([]);
        clearTemplateFile();
      }, 1000);
    } catch (err) {
      clearInterval(interval);
      setIsConverting(false);
      setProgress(0);
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setError(msg);
      toast.error(msg);
    }
  };

  return {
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
  };
}
