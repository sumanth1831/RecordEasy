import { pdfService, PDFExportConfig } from "./pdfService";
import { pageRenderer } from "./pageRenderer";
import { exportService } from "./exportService";

export interface ExportProgressUpdate {
  progress: number;
  currentStep: 1 | 2 | 3 | 4;
}

export const downloadManager = {
  async runPDFGenerationPipeline(
    projectId: string,
    projectTitle: string,
    config: PDFExportConfig,
    onProgress: (update: ExportProgressUpdate) => void
  ): Promise<void> {
    try {
      // Step 1: Preparing Pages (0% - 25%)
      onProgress({ progress: 10, currentStep: 1 });
      await new Promise(resolve => setTimeout(resolve, 600));

      const container = document.getElementById("recordeasy-pdf-render-container");
      if (!container) {
        throw new Error("PDF offscreen rendering container not found in DOM.");
      }

      const pageElements = container.querySelectorAll('[id^="recordeasy-pdf-page-"]');
      const totalPages = pageElements.length;

      if (totalPages === 0) {
        throw new Error("No page templates found to render.");
      }

      onProgress({ progress: 25, currentStep: 2 });
      await new Promise(resolve => setTimeout(resolve, 400));

      // Step 2: Rendering Notebook canvas frames (25% - 70%)
      const doc = pdfService.createPDFInstance(config);
      
      for (let i = 0; i < totalPages; i++) {
        const el = pageElements[i] as HTMLElement;
        
        // Capture element as high-resolution image canvas
        const canvas = await pageRenderer.renderElementToCanvas(el, { quality: config.quality });
        
        // Step 3: Generating PDF layout layers (70% - 90%)
        const progressIncrement = 25 + Math.round((i + 1) / totalPages * 45);
        onProgress({ progress: Math.min(70, progressIncrement), currentStep: 2 });

        // Add canvas page to PDF doc
        pdfService.addPageToPDF(doc, canvas, config);
      }

      onProgress({ progress: 80, currentStep: 3 });
      await new Promise(resolve => setTimeout(resolve, 400));

      onProgress({ progress: 95, currentStep: 3 });
      await new Promise(resolve => setTimeout(resolve, 300));

      // Step 4: Save & Download Ready (95% - 100%)
      const finalFileName = `${projectTitle.replace(/\s+/g, "_")}_RecordEasy.pdf`;
      await pdfService.downloadPDF(doc, finalFileName);

      // Create database logging export record
      await exportService.createExportRecord(projectId, finalFileName, totalPages);

      onProgress({ progress: 100, currentStep: 4 });
    } catch (err) {
      console.error("PDF Generation Pipeline failed:", err);
      throw err;
    }
  }
};
