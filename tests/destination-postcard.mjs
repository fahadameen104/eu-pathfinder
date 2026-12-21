import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const code = readFileSync(new URL('../public/destination-postcard.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../public/destination-postcard.css', import.meta.url), 'utf8');

function element() {
  return {
    children: [], listeners: {}, attributes: {},
    setAttribute(key, value) { this.attributes[key] = value; },
    addEventListener(name, fn) { this.listeners[name] = fn; },
    append(child) { this.children.push(child); }
  };
}

function setup({ motion = false, audio = false, voices = null, observe = false } = {}) {
  const frames = [];
  const events = [];
  const styles = {};
  const photo = {
    getBoundingClientRect: () => ({ top: 0, bottom: 200, height: 200 }),
    style: { setProperty(name, value) { styles[name] = value; } }
  };
  const card = Object.assign(element(), {
    dataset: { destinationPostcard: 'Germany' },
    querySelector(selector) {
      if (selector === '.destination-postcard-photo') return photo;
      return this.children.find(child => '.' + child.className === selector);
    }
  });
  const window = {
    innerHeight: 800,
    matchMedia: query => { assert.match(query, /prefers-reduced-motion: no-preference/); return { matches: motion }; },
    requestAnimationFrame: fn => frames.push(fn),
    addEventListener() {}
  };
  let setVisible;
  if (observe) window.IntersectionObserver = class {
    constructor(callback) {
      setVisible = isIntersecting => callback([{ isIntersecting, target: photo }]);
    }
    observe() {}
  };
  if (voices) {
    window.speechSynthesis = {
      getVoices: () => voices,
      speak: utterance => events.push(utterance),
      cancel: () => events.push('cancel')
    };
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  }
  const node = () => ({
    connect() {}, disconnect() {}, value: 0,
    setValueAtTime() {}, exponentialRampToValueAtTime() {}
  });
  if (audio) window.AudioContext = class {
    constructor() { this.sampleRate = 1000; this.state = 'running'; events.push('context'); }
    createBufferSource() {
      return { ...node(), addEventListener() {}, start: () => events.push('start') };
    }
    createBuffer(_, count) { assert.equal(count, 720); return { getChannelData: () => new Float32Array(count) }; }
    createBiquadFilter() { return { ...node(), Q: node(), frequency: node() }; }
    createGain() { return { ...node(), gain: node() }; }
  };
  runInNewContext(code, { window, document: { querySelectorAll: () => [card], createElement: element } });
  const [sound, speak, status] = card.children[0].children;
  assert.equal(sound.type, 'button');
  assert.equal(speak.attributes['aria-label'], 'Hear pronunciation of Germany');
  assert.equal(status.attributes.role, 'status');
  return { sound, speak, status, events, frames, styles, setVisible };
}

test('audio and speech are independent and only start on click', async () => {
  const voice = { lang: 'en-GB', localService: true };
  const { sound, speak, events } = setup({ audio: true, voices: [voice] });
  assert.deepEqual(events, []);
  await sound.listeners.click();
  assert.deepEqual(events, ['context', 'start']);
  speak.listeners.click();
  assert.equal(events.length, 3);
  assert.equal(events[2].text, 'Germany');
  assert.equal(events[2].voice, voice);
});

test('unsupported audio and speech give distinct accessible fallback messages', async () => {
  const { sound, speak, status, events } = setup();
  await sound.listeners.click();
  assert.match(status.textContent, /Airplane sound could not/);
  speak.listeners.click();
  assert.match(status.textContent, /Pronunciation audio is not available/);
  assert.deepEqual(events, []);
});

test('does not select a network speech voice', () => {
  const { speak, status, events } = setup({ voices: [{ lang: 'en-GB', localService: false }] });
  speak.listeners.click();
  assert.match(status.textContent, /No installed pronunciation voice/);
  assert.deepEqual(events, []);
});

test('scroll-shift runs only for desktop with motion allowed', () => {
  const desktop = setup({ motion: true });
  assert.equal(desktop.frames.length, 1);
  desktop.frames[0]();
  assert.equal(desktop.styles['--postcard-shift'], '6.00px');
  assert.equal(setup().frames.length, 0);
  assert.match(css, /@media \(min-width: 960px\) and \(hover: hover\) and \(pointer: fine\) and \(prefers-reduced-motion: no-preference\)\s*\{[\s\S]*transform: translateY/);
});

test('desktop observer only updates visible photos and coalesces frames', () => {
  const { frames, styles, setVisible } = setup({ motion: true, observe: true });
  frames.shift()();
  assert.deepEqual(styles, {});
  setVisible(true);
  setVisible(true);
  assert.equal(frames.length, 1);
  frames.shift()();
  assert.equal(styles['--postcard-shift'], '6.00px');
});
