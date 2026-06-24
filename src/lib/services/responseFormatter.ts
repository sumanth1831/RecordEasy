export const responseFormatter = {
  sanitize(text: string): string {
    if (!text) return "";

    let formatted = text;

    // Remove markdown code block wrappers
    formatted = formatted.replace(/```[a-zA-Z]*\n?/g, "");
    formatted = formatted.replace(/```/g, "");

    // Trim unnecessary double preambles or chat assistant greetings
    formatted = formatted.replace(/^(here is the response:|here's the explanation:)\s*/i, "");

    return formatted;
  }
};
