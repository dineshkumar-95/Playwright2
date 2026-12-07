import { readFile } from 'node:fs/promises';
import { isAbsolute, resolve } from 'node:path';

export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

type ConcretePath = Array<string | number>;

function toJsonValue(value: unknown, name = 'JSON value'): JsonValue {
  if (
    value === null ||
    typeof value === 'boolean' ||
    typeof value === 'number' ||
    typeof value === 'string' ||
    Array.isArray(value) ||
    typeof value === 'object'
  ) {
    return value as JsonValue;
  }

  throw new TypeError(`${name} contains an unsupported value: ${typeof value}`);
}

function parsePath(path: string): string[] {
  const normalized = path.trim().replace(/^\$\.?/, '');
  if (!normalized) {
    return [];
  }

  return normalized
    .replace(/\[([^\]]+)\]/g, '.$1')
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
}

function matchWildcardPattern(
  pattern: string[],
  patternIndex: number,
  concretePath: ConcretePath,
  concreteIndex: number,
): boolean {
  if (patternIndex === pattern.length) {
    return concreteIndex === concretePath.length;
  }

  const token = pattern[patternIndex];

  if (token === '***') {
    if (matchWildcardPattern(pattern, patternIndex + 1, concretePath, concreteIndex)) {
      return true;
    }

    return concreteIndex < concretePath.length &&
      matchWildcardPattern(pattern, patternIndex, concretePath, concreteIndex + 1);
  }

  if (concreteIndex >= concretePath.length) {
    return false;
  }

  const concreteToken = String(concretePath[concreteIndex]);
  if (token === '*' || token === concreteToken) {
    return matchWildcardPattern(
      pattern,
      patternIndex + 1,
      concretePath,
      concreteIndex + 1,
    );
  }

  return false;
}

export function isIgnoredPath(
  concretePath: ConcretePath,
  ignoredFields: readonly string[],
): boolean {
  return ignoredFields.some((path) =>
    matchWildcardPattern(parsePath(path), 0, concretePath, 0));
}

function formatPath(path: ConcretePath): string {
  return path.reduce<string>((result, part) => {
    if (typeof part === 'number') {
      return `${result}[${part}]`;
    }
    return result ? `${result}.${part}` : part;
  }, '');
}

