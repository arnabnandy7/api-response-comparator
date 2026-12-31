import { describe, expect, it } from 'vitest';
import { parseResponseJson, stringifyJson } from '@/src/lib/json';

describe('response JSON', () => {
  it('round-trips a root integer beyond the safe range as a JSON number', () => {
    const id = '18446744073709551615';
    expect(stringifyJson(parseResponseJson(id))).toBe(id);
  });

  it('preserves safe numbers, decimals, exponents and strings', () => {
    const input = '[9007199254740991,-9007199254740991,1.25,1e3,"9007199254740993"]';
    expect(parseResponseJson(input)).toEqual(JSON.parse(input));
  });
});
