// Web Audio API Horror Sound Synthesizer
// Synthesizes scary jumpscare sound effect dynamically without requiring external audio files.

export function playJumpscareSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;

    // 1. Deep Sub-bass Horror Boom
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sawtooth';
    subOsc.frequency.setValueAtTime(65, now);
    subOsc.frequency.exponentialRampToValueAtTime(25, now + 0.8);
    subGain.gain.setValueAtTime(0.8, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);

    // 2. High Piercing Spirit Screech
    const screechOsc = ctx.createOscillator();
    const screechGain = ctx.createGain();
    screechOsc.type = 'square';
    screechOsc.frequency.setValueAtTime(950, now);
    screechOsc.frequency.linearRampToValueAtTime(180, now + 0.5);
    screechGain.gain.setValueAtTime(0.45, now);
    screechGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    screechOsc.connect(screechGain);
    screechGain.connect(ctx.destination);

    subOsc.start(now);
    screechOsc.start(now);
    subOsc.stop(now + 0.9);
    screechOsc.stop(now + 0.6);
  } catch (e) {
    console.error("Horror audio playback error:", e);
  }
}
