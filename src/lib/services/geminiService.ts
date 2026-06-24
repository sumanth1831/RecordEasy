export const geminiService = {
  async generateTextStream(prompt: string, systemInstruction: string): Promise<ReadableStream<string>> {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

    if (!apiKey) {
      // Graceful fallback to mock streaming if key is missing
      return this.generateMockStream(prompt, systemInstruction);
    }

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: {
            temperature: 0.7,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API returned status ${response.status}`);
      }

      const stream = response.body;
      if (!stream) throw new Error("Empty response body from Gemini.");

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
              const textRaw = partialChunk + chunk;

              // Gemini returns a JSON array stream of chunks. Let's extract text parts.
              // A robust way to parse Gemini chunk streams is to find matching parts text values.
              const lines = textRaw.split("\n");
              partialChunk = lines.pop() || "";

              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed) continue;

                // Strip leading comma or array brackets if present in JSON line stream
                const cleanJson = trimmed.replace(/^,/, "").replace(/^\[/, "").replace(/\]$/, "");
                if (!cleanJson.trim()) continue;

                try {
                  const parsed = JSON.parse(cleanJson);
                  const textToken = parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
                  if (textToken) {
                    controller.enqueue(textToken);
                  }
                } catch (e) {
                  // Wait for complete JSON block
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
      console.warn("Gemini API call failed, falling back to mock streaming:", err);
      return this.generateMockStream(prompt, systemInstruction);
    }
  },

  // Mock streaming fallback
  generateMockStream(prompt: string, systemInstruction: string): ReadableStream<string> {
    const text = `[GEMINI SIMULATION]\nBased on your prompt: "${prompt.substring(0, 30)}...", here is the structured notebook outline:\n\nAim: To study topic details.\n\nProcedure:\n1. Calibrate controls.\n2. Fetch variables.\n3. Log outputs.\n\nNote: Configure NEXT_PUBLIC_GEMINI_API_KEY inside your env files for real Gemini streaming.`;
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
