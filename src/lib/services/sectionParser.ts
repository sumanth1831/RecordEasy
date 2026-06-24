import { DetectedRegion } from "./templateRecognitionService";

export interface ParsedSection {
  type: string;
  title: string;
  content: string;
}

export const sectionParser = {
  parseRegion(region: DetectedRegion): ParsedSection {
    return {
      type: region.sectionName.toLowerCase(),
      title: region.sectionName,
      content: region.extractedText,
    };
  }
};
