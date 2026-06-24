import jsPDF from "jspdf";

export interface PDFExportConfig {
  pageSize: "A4" | "Letter";
  quality: "standard" | "high";
}

export const pdfService = {
  createPDFInstance(config: PDFExportConfig) {
    const format = config.pageSize === "A4" ? "a4" : "letter";
    const orientation = "portrait";
    
    // Create jsPDF document
    const doc = new jsPDF({
      orientation,
      unit: "mm",
      format,
      compress: config.quality === "standard",
    });

    return doc;
  },

  addPageToPDF(doc: jsPDF, canvas: HTMLCanvasElement, config: PDFExportConfig) {
    const pageIndex = doc.getNumberOfPages();
    
    // If it's not the first page, append a new one
    if (pageIndex > 0 && doc.getCurrentPageInfo().pageNumber !== 1) {
      doc.addPage();
    }

    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = doc.internal.pageSize.getHeight();

    // Convert canvas to image string
    const imgData = canvas.toDataURL("image/jpeg", config.quality === "high" ? 0.95 : 0.75);

    // Render image to cover the entire page dimensions
    doc.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");
  },

  async downloadPDF(doc: jsPDF, fileName: string): Promise<void> {
    doc.save(fileName);
  }
};
