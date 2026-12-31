// The reviver's source retains the original digits even after Number rounding.
export function parseResponseJson(text: string): unknown {
  return JSON.parse(text, (_key, value: unknown, context?: { source?: string }) => {
    if (typeof value !== 'number' || Number.isSafeInteger(value)) {
      return value;
    }

    const source = context?.source;
    return source && /^-?\d+$/.test(source) ? BigInt(source) : value;
  });
}

export function stringifyJson(value: unknown, space?: number): string {
  const json = JSON as JSON & { rawJSON: (text: string) => unknown };
  return JSON.stringify(
    value,
    (_key, item: unknown) => typeof item === 'bigint' ? json.rawJSON(item.toString()) : item,
    space,
  );
}
