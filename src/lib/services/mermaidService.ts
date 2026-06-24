export const mermaidService = {
  isValid(code: string): boolean {
    // Basic verification for mock checks
    return code.includes("graph") || code.includes("sequenceDiagram") || code.includes("erDiagram") || code.includes("classDiagram");
  }
};
