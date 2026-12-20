import { isDeepStrictEqual } from 'node:util';

function strictAt<T extends {}>(array: readonly T[], index: number) {
  if (index < -array.length || index >= array.length) {
    throw RangeError(`index is out of range\nlength: ${array.length}, index: ${index}`);
  }

  const val = array.at(index);

  if (val == null) {
    throw TypeError(`Value is undefined\nlength: ${array.length}, index: ${index}`);
  }

  return val;
}

function getCodePoints(str: string) {
  // oxlint-disable-next-line
  return [...str].map((s) => {
    const point = s.codePointAt(0);
    if (point == null) {
      throw TypeError('code point is undefined');
    }
    return point;
  });
}

function removeDoubling<T extends {}>(arr: readonly T[]) {
  const result: T[] = [];

  a: for (let r = 0; r < arr.length; ++r) {
    for (let l = 0; l < r; ++l) {
      if (isDeepStrictEqual(arr[l], arr[r])) {
        // console.log('equal value detected!:', arr[l], arr[r]);
        continue a;
      }
    }

    result.push(strictAt(arr, r));
  }

  return result;
}

function replacer(key: string, value: unknown): unknown {
  if (
    Array.isArray(value) &&
    value.length === 0 &&
    key !== 'name' &&
    key !== 'kanji' &&
    key !== 'desc' &&
    key !== 'creator'
  ) {
    return;
  }

  return value;
}

async function getId(content: unknown) {
  const json = JSON.stringify(content, replacer);
  const encoded = Buffer.from(json, 'utf-8');
  const hash = await crypto.subtle.digest('SHA-1', encoded);
  return Buffer.from(hash).toString('base64url');
}

export { getId, removeDoubling, getCodePoints, strictAt, replacer };
