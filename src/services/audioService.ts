// ── Helper: convert webm → 16kHz PCM WAV (unchanged) ──
async function convertWebmToWav(webmBlob: Blob): Promise<Blob> {
  const audioCtx = new AudioContext();
  const arrayBuffer = await webmBlob.arrayBuffer();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  audioCtx.close();

  const offlineCtx = new OfflineAudioContext(1, audioBuffer.duration * 16000, 16000);
  const source = offlineCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(offlineCtx.destination);
  source.start();
  const resampled = await offlineCtx.startRendering();

  return createWavBlob(resampled.getChannelData(0), 16000);
}

// ── WAV encoding helper ──────────────────────────────────
function createWavBlob(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    const val = s < 0 ? s * 0x8000 : s * 0x7FFF;
    view.setInt16(offset, val, true);
    offset += 2;
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

// ── Audio service interface ─────────────────────────────
export interface AudioService {
  speak(text: string): void;
  listen(): Promise<{ transcript: string; confidence: number }>;
  assessPronunciation(audioBlob: Blob, target: string): Promise<{ score: number; feedback: string }>;
}

// ── German voice selection ─────────────────────────────
function getGermanVoice(): Promise<SpeechSynthesisVoice | null> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const german = voices.find((v) => v.lang.startsWith('de'));
      resolve(german || null);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      const updatedVoices = window.speechSynthesis.getVoices();
      const german = updatedVoices.find((v) => v.lang.startsWith('de'));
      resolve(german || null);
    };
  });
}

// ── Configuration ─────────────────────────────────────                  // ← your Mac’s IP
const VOSK_SERVER_URL =
  import.meta.env.VITE_VOSK_SERVER_URL || 'https://192.168.68.123:5000/transcribe';

// ── Browser‑based transcription (fallback) ────────────
function browserTranscribe(): Promise<{ transcript: string; confidence: number }> {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      reject(new Error('Browser speech recognition is not available.'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'de-DE';                 // force German
    recognition.interimResults = false;        // we only want the final result
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      resolve({ transcript: transcript.trim(), confidence });
    };

    recognition.onerror = (event: Event) => {
      reject(new Error(`Speech recognition error: ${(event as SpeechRecognitionErrorEvent).error}`));
    };

    recognition.start();
  });
}

// ── Vosk‑based audio service ──────────────────────────
const voskAudioService: AudioService = {
  async speak(text: string) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.75;
    const germanVoice = await getGermanVoice();
    if (germanVoice) {
      utterance.voice = germanVoice;
    } else {
      console.warn('No German voice – install a language pack for better quality.');
    }
    window.speechSynthesis.speak(utterance);
  },

  async listen(): Promise<{ transcript: string; confidence: number }> {
    console.log('🎤 Trying Vosk server…');

    // ── 1. Record via MediaRecorder ──
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      console.warn('Microphone access denied – falling back to browser speech.');
      return browserTranscribe();
    }

    const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
    const recordedChunks: BlobPart[] = [];

    const recordingPromise = new Promise<Blob>((resolve) => {
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        resolve(new Blob(recordedChunks, { type: 'audio/webm' }));
      };
      mediaRecorder.start();
      // stop after 2.5 s
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') mediaRecorder.stop();
      }, 2500);
    });

    const webmBlob = await recordingPromise;

    // ── 2. Convert to WAV ──
    let wavBlob: Blob;
    try {
      wavBlob = await convertWebmToWav(webmBlob);
    } catch (err) {
      console.error('❌ Audio conversion failed – using browser fallback.');
      return browserTranscribe();
    }

    // ── 3. Send to Vosk ──
    try {
      const formData = new FormData();
      formData.append('audio', wavBlob, 'recording.wav');
      const response = await fetch(VOSK_SERVER_URL, { method: 'POST', body: formData });
      if (!response.ok) {
        throw new Error((await response.json()).error || 'Server error');
      }
      const data = await response.json();
      console.log(`✅ Vosk: "${data.text}" (conf: ${data.confidence})`);
      return { transcript: data.text.trim(), confidence: data.confidence };
    } catch (fetchErr) {
      console.warn('⚠️  Vosk unreachable – switching to browser speech recognition.');
      return browserTranscribe();
    }
  },

  async assessPronunciation(_audioBlob: Blob, target: string) {
    try {
      // reuse listen() which now falls back automatically
      const result = await this.listen();
      const rawTranscript = result.transcript;
      const confidence = result.confidence;

      // normalise both strings for comparison
      const clean = (s: string) =>
        s.trim().toLowerCase().replace(/[^a-zäöüß0-9\s]/gi, '').replace(/\s+/g, ' ');

      const userClean = clean(rawTranscript);
      const targetClean = clean(target);

      let isMatch = userClean === targetClean;
      if (!isMatch && !targetClean.includes(' ')) {
        const words = userClean.split(/\s+/);
        isMatch = words.includes(targetClean);
      }

      const CONFIDENCE_THRESHOLD = 0.5;
      const passed = isMatch && confidence >= CONFIDENCE_THRESHOLD;

      let feedback: string;
      if (passed) {
        feedback = `Perfect! (confidence: ${(confidence * 100).toFixed(0)}%)`;
      } else if (!isMatch) {
        feedback = `You said "${rawTranscript}". Try again.`;
      } else {
        feedback = `Word matched, but confidence too low (${(confidence * 100).toFixed(0)}%). Speak more clearly.`;
      }

      return { score: passed ? 1 : 0, feedback };
    } catch (error: unknown) {
      console.error('Assessment failed:', error);
      const message = error instanceof Error ? error.message : 'Could not understand.';
      return { score: 0, feedback: message };
    }
  },
};

export function getAudioService(): AudioService {
  return voskAudioService;
}