import { Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

import * as pdfjsLib from "pdfjs-dist/build/pdf";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.js";

import { useEffect } from "react";

// ✅ Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export default function PdfPage() {
  const pdfUrl = "/sample.pdf";
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  // Soft download using fetch + Blob
  useEffect(() => {
    const softDownload = async () => {
      try {
        const response = await fetch(pdfUrl);
        if (!response.ok) throw new Error("Failed to fetch PDF");

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.setAttribute("download", "sample.pdf");
        document.body.appendChild(link);
        link.click();

        // Clean up
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } catch (error) {
        console.error("Download error:", error);
      }
    };

    // Delay just enough so viewer starts rendering
    const timer = setTimeout(softDownload, 800);
    return () => clearTimeout(timer);
  }, [pdfUrl]);

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Viewer fileUrl={pdfUrl} plugins={[defaultLayoutPluginInstance]} />
    </div>
  );
}