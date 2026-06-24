export interface DetectedRegion {
  id: string;
  sectionName: string;
  confidence: number; // 0 to 1
  pageNumber: number;
  // Bounding box percentage
  x: number;
  y: number;
  width: number;
  height: number;
  extractedText: string;
}

export const templateRecognitionService = {
  async detectSections(pages: any[]): Promise<DetectedRegion[]> {
    await new Promise(r => setTimeout(r, 1200));

    return [
      {
        id: "reg-1",
        sectionName: "Aim",
        confidence: 0.96,
        pageNumber: 1,
        x: 10,
        y: 8,
        width: 80,
        height: 12,
        extractedText: "To design and implement a web crawler using Python's BeautifulSoup to parse links."
      },
      {
        id: "reg-2",
        sectionName: "Theory",
        confidence: 0.88,
        pageNumber: 1,
        x: 10,
        y: 22,
        width: 80,
        height: 40,
        extractedText: "A Web Crawler is an internet bot that systematically browses the World Wide Web, typically for the purpose of Web indexing. Modern crawlers utilize concurrency controls to schedule requests while respecting robots.txt exclusions."
      },
      {
        id: "reg-3",
        sectionName: "Algorithm",
        confidence: 0.92,
        pageNumber: 1,
        x: 10,
        y: 65,
        width: 80,
        height: 30,
        extractedText: "1. Enqueue seed URL.\n2. Dequeue URL and fetch content.\n3. Extract all links using parse tree.\n4. Save page and repeat."
      },
      {
        id: "reg-4",
        sectionName: "Program",
        confidence: 0.95,
        pageNumber: 2,
        x: 10,
        y: 10,
        width: 80,
        height: 45,
        extractedText: "import requests\nfrom bs4 import BeautifulSoup\n\ndef crawl(url):\n    r = requests.get(url)\n    soup = BeautifulSoup(r.text, 'html.parser')\n    return [link.get('href') for link in soup.find_all('a')]"
      },
      {
        id: "reg-5",
        sectionName: "Output",
        confidence: 0.74,
        pageNumber: 2,
        x: 10,
        y: 58,
        width: 80,
        height: 20,
        extractedText: "Successfully fetched: https://example.com\nLinks found:\n- https://example.com/about\n- https://example.com/contact"
      },
      {
        id: "reg-6",
        sectionName: "Conclusion",
        confidence: 0.91,
        pageNumber: 2,
        x: 10,
        y: 80,
        width: 80,
        height: 15,
        extractedText: "Thus, the web crawler was designed and verified to parse URL listings successfully."
      }
    ];
  }
};
