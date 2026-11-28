export class AudioSys {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.station = 0;
    this.musicTimer = 0;
    this.noteIdx = 0;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(ctx.destination);

    this.engineGain = ctx.createGain(); this.engineGain.gain.value = 0;
    const engFilter = ctx.createBiquadFilter(); engFilter.type = 'lowpass'; engFilter.frequency.value = 700;
    this.engineOsc = ctx.createOscillator(); this.engineOsc.type = 'sawtooth'; this.engineOsc.frequency.value = 60;
    this.engineOsc2 = ctx.createOscillator(); this.engineOsc2.type = 'square'; this.engineOsc2.frequency.value = 30;
    const eng2Gain = ctx.createGain(); eng2Gain.gain.value = 0.4;
    this.engineOsc.connect(engFilter);
    this.engineOsc2.connect(eng2Gain); eng2Gain.connect(engFilter);
    engFilter.connect(this.engineGain); this.engineGain.connect(this.master);
    this.engineOsc.start(); this.engineOsc2.start();

    this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    this.rainGain = ctx.createGain(); this.rainGain.gain.value = 0;
    const rainSrc = ctx.createBufferSource(); rainSrc.buffer = this.noiseBuf; rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter(); rainFilter.type = 'highpass'; rainFilter.frequency.value = 1800;
    rainSrc.connect(rainFilter); rainFilter.connect(this.rainGain); this.rainGain.connect(this.master);
    rainSrc.start();

    this.windGain = ctx.createGain(); this.windGain.gain.value = 0.02;
    const windSrc = ctx.createBufferSource(); windSrc.buffer = this.noiseBuf; windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter(); windFilter.type = 'lowpass'; windFilter.frequency.value = 320;
    windSrc.connect(windFilter); windFilter.connect(this.windGain); this.windGain.connect(this.master);
    windSrc.start();

    this.enabled = true;
  }

  engine(speed, kind, dt) {
    if (!this.enabled) return;
    const target = kind ? 0.08 : 0;
    this.engineGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.2);
    if (!kind) return;
    const rpm = kind === 'heli' ? 18 + speed * 2 : 40 + Math.abs(speed) * 6;
    this.engineOsc.frequency.setTargetAtTime(rpm, this.ctx.currentTime, 0.06);
    this.engineOsc2.frequency.setTargetAtTime(rpm / 2, this.ctx.currentTime, 0.06);
  }

  ambience(rainRate, windSpeed) {
    if (!this.enabled) return;
    this.rainGain.gain.setTargetAtTime(rainRate * 0.16, this.ctx.currentTime, 0.8);
    this.windGain.gain.setTargetAtTime(0.015 + windSpeed * 0.004, this.ctx.currentTime, 1.0);
  }

  footstep(run) {
    if (!this.enabled) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.9 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = run ? 900 : 600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(run ? 0.09 : 0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(); src.stop(ctx.currentTime + 0.15);
  }

  thud(strength) {
    if (!this.enabled) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.5, strength * 0.04), ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(); src.stop(ctx.currentTime + 0.45);
  }

  thunder() {
    if (!this.enabled) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.3;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 140;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.6, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.8);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(); src.stop(ctx.currentTime + 3);
  }

  horn(on) {
    if (!this.enabled) return;
    if (on && !this.hornOsc) {
      const ctx = this.ctx;
      this.hornOsc = ctx.createOscillator(); this.hornOsc.type = 'square';
      this.hornOsc.frequency.value = 340;
      this.hornOsc2 = ctx.createOscillator(); this.hornOsc2.type = 'square';
      this.hornOsc2.frequency.value = 425;
      this.hornGain = ctx.createGain(); this.hornGain.gain.value = 0.06;
      this.hornOsc.connect(this.hornGain); this.hornOsc2.connect(this.hornGain);
      this.hornGain.connect(this.master);
      this.hornOsc.start(); this.hornOsc2.start();
    } else if (!on && this.hornOsc) {
      this.hornOsc.stop(); this.hornOsc2.stop();
      this.hornOsc = null;
    }
  }

  click() {
    if (!this.enabled) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 880;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    o.connect(g); g.connect(this.master);
    o.start(); o.stop(ctx.currentTime + 0.1);
  }

  cash() {
    if (!this.enabled) return;
    const ctx = this.ctx;
    [880, 1320].forEach((fq, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = fq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.3);
      o.connect(g); g.connect(this.master);
      o.start(ctx.currentTime + i * 0.09); o.stop(ctx.currentTime + i * 0.09 + 0.35);
    });
  }

  setStation(s) { this.station = s; this.noteIdx = 0; this.musicTimer = 0; }
  stopMusic() { this.station = -1; }

  updateMusic(dt) {
    if (!this.enabled || this.station < 0) return;
    this.musicTimer -= dt;
    if (this.musicTimer > 0) return;
    this.musicTimer = 0.24;
    const ctx = this.ctx;
    const st = this.station;
    const scales = [
      [0, 3, 5, 7, 10],
      [0, 2, 4, 7, 9],
      [0, 2, 3, 7, 8],
    ];
    const base = st === 0 ? 110 : st === 1 ? 98 : 130.8;
    const scale = scales[st % scales.length];
    const step = this.noteIdx++;
    if (step % 4 === 0) {
      const o = ctx.createOscillator(); o.type = st === 2 ? 'triangle' : 'sawtooth';
      const deg = scale[(Math.random() * scale.length) | 0];
      o.frequency.value = base * Math.pow(2, deg / 12);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
      o.connect(f); f.connect(g); g.connect(this.master);
      o.start(); o.stop(ctx.currentTime + 1);
    }
    if (step % 2 === 0) {
      const chordRoot = scale[(step / 2 | 0) % scale.length];
      for (const iv of [0, 3, 7]) {
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.value = base * 2 * Math.pow(2, (chordRoot + iv) / 12);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.018, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        o.connect(g); g.connect(this.master);
        o.start(); o.stop(ctx.currentTime + 0.55);
      }
    }
    if (step % 2 === 1) {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.03, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(); src.stop(ctx.currentTime + 0.08);
    }
  }
}
