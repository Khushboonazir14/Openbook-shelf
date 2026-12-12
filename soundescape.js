/* soundscape.js: Rain and Wind synthesised with the Web Audio API (no audio files).
   Soundscape.set('off' | 'rain' | 'wind' | 'both'). Must first be called from a click. */
const Soundscape = (() => {
  let ctx, master, rainBus, windBus, dropTimer, rainOn = false;

  function noise(type) { // 4 s loopable buffer of pink or brown noise
    const n = ctx.sampleRate * 4, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'pink') { b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
      else { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    }
    return buf;
  }
  const source = (type) => { const s = ctx.createBufferSource(); s.buffer = noise(type); s.loop = true; s.start(); return s; };
  const biquad = (type, freq, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };
  const gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const lfo = (hz, depth, target) => { const o = ctx.createOscillator(), g = gain(depth); o.frequency.value = hz; o.connect(g).connect(target); o.start(); };

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = gain(0); master.connect(ctx.destination);
    // Rain: pink hiss + soft brown rumble; droplets are scheduled in dropLoop()
    rainBus = gain(0); rainBus.connect(master);
    source('pink').connect(biquad('highpass', 600)).connect(biquad('lowpass', 6500)).connect(gain(0.5)).connect(rainBus);
    source('brown').connect(biquad('lowpass', 420)).connect(gain(0.35)).connect(rainBus);
    // Wind: brown noise, low-pass cutoff and loudness drifting slowly
    windBus = gain(0); windBus.connect(master);
    const swell = gain(0.7), tone = biquad('lowpass', 380, 1.2);
    source('brown').connect(tone).connect(swell).connect(windBus);
    lfo(0.07, 230, tone.frequency);
    lfo(0.045, 0.3, swell.gain);
  }

  function dropLoop() { // tiny rising sine blips, like water droplets
    if (!rainOn) return;
    const t = ctx.currentTime, f = 900 + Math.random() * 1700, o = ctx.createOscillator(), g = gain(0);
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.05);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.035 * Math.random() + 0.01, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(rainBus);
    o.start(t); o.stop(t + 0.09);
    dropTimer = setTimeout(dropLoop, 40 + Math.random() * 230);
  }

  function set(mode) {
    if (mode === 'off' && !ctx) return;
    if (!ctx) build();
    const rain = mode === 'rain' || mode === 'both', wind = mode === 'wind' || mode === 'both', on = rain || wind;
    const fade = (g, v) => g.gain.setTargetAtTime(v, ctx.currentTime, 0.8);
    if (on) ctx.resume();
    fade(rainBus, rain ? 0.7 : 0); fade(windBus, wind ? 0.9 : 0); fade(master, on ? 0.5 : 0);
    clearTimeout(dropTimer);
    rainOn = rain;
    if (rain) dropLoop();
    if (!on) setTimeout(() => { if (ctx && master.gain.value < 0.01) ctx.suspend(); }, 3500);
  }
  return { set };
})();