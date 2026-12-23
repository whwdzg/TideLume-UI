#!/usr/bin/env node
/**
 * TideLume UI token compiler.
 *
 * Sources are DTCG-style token groups. This compiler validates the graph, resolves
 * aliases independently per theme, and emits three build targets:
 *   - CSS custom properties (web)
 *   - resolved token manifest (docs / tests / tooling)
 *   - Compose Kotlin tokens (Android)
 *
 * Run with --check in CI to prove generated targets are in sync with the JSON.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const repoRoot = resolve(here, '..');
const tokensDir = join(repoRoot, 'tokens');
const tokensOut = join(repoRoot, 'packages', 'tokens', 'dist');
const kotlinOut = join(repoRoot, 'android', 'tidelume', 'src', 'main', 'java', 'io', 'tidelume', 'ui', 'tokens', 'TideLumeTokens.kt');

const SOURCE_FILES = {
  base: 'base.tokens.json',
  light: 'semantic.light.tokens.json',
  dark: 'semantic.dark.tokens.json',
  components: 'components.tokens.json',
};
const VALID_TYPES = new Set([
  'color', 'dimension', 'fontFamily', 'fontWeight', 'number', 'duration',
  'cubicBezier', 'shadow',
]);

function fail(message) {
  throw new Error(`TideLume tokens: ${message}`);
}

function collectTokens(file, node, basePath = [], inheritedType, out = []) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const segments = [...basePath, key];
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)) {
      fail(`${file}: token segment "${key}" must be lowercase kebab-case`);
    }
    if (value && typeof value === 'object' && !Array.isArray(value) && '$value' in value) {
      const type = value.$type ?? inheritedType;
      out.push({
        path: segments.join('.'),
        segments,
        value: value.$value,
        type,
        description: value.$description,
        extensions: value.$extensions,
        file,
      });
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      collectTokens(file, value, segments, value.$type ?? inheritedType, out);
    } else {
      fail(`${file}: "${segments.join('.')}" is not a DTCG token or group`);
    }
  }
  return out;
}

function readTokenFile(file) {
  const full = join(tokensDir, file);
  try {
    return JSON.parse(readFileSync(full, 'utf8'));
  } catch (error) {
    fail(`cannot parse ${file}: ${error.message}`);
  }
}

function assertUnique(tokens, label) {
  const seen = new Set();
  for (const token of tokens) {
    if (seen.has(token.path)) fail(`${label}: duplicate token path ${token.path}`);
    seen.add(token.path);
  }
}

function createModeResolver(baseTokens, semanticTokens, componentTokens, mode) {
  const map = new Map();
  for (const token of [...baseTokens, ...semanticTokens, ...componentTokens]) {
    if (map.has(token.path)) fail(`${mode}: token ${token.path} is declared twice`);
    map.set(token.path, token);
  }
  const cache = new Map();
  const stack = [];
  function resolvePath(path) {
    if (cache.has(path)) return cache.get(path);
    if (stack.includes(path)) fail(`${mode}: circular alias ${[...stack, path].join(' -> ')}`);
    const token = map.get(path);
    if (!token) fail(`${mode}: alias target "${path}" does not exist`);
    stack.push(path);
    let value = token.value;
    let type = token.type;
    if (typeof value === 'string') {
      const alias = /^\{([^{}]+)\}$/.exec(value);
      if (alias) {
        const target = resolvePath(alias[1]);
        if (type && type !== target.type) {
          fail(`${mode}: ${path} has type ${type} but aliases ${target.type} (${alias[1]})`);
        }
        type = type ?? target.type;
        value = target.value;
      }
    }
    if (!type) fail(`${mode}: token ${path} has no $type and is not an alias`);
    if (!VALID_TYPES.has(type)) fail(`${mode}: token ${path} uses unsupported $type "${type}"`);
    stack.pop();
    const resolved = {
      path: token.path,
      segments: token.segments,
      type,
      value,
      rawValue: token.value,
      description: token.description,
      extensions: token.extensions,
      file: token.file,
    };
    cache.set(path, resolved);
    return resolved;
  }
  const resolved = new Map();
  for (const path of map.keys()) resolved.set(path, resolvePath(path));
  return resolved;
}

function validateStructure(tokens, label) {
  for (const token of tokens) {
    if (token.value === undefined) fail(`${label}: ${token.path} has no $value`);
    if (token.type === 'color' && typeof token.value === 'string' && token.value.startsWith('{') === false) {
      if (!/^(#[0-9a-fA-F]{3,8}|rgba?\(.+\))$/.test(token.value)) {
        fail(`${label}: ${token.path} is not a valid color value (${token.value})`);
      }
    }
    if (token.type === 'dimension' && typeof token.value === 'string' && token.value.startsWith('{') === false) {
      if (!/^-?\d+(?:\.\d+)?(?:px|rem|em)$/.test(token.value)) {
        fail(`${label}: ${token.path} is not a valid dimension (${token.value})`);
      }
    }
    if (token.type === 'cubicBezier' && token.value.startsWith?.('{') === false) {
      if (!Array.isArray(token.value) || token.value.length !== 4) {
        fail(`${label}: ${token.path} must be a four-number cubicBezier`);
      }
    }
  }
}

export function compileTokens() {
  const files = {
    base: readTokenFile(SOURCE_FILES.base),
    light: readTokenFile(SOURCE_FILES.light),
    dark: readTokenFile(SOURCE_FILES.dark),
    components: readTokenFile(SOURCE_FILES.components),
  };
  const tokens = {
    base: collectTokens(SOURCE_FILES.base, files.base),
    light: collectTokens(SOURCE_FILES.light, files.light),
    dark: collectTokens(SOURCE_FILES.dark, files.dark),
    components: collectTokens(SOURCE_FILES.components, files.components),
  };
  for (const [key, list] of Object.entries(tokens)) {
    assertUnique(list, SOURCE_FILES[key]);
    validateStructure(list, SOURCE_FILES[key]);
  }
  // Semantic files must expose the same paths so both themes are complete.
  const lightPaths = new Set(tokens.light.map((t) => t.path));
  for (const token of tokens.dark) {
    if (!lightPaths.has(token.path)) fail(`dark token ${token.path} has no light counterpart`);
  }
  for (const path of lightPaths) {
    if (!tokens.dark.some((t) => t.path === path)) fail(`light token ${path} has no dark counterpart`);
  }
  const light = createModeResolver(tokens.base, tokens.light, tokens.components, 'light');
  const dark = createModeResolver(tokens.base, tokens.dark, tokens.components, 'dark');
  for (const path of light.keys()) {
    if (!dark.has(path)) fail(`theme resolver mismatch for ${path}`);
  }
  // Tokens outside colour / shadow are mode-independent.
  for (const [path, token] of light) {
    if (token.type === 'color' || token.type === 'shadow') continue;
    const other = dark.get(path);
    if (JSON.stringify(token.value) !== JSON.stringify(other.value)) {
      fail(`${path} is mode-independent by contract but differs between themes`);
    }
  }
  return { tokens, light, dark, files };
}

export function cssVarName(path) {
  return `--tl-${path.replaceAll('.', '-')}`;
}

export function cssValue(token) {
  const { type, value } = token;
  switch (type) {
    case 'fontFamily':
      if (!Array.isArray(value)) fail(`${token.path} fontFamily must be an array`);
      return value.map((name) => JSON.stringify(name)).join(', ');
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`;
    case 'shadow':
    case 'duration':
    case 'dimension':
    case 'color':
    case 'fontWeight':
    case 'number':
      return String(value);
    default:
      fail(`No CSS serializer for ${type} (${token.path})`);
  }
}

export function buildCss(compiled, version) {
  const block = (selector, map, comment) => {
    const lines = Object.entries(map).map(([path, token]) => `  ${cssVarName(path)}: ${cssValue(token)};`);
    return `${comment ? `/* ${comment} */\n` : ''}${selector} {\n  color-scheme: ${selector.includes('dark') ? 'dark' : 'light'};\n${lines.join('\n')}\n}`;
  };
  const lightVars = Object.fromEntries(compiled.light);
  const darkVars = Object.fromEntries(compiled.dark);
  const shared = '/* TideLume UI ' + version + ' · generated from tokens/*.tokens.json (DTCG) — do not edit */\n';
  const baseBlock = block(':root, [data-tl-theme="light"]', lightVars, 'Light theme (default)');
  const darkBlock = block('[data-tl-theme="dark"]', darkVars, 'Dark theme');
  const autoDarkLines = Object.entries(darkVars)
    .map(([path, token]) => `    ${cssVarName(path)}: ${cssValue(token)};`)
    .join('\n');
  const autoDark = `@media (prefers-color-scheme: dark) {\n  :root:not([data-tl-theme]) {\n    color-scheme: dark;\n${autoDarkLines}\n  }\n}`;
  return `${shared}\n${baseBlock}\n\n${darkBlock}\n\n${autoDark}\n`;
}

