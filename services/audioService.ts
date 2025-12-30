export const speakWord = (text: string) => {
  if (!('speechSynthesis' in window)) {
    console.warn('Text-to-speech not supported in this browser.');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Try to find a British English voice
  const voices = window.speechSynthesis.getVoices();
  const gbVoice = voices.find(voice => voice.lang === 'en-GB' || voice.name.includes('UK') || voice.name.includes('British'));
  
  if (gbVoice) {
    utterance.voice = gbVoice;
  } else {
    // Fallback to strict lang setting if specific voice object not found
    utterance.lang = 'en-GB';
  }

  utterance.rate = 0.9; // Slightly slower for clarity
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
};

// Pre-load voices (fix for Chrome requiring user interaction or async load)
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}