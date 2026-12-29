import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type Node = Record<string, unknown>;

const isObject = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isDimension = (value: unknown) => typeof value === 'string' && /^-?\d+(\.\d+)?(px|rem)$/.test(value);
const isColor = (value: unknown) => typeof value === 'string' && /^(#[0-9a-f]{6}|rgba?\([\d\s.,]+\))$/i.test(value);

const isReference = (value: unknown) => typeof value === 'string' && /^\{[\w.]+\}$/.test(value);

const VALIDATORS: Record<string, (value: unknown) => boolean> = {
  typography: (value) =>
    isObject(value) &&
    ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing'].every((name) => isReference(value[name])),
  color: isColor,
  dimension: isDimension,
  number: (value) => typeof value === 'number',
  gradient: (value) =>
    Array.isArray(value) &&
    value.length >= 2 &&
    value.every(
      (stop) => isObject(stop) && (isColor(stop.color) || isReference(stop.color)) && typeof stop.position === 'number'
    ),
  duration: (value) => typeof value === 'string' && /^\d+ms$/.test(value),
  // The x values are a point in time, so they stay between 0 and 1.
  cubicBezier: (value) =>
    Array.isArray(value) &&
    value.length === 4 &&
    value.every((point) => typeof point === 'number') &&
    [value[0], value[2]].every((x) => x >= 0 && x <= 1),
  fontFamily: (value) => typeof value === 'string' && value.length > 0,
  fontWeight: (value) => Number.isInteger(value) && (value as number) >= 1 && (value as number) <= 1000,
  shadow: (value) =>
    isObject(value) &&
    isColor(value.color) &&
    ['offsetX', 'offsetY', 'blur', 'spread'].every((key) => isDimension(value[key])),
};

function findErrors(node: Node, path: string, inheritedType?: string): string[] {
  const type = (node.$type as string | undefined) ?? inheritedType;

  if ('$value' in node) {
    const unknown = Object.keys(node).filter(
      (key) => !['$value', '$type', '$description', '$extensions'].includes(key)
    );
    if (unknown.length) return [`${path}: unexpected ${unknown.join(', ')}`];
    if (!type || !VALIDATORS[type]) return [`${path}: missing or unsupported $type`];
    return isReference(node.$value) || VALIDATORS[type](node.$value) ? [] : [`${path}: invalid ${type} value`];
  }

  return Object.entries(node).flatMap(([key, child]) => {
    if (key === '$type' || key === '$description') return [];
    if (key.startsWith('$') || /[{}.]/.test(key)) return [`${path}.${key}: invalid name`];
    return isObject(child) ? findErrors(child, `${path}.${key}`, type) : [`${path}.${key}: not a token or group`];
  });
}

const directory = join(__dirname, '../../tokens');
const files = readdirSync(directory, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.json'));

describe('token source', () => {
  it('has token files', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)('%s follows the token format', (file) => {
    const tree = JSON.parse(readFileSync(join(directory, file), 'utf8'));
    expect(findErrors(tree, file)).toEqual([]);
  });
});
