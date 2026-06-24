export interface VoiceGenerationResult {
  introduction: string;
  theory: string;
  advantages: string;
  applications: string;
  conclusion: string;
}

const TOPICS = [
  {
    transcript: "Explain Dijkstra's shortest path algorithm for weighted graphs.",
    introduction: "Dijkstra's Algorithm is a fundamental greedy algorithm in graph theory designed to solve the single-source shortest path problem.",
    theory: "Given a weighted graph G=(V,E) and source vertex s, it maintains a set S of vertices whose final shortest paths from s are determined. At each step, it selects vertex u from V-S with the minimum distance estimate, inserts it into S, and relaxes all outgoing edges.",
    advantages: "- Guaranteed convergence for non-negative weights.\n- Highly efficient when implemented using min-priority heaps (O(E + V log V)).",
    applications: "- Network routing protocols (e.g., OSPF).\n- GPS mapping systems for finding optimal route tracks.",
    conclusion: "In conclusion, Dijkstra's algorithm remains a cornerstone network optimization routing tool, though restricted to non-negative edge constraints."
  },
  {
    transcript: "Overview of database normalization and normalization forms like 3NF.",
    introduction: "Database normalization is a systematic design technique to organize database tables, minimizing redundant data and anomalies.",
    theory: "The normalization forms establish strict rules:\n- 1NF: Atomic values in cells.\n- 2NF: No partial dependency on keys.\n- 3NF: No transitive dependency on non-key columns.",
    advantages: "- Enhances database integrity.\n- Reduces redundant data storage overheads.",
    applications: "- Enterprise Relational Database Management Systems (RDBMS).\n- Transaction processing OLTP data structures.",
    conclusion: "In summary, maintaining tables in 3NF guarantees clean update anomalies prevention, balancing query speeds with schema structures."
  }
];

export const transcriptionService = {
  async transcribeAudio(): Promise<{ transcript: string; generation: VoiceGenerationResult }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Pick a random topic index
    const match = TOPICS[Math.floor(Math.random() * TOPICS.length)];

    return {
      transcript: match.transcript,
      generation: {
        introduction: match.introduction,
        theory: match.theory,
        advantages: match.advantages,
        applications: match.applications,
        conclusion: match.conclusion,
      }
    };
  }
};
