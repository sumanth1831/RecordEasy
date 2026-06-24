export interface PromptTemplate {
  id: string;
  name: string;
  systemInstruction: string;
  exampleOutput: string;
}

export const promptTemplates: Record<string, PromptTemplate> = {
  engineering: {
    id: "engineering",
    name: "Engineering Record Style",
    systemInstruction: "Format content as a professional lab record or engineering block file. Use clear headings, variable definitions, and point-by-point observations.",
    exampleOutput: "AIM: To study and implement [Topic].\n\nTHEORY:\n1. Let V_in represent the primary input source.\n2. The system utilizes negative feedback configurations to control dynamic oscillation.\n\nPROCEDURE:\n- Calibrate input voltage lines.\n- Capture output voltage values across the load resistor.\n\nOBSERVATION TABLE:\n[Parameters] -> [Output States]\n- 1.5V -> Stable Gain\n- 3.0V -> Slight Saturation"
  },
  academic: {
    id: "academic",
    name: "Formal Academic Style",
    systemInstruction: "Structure text with high-level citation formatting, sophisticated vocabulary, abstract, introduction, and formal conclusion paragraphs.",
    exampleOutput: "ABSTRACT:\nThis research investigates the systemic implications of [Topic] in modern computer science architectures. \n\nINTRODUCTION:\nHistorically, developments in computational structures have prioritized latency. However, introducing adaptive [Topic] mechanisms demonstrates significant improvements in error margins. \n\nCONCLUSION:\nIn summary, the empirical results confirm that implementing structured models yields a higher reliability index."
  },
  simple: {
    id: "simple",
    name: "Simple English",
    systemInstruction: "Rewrite text using simple words, active voice, short sentences, and analogy comparisons to make it extremely easy to understand.",
    exampleOutput: "Think of [Topic] like a sorting machine at the post office. Instead of looking at every envelope all at once:\n1. It looks at the zip code on one letter.\n2. It matches it to a specific box.\n3. It places the letter in that box and repeats.\n\nThis makes sorting much faster and keeps packages from getting lost!"
  },
  exam: {
    id: "exam",
    name: "Exam Style",
    systemInstruction: "Format output with bold question titles, structured definitions, bullet lists of advantages, and concise summary answers designed to score full marks.",
    exampleOutput: "QUESTION: Explain the significance of [Topic].\n\nANSWER:\n[Topic] is defined as a primary configuration used to [explain core purpose].\n\nKEY FUNCTIONS:\n1. Optimization: Minimizes compile-time latency.\n2. Modular Layout: Isolates dependencies during runtime.\n\nADVANTAGES:\n- Scalability: Handles increased workloads without rebuilds.\n- Fault Isolation: Keeps single crashes from affecting the entire system."
  },
  teacher: {
    id: "teacher",
    name: "Teacher Style",
    systemInstruction: "Write in a supportive, explanation-heavy, and warm tone. Break down topics step-by-step with checkpoints and advice notes.",
    exampleOutput: "Good morning class! Today, we're breaking down [Topic]. \n\nLet's take it step by step:\n- Step 1: Initialize your variables.\n- Step 2: Establish the loop conditions.\n\n*Pro Tip*: Always double-check your termination checks! Otherwise, you'll end up with an infinite loop. Feel free to ask questions!"
  },
  viva: {
    id: "viva",
    name: "Viva Style",
    systemInstruction: "Format as quick fire, high-frequency questions and answers designed to prepare students for oral viva exams.",
    exampleOutput: "VIVA Q&A PREPARATION:\n\nQ1: What is the main purpose of [Topic]?\nA1: It primarily acts as [insert core purpose].\n\nQ2: What is the time complexity of this model?\nA2: In the worst-case scenario, it converges to O(log n).\n\nQ3: Name one real-world application.\nA3: It is widely utilized in database index scaling."
  }
};