function compareJsonValues(
  actual: JsonValue,
  expected: JsonValue,
  ignoredFields: readonly string[],
  path: ConcretePath,
  differences: string[],
): void {
  const actualType = Array.isArray(actual)
    ? 'array'
    : actual === null
      ? 'null'
      : typeof actual;
  const expectedType = Array.isArray(expected)
    ? 'array'
    : expected === null
      ? 'null'
      : typeof expected;

  if (actualType !== expectedType) {
    differences.push(
      `${formatPath(path) || '$'}: expected type ${expectedType}, received ${actualType}`,
    );
    return;
  }

  if (Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) {
      differences.push(
        `${formatPath(path) || '$'}: expected array length ${expected.length}, received ${actual.length}`,
      );
    }

    const matchedActual = new Set<number>();
    const matchedExpected = new Set<number>();

    for (let expectedIndex = 0; expectedIndex < expected.length; expectedIndex += 1) {
      const expectedValue = expected[expectedIndex];
      let matchingActualIndex = -1;

      for (let actualIndex = 0; actualIndex < actual.length; actualIndex += 1) {
        if (matchedActual.has(actualIndex)) {
          continue;
        }

        const candidateDifferences: string[] = [];
        compareJsonValues(
          actual[actualIndex],
          expectedValue,
          ignoredFields,
          [...path, actualIndex],
          candidateDifferences,
        );

        if (candidateDifferences.length === 0) {
          matchingActualIndex = actualIndex;
          break;
        }
      }

      if (matchingActualIndex >= 0) {
        matchedActual.add(matchingActualIndex);
        matchedExpected.add(expectedIndex);
      }
    }

    for (let expectedIndex = 0; expectedIndex < expected.length; expectedIndex += 1) {
      if (matchedExpected.has(expectedIndex)) {
        continue;
      }

      const candidateResults = actual
        .map((actualValue, actualIndex) => {
          if (matchedActual.has(actualIndex)) {
            return null;
          }

          const candidateDifferences: string[] = [];
          compareJsonValues(
            actualValue,
            expected[expectedIndex],
            ignoredFields,
            [...path, actualIndex],
            candidateDifferences,
          );
          return { actualIndex, candidateDifferences };
        })
        .filter((result): result is {
          actualIndex: number;
          candidateDifferences: string[];
        } => result !== null);

      if (candidateResults.length === 0) {
        differences.push(
          `${formatPath([...path, expectedIndex])}: expected array element is missing`,
        );
      } else {
        const closest = candidateResults.reduce((best, candidate) =>
          candidate.candidateDifferences.length < best.candidateDifferences.length
            ? candidate
            : best,
        );
        matchedActual.add(closest.actualIndex);
        differences.push(...closest.candidateDifferences);
      }
    }

    if (actual.length > expected.length) {
      for (let actualIndex = 0; actualIndex < actual.length; actualIndex += 1) {
        if (!matchedActual.has(actualIndex)) {
          differences.push(
            `${formatPath([...path, actualIndex])}: unexpected array element`,
          );
        }
      }
    }
    return;
  }

  if (
    actual !== null &&
    expected !== null &&
    typeof actual === 'object' &&
    typeof expected === 'object'
  ) {
    const actualObject = actual as Record<string, JsonValue>;
    const expectedObject = expected as Record<string, JsonValue>;
    const actualKeys = Object.keys(actualObject);
    const expectedKeys = Object.keys(expectedObject);

    for (const key of expectedKeys) {
      const childPath = [...path, key];
      if (isIgnoredPath(childPath, ignoredFields)) {
        continue;
      }

      if (!Object.prototype.hasOwnProperty.call(actualObject, key)) {
        differences.push(`${formatPath(childPath)}: field is missing from the API response, but it exists in the expected JSON`,);
      } else {
        compareJsonValues(
          actualObject[key],
          expectedObject[key],
          ignoredFields,
          childPath,
          differences,
        );
      }
    }

    for (const key of actualKeys) {
      const childPath = [...path, key];
      if (
        !Object.prototype.hasOwnProperty.call(expectedObject, key) &&
        !isIgnoredPath(childPath, ignoredFields)
      ) {
        differences.push(`${formatPath(childPath)}: extra field received in the API response, but it is not present in the expected JSON; actual value: ${JSON.stringify(actualObject[key])}`,);
      }
    }
    return;
  }

  if (actual !== expected && !isIgnoredPath(path, ignoredFields)) {
    differences.push(
      `${formatPath(path) || '$'}: expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`,
    );
  }
}

export function compareJson(
  actualJson: unknown,
  expectedJson: unknown,
  ignoredFields: readonly string[] = [],
): string[] {
  const actual = toJsonValue(actualJson, 'Actual JSON');
  const expected = toJsonValue(expectedJson, 'Expected JSON');
  const differences: string[] = [];

  compareJsonValues(actual, expected, ignoredFields, [], differences);
  return differences;
}

export function verifyJson(
  actualJson: unknown,
  expectedJson: unknown,
  ignoredFields: readonly string[] = [],
): void {
  const differences = compareJson(actualJson, expectedJson, ignoredFields);
  if (differences.length > 0) {
    throw new Error(`JSON comparison failed:\n${differences.join('\n')}`);
  }
}

export async function verifyJsonFile(
  actualJson: unknown,
  expectedJsonFilePath: string,
  ignoredFields: readonly string[] = [],
): Promise<void> {
  const expectedJson = await readJsonFile(expectedJsonFilePath);
  verifyJson(actualJson, expectedJson, ignoredFields);
}

export function resolveJsonFilePath(expectedJsonFilePath: string): string {
  if (!expectedJsonFilePath.trim()) {
    throw new Error('Expected JSON file path cannot be empty');
  }

  return isAbsolute(expectedJsonFilePath)
    ? expectedJsonFilePath
    : resolve(process.cwd(), expectedJsonFilePath);
}

export async function readJsonFile(
  expectedJsonFilePath: string,
): Promise<JsonValue> {
  const resolvedPath = resolveJsonFilePath(expectedJsonFilePath);
  let jsonText: string;

  try {
    jsonText = await readFile(resolvedPath, 'utf8');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Expected JSON file not found or unreadable: ${resolvedPath}. ${message}`,
    );
  }

  try {
    return JSON.parse(jsonText) as JsonValue;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Invalid JSON in expected file: ${resolvedPath}. ${message}`,
    );
  }
}
