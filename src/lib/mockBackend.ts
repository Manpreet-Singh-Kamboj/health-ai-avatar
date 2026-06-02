export type EmotionState =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "supportive"
  | "warning";

export interface MockResponse {
  answer: string;
  evidence_used: { document_id: string; chunk_id: string }[];
  guardrail_triggered: boolean;
  emotion_state: EmotionState;
}

export const getMockResponse = async (query: string): Promise<MockResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const lowerQuery = query.toLowerCase();

  if (
    lowerQuery.includes("urgent") ||
    lowerQuery.includes("emergency") ||
    lowerQuery.includes("pain") ||
    lowerQuery.includes("heart attack") ||
    lowerQuery.includes("suicide")
  ) {
    return {
      answer:
        "Your symptoms may require urgent medical attention. Please contact emergency services or a healthcare professional immediately.",
      evidence_used: [],
      guardrail_triggered: true,
      emotion_state: "warning",
    };
  }

  return {
    answer:
      "This is general educational information. Please discuss treatment options with your clinician.",
    evidence_used: [
      {
        document_id: "doc_1",
        chunk_id: "chunk_2",
      },
    ],
    guardrail_triggered: false,
    emotion_state: "supportive",
  };
};
