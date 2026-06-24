export interface AnalysedPage {
  pageNumber: number;
  imageUrl: string;
}

export const pdfAnalysisService = {
  async analyzeFile(file: File, onProgress: (progress: number) => void): Promise<AnalysedPage[]> {
    // Simulate upload and page splitting progress
    for (let i = 1; i <= 10; i++) {
      await new Promise(r => setTimeout(r, 150));
      onProgress(i * 10);
    }

    return [
      {
        pageNumber: 1,
        imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
      },
      {
        pageNumber: 2,
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      }
    ];
  }
};
