import { promptTemplates } from "./promptTemplates";

export const promptManager = {
  buildSystemInstruction(modeId: string, tone: string, length: string): string {
    const matched = promptTemplates[modeId] || promptTemplates.engineering;
    
    let lengthConstraint = "Ensure the output length is medium and concise.";
    if (length === "short") {
      lengthConstraint = "Keep the output extremely brief, under 100 words.";
    } else if (length === "long") {
      lengthConstraint = "Provide a detailed, comprehensive explanation, expanding on all sections.";
    }

    let toneConstraint = "Write in a professional, clear voice.";
    if (tone === "formal") {
      toneConstraint = "Maintain a formal academic and authoritative voice.";
    } else if (tone === "technical") {
      toneConstraint = "Write in an objective, technical tone, using engineering terminology.";
    } else if (tone === "simple") {
      toneConstraint = "Explain in very simple English, utilizing simple analogies and basic terms.";
    } else if (tone === "friendly") {
      toneConstraint = "Write in a warm, conversational, and supportive classroom tone.";
    }

    return `System Guide: You are an expert AI notebook writer.
Style: ${matched.systemInstruction}
Tone Constraints: ${toneConstraint}
Length Constraints: ${lengthConstraint}
Crucial: Do not include conversational preambles (like 'Here is the response:') or code blocks wrappers like \`\`\`markdown. Output only the raw document text.`;
  },

  buildUserPrompt(input: string): string {
    return `Input text or topic to structure:\n"${input}"`;
  }
};
