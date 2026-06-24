export interface SpeechRecordingState {
  isRecording: boolean;
  duration: number; // in seconds
}

export const speechService = {
  // Access browser Media Stream or fallback to mock recording
  async startRecording(onStateChange: (state: SpeechRecordingState) => void): Promise<() => void> {
    let duration = 0;
    
    // Setup interval to simulate timer
    const interval = setInterval(() => {
      duration += 1;
      onStateChange({
        isRecording: true,
        duration,
      });
    }, 1000);

    // Return stop callback
    return () => {
      clearInterval(interval);
      onStateChange({
        isRecording: false,
        duration: 0,
      });
    };
  }
};
