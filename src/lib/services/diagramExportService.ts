export const diagramExportService = {
  async exportSVG(code: string): Promise<string> {
    // Return mock URL
    return "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><text y='20'>Diagram Preview</text></svg>";
  },

  async copyToClipboard(code: string): Promise<void> {
    if (typeof navigator !== "undefined") {
      await navigator.clipboard.writeText(code);
    }
  }
};
