import { promptTemplates } from "./promptTemplates";
import { humanizerService } from "./humanizerService";

export interface AIGenerationConfig {
  modeId: string;
  tone: "formal" | "professional" | "technical" | "simple" | "friendly";
  length: "short" | "medium" | "long";
}

export const aiService = {
  async generateText(input: string, config: AIGenerationConfig): Promise<string> {
    // Simulate network delay (800ms)
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!input.trim()) return "";

    const matchedTemplate = promptTemplates[config.modeId] || promptTemplates.engineering;
    let templateOutput = matchedTemplate.exampleOutput;

    // Interpolate input topic if present
    const topic = input.length > 30 ? input.substring(0, 30) + "..." : input;
    templateOutput = templateOutput.replace(/\[Topic\]/g, topic);

    // Adjust content length
    if (config.length === "short") {
      templateOutput = templateOutput.split("\n\n").slice(0, 2).join("\n\n");
    } else if (config.length === "long") {
      templateOutput += `\n\nADDITIONAL INSIGHT:\nAdditionally, in-depth evaluation indicates that setting up modular units decreases cross-thread dependencies during deployment, optimizing standard memory access speeds.`;
    }

    // Pass through humanizer post-processor
    const finalOutput = humanizerService.humanize(templateOutput, config.tone);

    return finalOutput;
  }
};
