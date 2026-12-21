(() => {
  'use strict';
  const cards = Array.from(document.querySelectorAll('[data-destination-postcard]'));
  if (!cards.length) return;

  const still = window.matchMedia?.('(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const photos = cards.map(card => card.querySelector('.destination-postcard-photo')).filter(Boolean);
  const visible = new Set();
  let observer;
  let pending = false;
  function positionPhotos() {
    pending = false;
    if (!still?.matches) return;
    const height = window.innerHeight;
    for (const photo of (observer ? visible : photos)) {
      const rect = photo.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= height) continue;
      const progress = (rect.top + rect.height / 2 - height / 2) / Math.max(height / 2, 1);
      const shift = Math.max(-1, Math.min(1, progress)) * -Math.min(12, rect.height * .04);
      photo.style.setProperty('--postcard-shift', shift.toFixed(2) + 'px');
    }
  }
  function queuePosition() {
    if (still?.matches && !pending) {
      pending = true;
      window.requestAnimationFrame(positionPhotos);
    }
  }
  if (still && photos.length) {
    if (window.IntersectionObserver) {
      observer = new window.IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        queuePosition();
      });
      photos.forEach(photo => observer.observe(photo));
    }
    window.addEventListener('scroll', queuePosition, { passive: true });
    window.addEventListener('resize', queuePosition, { passive: true });
    still.addEventListener?.('change', queuePosition);
    queuePosition();
  }

  let audioContext;
  let activeSound;
  async function playWhoosh() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('Audio unsupported');
    audioContext ??= new Audio();
    if (audioContext.state === 'suspended' || audioContext.state === 'interrupted') await audioContext.resume();
    if (audioContext.state !== 'running') throw new Error('Audio not running');
    activeSound?.stop();
    const length = .72;
    const context = audioContext;
    const now = context.currentTime;
    const sound = context.createBufferSource();
    const noise = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = (Math.random() * 2 - 1) * .55;
    sound.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = .65;
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(1350, now + .21);
    filter.frequency.exponentialRampToValueAtTime(160, now + length);
    const volume = context.createGain();
    volume.gain.setValueAtTime(.001, now);
    volume.gain.exponentialRampToValueAtTime(.22, now + .18);
    volume.gain.exponentialRampToValueAtTime(.001, now + length);
    sound.connect(filter);
    filter.connect(volume);
    volume.connect(context.destination);
    sound.addEventListener('ended', () => {
      sound.disconnect();
      filter.disconnect();
      volume.disconnect();
      if (activeSound === sound) activeSound = undefined;
    }, { once: true });
    activeSound = sound;
    sound.start(now);
  }

  let activeSpeech;
  function sayName(card, name, status) {
    const synthesis = window.speechSynthesis;
    if (!synthesis || !window.SpeechSynthesisUtterance) {
      status.textContent = 'Pronunciation audio is not available in this browser.';
      return;
    }
    if (activeSpeech) synthesis.cancel();
    const text = card.dataset.pronunciation?.trim() || name;
    const language = card.dataset.pronunciationLang || 'en-GB';
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = .86;
    const lang = language.toLowerCase();
    const voices = synthesis.getVoices().filter(voice => voice.localService);
    const voice = voices.find(voice => voice.lang.toLowerCase() === lang) ||
      voices.find(voice => voice.lang.toLowerCase().split('-')[0] === lang.split('-')[0]);
    if (!voice) {
      status.textContent = 'No installed pronunciation voice is available for this language.';
      return;
    }
    utterance.voice = voice;
    utterance.onerror = () => {
      if (activeSpeech !== utterance) return;
      activeSpeech = undefined;
      status.textContent = 'Pronunciation could not be played on this device.';
    };
    utterance.onend = () => {
      if (activeSpeech !== utterance) return;
      activeSpeech = undefined;
      status.textContent = '';
    };
    activeSpeech = utterance;
    status.textContent = '';
    synthesis.speak(utterance);
  }

  for (const card of cards) {
    const name = card.dataset.destinationPostcard?.trim();
    if (!name || card.querySelector('.destination-postcard-controls')) continue;
    const controls = document.createElement('div');
    controls.className = 'destination-postcard-controls';
    const status = document.createElement('p');
    status.className = 'destination-postcard-status';
    status.setAttribute('role', 'status');
    function button(label, fn) {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = label;
      control.addEventListener('click', fn);
      controls.append(control);
      return control;
    }
    button('Play airplane sound', async () => {
      status.textContent = '';
      try { await playWhoosh(); }
      catch { status.textContent = 'Airplane sound could not be played on this device.'; }
    });
    const pronounce = button('Hear pronunciation', () => {
      try { sayName(card, name, status); }
      catch { status.textContent = 'Pronunciation could not be played on this device.'; }
    });
    pronounce.setAttribute('aria-label', 'Hear pronunciation of ' + name);
    controls.append(status);
    card.append(controls);
  }
})();
