/**
 * Synthesizes a soft, warm architectural chime using the browser's Web Audio API.
 * Purely algorithmic with zero external audio assets or network requests.
 */
export function playArchitecturalEntranceChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;
    
    // Warm harmonic frequencies for a resonant, quiet luxury bell
    const frequencies = [261.63, 392.00, 523.25, 659.25]; // C4, G4, C5, E5
    
    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.04);
      
      const initialGain = 0.08 / (index + 1);
      gain.gain.setValueAtTime(0.0001, now + index * 0.04);
      gain.gain.exponentialRampToValueAtTime(initialGain, now + index * 0.04 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8 + index * 0.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + index * 0.04);
      osc.stop(now + 2.2);
    });
  } catch (err) {
    // Ignore audio failures if browser blocks autoplay or unsupported
    console.debug('Audio play skipped:', err);
  }
}
