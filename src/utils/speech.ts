import { stripParticleMarkers } from './text';

export type SpeechSpeed = 1.0 | 0.75;

let activeSequenceCancel = false;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getBestJapaneseVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (!jpVoices.length) return null;

  // Prefer natural Japanese voices if available
  const preferred = jpVoices.find((v) =>
    /google|kyoko|haruka|nanami|otoya|sayaka/i.test(v.name)
  );
  return preferred || jpVoices[0];
}

export function stopSpeech(): void {
  activeSequenceCancel = true;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakJapanese(
  rawText: string,
  speed: SpeechSpeed = 1.0,
  onEnd?: () => void
): void {
  if (!isSpeechSupported()) {
    onEnd?.();
    return;
  }

  activeSequenceCancel = true;
  window.speechSynthesis.cancel();

  const cleanText = stripParticleMarkers(rawText);
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'ja-JP';
  utterance.rate = speed;
  utterance.pitch = 1.0;

  const voice = getBestJapaneseVoice();
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onend = () => {
    onEnd?.();
  };
  utterance.onerror = () => {
    onEnd?.();
  };

  window.speechSynthesis.speak(utterance);
}

export function playJapaneseSequence(
  lines: string[],
  speed: SpeechSpeed,
  onLineStart: (index: number) => void,
  onComplete: () => void
): void {
  if (!isSpeechSupported() || lines.length === 0) {
    onComplete();
    return;
  }

  window.speechSynthesis.cancel();
  activeSequenceCancel = false;

  const speakAt = (idx: number) => {
    if (activeSequenceCancel || idx >= lines.length) {
      onComplete();
      return;
    }

    onLineStart(idx);
    const cleanText = stripParticleMarkers(lines[idx]);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.rate = speed;
    utterance.pitch = 1.0;

    const voice = getBestJapaneseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (activeSequenceCancel) {
        onComplete();
        return;
      }
      setTimeout(() => speakAt(idx + 1), 320);
    };

    utterance.onerror = () => {
      onComplete();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakAt(0);
}