export function buildManifest(compiled, version) {
  const paths = [...compiled.light.keys()];
  const tokensOutList = paths.map((path) => {
    const l = compiled.light.get(path);
    const d = compiled.dark.get(path);
    return {
      path,
      type: l.type,
      cssVar: cssVarName(path),
      description: l.description ?? null,
      light: l.value,
      dark: d.value,
      themed: l.type === 'color' || l.type === 'shadow',
      source: l.file,
    };
  });
  return {
    $schema: 'https://design-tokens.github.io/community-group/format/',
    name: 'TideLume UI Tokens',
    version,
    cssPrefix: '--tl-',
    modes: ['light', 'dark'],
    sources: Object.values(SOURCE_FILES),
    tokenCount: tokensOutList.length,
    tokens: tokensOutList,
  };
}

function roundNumber(n) {
  return Number(Number(n).toFixed(4));
}

function parseColorToArgb(value) {
  const v = String(value).trim();
  let m = /^#([0-9a-fA-F]{3,8})$/.exec(v);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (h.length === 6) return ('FF' + h).toUpperCase();
    if (h.length === 8) return (h.slice(6, 8) + h.slice(0, 6)).toUpperCase();
    fail(`Unsupported hex color ${value}`);
  }
  m = /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i.exec(v);
  if (m) {
    const a = m[4] === undefined ? 1 : Number(m[4]);
    const to2 = (n) => Math.max(0, Math.min(255, Math.round(Number(n)))).toString(16).padStart(2, '0');
    return (to2(a * 255) + to2(m[1]) + to2(m[2]) + to2(m[3])).toUpperCase();
  }
  fail(`Unsupported colour for Kotlin: ${value}`);
}

