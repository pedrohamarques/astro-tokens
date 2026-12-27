import { describe, expect, it } from 'vitest';

import { camelCase } from '../helpers';

describe('camelCase()', () => {
  it('returns string in camel case style', () => {
    expect(camelCase('teste')).toBe('teste');
    expect(camelCase('teste-online')).toBe('testeOnline');
    expect(camelCase('teste_online')).toBe('testeOnline');
    expect(camelCase('testeOnline')).toBe('testeOnline');
    expect(camelCase('TesteOnline')).toBe('testeOnline');
  });
});
