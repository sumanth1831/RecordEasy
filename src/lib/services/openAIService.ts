import { aiService } from "./aiService";

export const openAIService = {
  async generateTextStream(prompt: string, systemInstruction: string): Promise<ReadableStream<string>> {
    const apiKey = process.env.OPENAI_API_KEY || "";

    if (!apiKey) {
      // Graceful fallback to mock streaming if key is missing
      return this.generateMockStream(prompt, systemInstruction);
    }

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini", // Cost efficient standard model
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: prompt },
          ],
          stream: true,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `OpenAI API returned status ${response.status}`);
      }

      const stream = response.body;
      if (!stream) throw new Error("Empty response body from OpenAI.");

      const decoder = new TextDecoder();

      return new ReadableStream({
        async start(controller) {
          const reader = stream.getReader();
          let partialChunk = "";

          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value, { stream: true });
              const lines = (partialChunk + chunk).split("\n");
              partialChunk = lines.pop() || "";

              for (const line of lines) {
                const cleanLine = line.trim();
                if (!cleanLine) continue;
                if (cleanLine === "data: [DONE]") continue;

                if (cleanLine.startsWith("data: ")) {
                  try {
                    const parsed = JSON.parse(cleanLine.substring(6));
                    const textToken = parsed.choices?.[0]?.delta?.content || "";
                    if (textToken) {
                      controller.enqueue(textToken);
                    }
                  } catch (e) {
                    // Ignore malformed JSON chunks
                  }
                }
              }
            }
            controller.close();
          } catch (err) {
            controller.error(err);
          } finally {
            reader.releaseLock();
          }
        },
      });
    } catch (err) {
      console.warn("OpenAI API call failed, falling back to mock streaming:", err);
      return this.generateMockStream(prompt, systemInstruction);
    }
  },

  // Mock streaming fallback
  generateMockStream(prompt: string, systemInstruction: string): ReadableStream<string> {
    const text = `[OPENAI SIMULATION]\nBased on your prompt: "${prompt.substring(0, 30)}...", here is the structured notebook outline:\n\nAim: To understand assignment structure.\n\nProcedure:\n1. Calibrate settings.\n2. Fetch variables.\n3. Output details.\n\nEnsure env keys are loaded for real OpenAI API triggers.`;
    const tokens = text.split(" ");
    
    return new ReadableStream({
      async start(controller) {
        for (const token of tokens) {
          controller.enqueue(token + " ");
          await new Promise((resolve) => setTimeout(resolve, 80));
        }
        controller.close();
      },
    });
  }
};