function floatLiteral(n) {
  const v = roundNumber(n);
  const s = Number.isInteger(v) ? `${v}.0` : String(v);
  return `${s}f`;
}

function kotlinLeafName(segment) {
  const words = segment.split(/[^a-zA-Z0-9]+/).filter(Boolean);
  if (words.length === 0) fail(`Cannot convert ${segment} to Kotlin`);
  if (/^[0-9]/.test(words[0])) return 'v' + words.join('_');
  return words
    .map((word, index) => (index === 0 ? word[0].toLowerCase() + word.slice(1) : word[0].toUpperCase() + word.slice(1)))
    .join('');
}

function kotlinGroupName(segment) {
  const leaf = kotlinLeafName(segment);
  return leaf[0].toUpperCase() + leaf.slice(1);
}

function kotlinValue(token) {
  const { type, value, path } = token;
  switch (type) {
    case 'color':
      return { type: 'androidx.compose.ui.graphics.Color', expr: `androidx.compose.ui.graphics.Color(0x${parseColorToArgb(value)})` };
    case 'dimension': {
      const m = /^(-?\d+(?:\.\d+)?)px$/.exec(value);
      if (!m) fail(`Kotlin emitter only supports px dimensions (${path}: ${value})`);
      const n = Number(m[1]);
      const base = Number.isInteger(n) ? String(n) : floatLiteral(n);
      const num = n < 0 ? `(${base})` : base;
      if (/^font\.(size|tracking)\./.test(path)) return { type: 'androidx.compose.ui.unit.TextUnit', expr: `${num}.sp` };
      return { type: 'androidx.compose.ui.unit.Dp', expr: `${num}.dp` };
    }
    case 'duration': {
      const m = /^(\d+(?:\.\d+)?)ms$/.exec(value);
      if (!m) fail(`Kotlin emitter only supports ms durations (${path}: ${value})`);
      return { type: 'Int', expr: String(Math.round(Number(m[1]))), note: `${value}` };
    }
    case 'cubicBezier':
      return {
        type: 'androidx.compose.animation.core.CubicBezierEasing',
        expr: `androidx.compose.animation.core.CubicBezierEasing(${value.map((n) => floatLiteral(n)).join(', ')})`,
      };
    case 'fontFamily':
      return { type: 'List<String>', expr: `listOf(${value.map((v) => JSON.stringify(v)).join(', ')})` };
    case 'fontWeight':
      return { type: 'Int', expr: String(Number(value)) };
    case 'number':
      return { type: 'Float', expr: floatLiteral(Number(value)) };
    case 'shadow':
      return { type: 'String', expr: JSON.stringify(String(value)) };
    default:
      fail(`No Kotlin serializer for ${type}`);
  }
}

