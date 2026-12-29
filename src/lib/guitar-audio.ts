/** Open G major chord (3-2-0-0-0-3), from the thinnest string to the thickest one. */
export const G_MAJOR_STRINGS = [
  { note: "Sol", hertz: 392.0 },
  { note: "Si", hertz: 246.94 },
  { note: "Sol", hertz: 196.0 },
  { note: "Re", hertz: 146.83 },
  { note: "Si", hertz: 123.47 },
  { note: "Sol", hertz: 98.0 },
] as const;

/** Under three seconds, so nobody has to look for a way to stop it. */
const RING_SECONDS = 2.9;
/** Loud enough for the speaker of a phone; the limiter keeps overlapping notes from distorting. */
const VOLUME = 0.6;

let context: AudioContext | null = null;
let output: AudioNode | null = null;
const buffers = new Map<number, AudioBuffer>();

/** Browsers only allow sound after a tap, a click or a key: call it from one of them. */
export function unlockAudio() {
  if (typeof AudioContext === "undefined") return;
  if (!context) {
    context = new AudioContext();
    const limiter = new DynamicsCompressorNode(context, { threshold: -12, ratio: 12, attack: 0.002, release: 0.2 });
    output = limiter;
    limiter.connect(context.destination);
  }
  if (context.state !== "running") void context.resume();
}

/** Plucked string (Karplus-Strong): a burst of noise that loops and softens until it sounds like a string. */
function createPluck(audio: AudioContext, hertz: number) {
  const { sampleRate } = audio;
  // Averaging two samples delays the loop by half a sample.
  const period = Math.round(sampleRate / hertz - 0.5);
  const buffer = audio.createBuffer(1, Math.ceil(sampleRate * RING_SECONDS), sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] =
      i < period ? Math.random() * 2 - 1 : 0.498 * (samples[i - period] + samples[Math.max(0, i - period - 1)]);
  }
  return buffer;
}

function getPluck(audio: AudioContext, hertz: number) {
  let buffer = buffers.get(hertz);
  if (!buffer) {
    buffer = createPluck(audio, hertz);
    buffers.set(hertz, buffer);
  }
  return buffer;
}

/** Plays the notes, which all fade out together. Silent until the browser allows sound. */
export function playNotes(notes: { hertz: number; delaySeconds: number }[]) {
  if (!context || !output) return;
  const audio = context;
  const destination = output;
  // Building a sound takes time: all of them must be ready before the clock is read, or the rhythm limps.
  const sounds = notes.map(({ hertz, delaySeconds }) => ({ buffer: getPluck(audio, hertz), delaySeconds }));
  const now = audio.currentTime;
  const end = now + RING_SECONDS;

  for (const { buffer, delaySeconds } of sounds) {
    const start = now + delaySeconds;
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    gain.gain.setValueAtTime(VOLUME, start);
    gain.gain.linearRampToValueAtTime(0, end);
    source.buffer = buffer;
    source.connect(gain).connect(destination);
    source.start(start);
    source.stop(end);
  }
}

/** Notes sent while the browser blocks sound would all play later, out of place. */
export function canPlayNow() {
  return context?.state === "running";
}
