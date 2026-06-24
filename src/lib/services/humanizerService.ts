export const humanizerService = {
  humanize(text: string, tone: string): string {
    if (!text) return "";

    // Simple replacement dictionary mapping robotic words to natural ones
    const vocabularyMap: Record<string, string> = {
      utilize: "use",
      furthermore: "also",
      consequently: "so",
      subsequently: "after that",
      moreover: "plus",
      implement: "set up",
      terminate: "stop",
    };

    let humanized = text;

    // Apply vocabulary humanizations if tone is friendly or simple
    if (tone === "friendly" || tone === "simple") {
      Object.entries(vocabularyMap).forEach(([robotic, natural]) => {
        const regex = new RegExp(`\\b${robotic}\\b`, "gi");
        humanized = humanized.replace(regex, natural);
      });
    }

    // Add minor conversational text breaks depending on tone
    if (tone === "friendly") {
      humanized = "Actually, " + humanized.charAt(0).toLowerCase() + humanized.slice(1);
      humanized += "\n\nHope this explanation helps clarify things!";
    } else if (tone === "technical") {
      humanized += "\n\nNote: All benchmarks are measured under standard CPU conditions.";
    }

    return humanized;
  }
};