function buildKotlinTree(entries, objectName) {
  const root = { groups: new Map(), leaves: new Map() };
  for (const token of entries) {
    let node = root;
    for (const segment of token.segments.slice(0, -1)) {
      const name = kotlinGroupName(segment);
      if (!node.groups.has(name)) node.groups.set(name, { groups: new Map(), leaves: new Map() });
      node = node.groups.get(name);
    }
    const leafName = kotlinLeafName(token.segments.at(-1));
    if (node.leaves.has(leafName) || node.groups.has(kotlinGroupName(token.segments.at(-1)))) {
      fail(`Kotlin identifier collision for ${token.path} (${leafName})`);
    }
    node.leaves.set(leafName, token);
  }
  function emitNode(node, level) {
    const pad = '    '.repeat(level);
    const lines = [];
    const leafNames = [...node.leaves.keys()].sort((a, b) => a.localeCompare(b));
    for (const name of leafNames) {
      const token = node.leaves.get(name);
      const { type, expr, note } = kotlinValue(token);
      lines.push(`${pad}val ${name}: ${type} = ${expr}${note ? ` // ${note}` : ''}`);
    }
    const groupNames = [...node.groups.keys()].sort((a, b) => a.localeCompare(b));
    for (const name of groupNames) {
      lines.push(`${pad}object ${name} {`);
      lines.push(emitNode(node.groups.get(name), level + 1));
      lines.push(`${pad}}`);
    }
    return lines.join('\n');
  }
  return `    object ${objectName} {\n${emitNode(root, 2)}\n    }`;
}

export function buildKotlin(compiled, version) {
  const allLight = [...compiled.light.values()];
  const allDark = [...compiled.dark.values()];
  const themed = new Set(['color', 'shadow']);
  const shared = allLight.filter((t) => !themed.has(t.type));
  const lightThemed = allLight.filter((t) => themed.has(t.type));
  const darkThemed = allDark.filter((t) => themed.has(t.type));
  return [
    '// TideLume UI ' + version + ' · generated from tokens/*.tokens.json (DTCG) — do not edit.',
    '// Regenerate with: node tokens/build.mjs',
    'package io.tidelume.ui.tokens',
    '',
    'import androidx.compose.ui.unit.dp',
    'import androidx.compose.ui.unit.sp',
    '',
    '/** Platform-native face of the shared DTCG tokens. */',
    'object TideLumeTokens {',
    buildKotlinTree(lightThemed, 'Light'),
    '',
    buildKotlinTree(darkThemed, 'Dark'),
    '',
    buildKotlinTree(shared, 'Shared'),
    '}',
    '',
  ].join('\n');
}

export function buildAll() {
  const { version } = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
  const compiled = compileTokens();
  return {
    version,
    compiled,
    outputs: new Map([
      [join(tokensOut, 'tokens.css'), buildCss(compiled, version)],
      [join(tokensOut, 'manifest.json'), JSON.stringify(buildManifest(compiled, version), null, 2) + '\n'],
      [join(tokensOut, 'tokens.json'), JSON.stringify(buildManifest(compiled, version), null, 2) + '\n'],
      [kotlinOut, buildKotlin(compiled, version)],
    ]),
  };
}

function main() {
  const check = process.argv.includes('--check');
  const { version, compiled, outputs } = buildAll();
  let drift = 0;
  for (const [file, content] of outputs) {
    const current = existsSync(file) ? readFileSync(file, 'utf8') : null;
    if (check) {
      if (current !== content) {
        drift += 1;
        console.error(`OUT OF DATE: ${file}`);
      }
    } else {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
  }
  if (check) {
    if (drift > 0) {
      console.error(`TideLume tokens: ${drift} generated file(s) are out of date. Run "pnpm tokens:build".`);
      process.exit(1);
    }
    console.log(`TideLume tokens up to date (${compiled.light.size} tokens × 2 themes).`);
  } else {
    console.log(`TideLume tokens v${version}: ${compiled.light.size} tokens × 2 themes -> CSS, manifest, Kotlin.`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
