import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buildAll, compileTokens } from './build.mjs';

const compiled = compileTokens();
const light = compiled.light;
const dark = compiled.dark;

function rgba(value) {
  const raw = String(value).replace('#', '');
  if (raw.length === 6) return { r: 0, g: 0, b: 0, a: 1, rgb: raw };
  if (raw.length === 8) return { r: 0, g: 0, b: 0, a: parseInt(raw.slice(6, 8), 16) / 255, rgb: raw.slice(0, 6) };
  throw new Error(`Unexpected test colour ${value}`);
}
function channels(hex) {
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
function luminance(hex) {
  const lin = channels(hex).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return lin[0] * 0.2126 + lin[1] * 0.7152 + lin[2] * 0.0722;
}
function overlap(fg, bg) {
  const top = rgba(fg);
  const s = channels(top.rgb);
  const b = channels(bg.replace('#', '').slice(0, 6));
  return '#' + s.map((v, i) => Math.round(v * top.a + b[i] * (1 - top.a)).toString(16).padStart(2, '0')).join('');
}
function contrast(a, b) {
  const la = luminance(a.includes('#') ? a.replace('#', '').slice(0, 6) : a);
  const lb = luminance(b.includes('#') ? b.replace('#', '').slice(0, 6) : b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

test('token graph resolves every alias in both modes', () => {
  assert.equal(light.size, dark.size);
  assert.equal(light.size, 333);
  for (const [path, token] of light) {
    assert.ok(!String(token.value).includes('{'), `${path} still has an unresolved alias`);
    assert.ok(dark.has(path), `${path} missing from dark`);
    assert.equal(token.type, dark.get(path).type);
  }
});

test('only colour and shadow tokens are allowed to differ by theme', () => {
  for (const [path, token] of light) {
    if (token.type === 'color' || token.type === 'shadow') continue;
    assert.deepEqual(token.value, dark.get(path).value, `${path} should be mode-independent`);
  }
});

test('generated CSS, manifest and Kotlin are in sync with source JSON', () => {
  const { outputs } = buildAll();
  for (const [file, content] of outputs) {
    assert.equal(readFileSync(file, 'utf8'), content, `${file} is stale; run pnpm tokens:build`);
  }
});

test('CSS variables are unique and stable', () => {
  const names = [...light.values()].map((t) => `--tl-${t.path.replaceAll('.', '-')}`);
  assert.equal(new Set(names).size, names.length);
  assert.ok(names.includes('--tl-color-text-primary'));
  assert.ok(names.includes('--tl-blur-glass-md'));
  assert.ok(names.includes('--tl-component-button-height-md'));
});

test('glass is tinted Gaussian material with opaque fallback, never clear glass', () => {
  for (const mode of [light, dark]) {
    const fill = rgba(mode.get('color.glass.fill').value);
    const strong = rgba(mode.get('color.glass.strong').value);
    const fallback = rgba(mode.get('color.glass.fallback').value);
    assert.ok(fill.a >= 0.78 && fill.a <= 0.88, `fill alpha ${fill.a}`);
    assert.ok(strong.a >= 0.9 && strong.a < 1, 'strong glass keeps a blurred layer');
    assert.equal(fallback.a, 1, 'fallback must be opaque');
    assert.ok(Number(mode.get('blur.glass.md').value.replace('px', '')) >= 20);
    assert.ok(Number(mode.get('effect.glass.saturation').value) >= 1.2);
  }
});

test('key text pairs meet WCAG AA in both modes', () => {
  for (const [name, mode] of [['light', light], ['dark', dark]]) {
    const canvas = mode.get('color.bg.canvas').value;
    const surface = mode.get('color.surface.default').value;
    for (const role of ['primary', 'secondary', 'tertiary', 'link']) {
      const value = mode.get(`color.text.${role}`).value;
      assert.ok(contrast(value, canvas) >= 4.5, `${name} text.${role} on canvas`);
      assert.ok(contrast(value, surface) >= 4.5, `${name} text.${role} on surface`);
    }
    for (const variant of ['accent', 'lume', 'danger']) {
      const fg = mode.get(`color.action.${variant}.fg`).value;
      const bg = mode.get(`color.action.${variant}.bg`).value;
      assert.ok(contrast(fg, overlap(bg, canvas)) >= 4.5, `${name} action.${variant}`);
    }
    for (const tone of ['success', 'warning', 'danger', 'info']) {
      const fg = mode.get(`color.status.${tone}-text`).value;
      const soft = mode.get(`color.status.${tone}-soft`).value;
      assert.ok(contrast(fg, soft) >= 4.5, `${name} status.${tone}`);
    }
  }
});

test('focus and motion foundations are present', () => {
  assert.equal(light.get('focus.width').value, '2px');
  assert.equal(light.get('focus.offset').value, '2px');
  assert.equal(light.get('motion.duration.fast').value, '140ms');
  assert.ok(Array.isArray(light.get('motion.easing.standard').value));
  assert.equal(light.get('motion.easing.standard').value.length, 4);
});
