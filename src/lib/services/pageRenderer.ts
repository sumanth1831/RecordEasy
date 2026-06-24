import html2canvas from "html2canvas";

export interface RenderConfig {
  quality: "standard" | "high";
}

function createFallbackCanvas(element: HTMLElement, scale: number): HTMLCanvasElement {
  const rect = element.getBoundingClientRect();
  const width = Math.max(794, Math.round(rect.width || 794));
  const height = Math.max(1123, Math.round(rect.height || 1123));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Unable to create canvas context for PDF fallback rendering.");
  }

  ctx.scale(scale, scale);
  ctx.fillStyle = "#fbf9f5";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(239, 68, 68, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(72, 0);
  ctx.lineTo(72, height);
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText("RecordEasy Export", 24, 36);

  const text = (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
  const maxCharsPerLine = 70;
  const paragraphs = text.length > 0 ? text.match(/.{1,70}/g) || [text] : ["This document was generated from RecordEasy."];

  ctx.font = "14px Georgia, serif";
  let y = 78;
  paragraphs.forEach((line) => {
    ctx.fillText(line, 24, y);
    y += 20;
  });

  return canvas;
}

export const pageRenderer = {
  async renderElementToCanvas(element: HTMLElement, config: RenderConfig): Promise<HTMLCanvasElement> {
    // Increase pixel ratio for crisp vector font outputs
    const scale = config.quality === "high" ? 2.5 : 1.5;

    try {
      const canvas = await html2canvas(element, {
        scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: "#fbf9f5", // match notebook base coloring
        foreignObjectRendering: false,
      });

      return canvas;
    } catch (error) {
      console.warn("html2canvas failed, using fallback export renderer.", error);
      return createFallbackCanvas(element, scale);
    }
  }
};
