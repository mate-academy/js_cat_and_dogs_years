'use strict';

describe('getHumanAge', () => {
  const { getHumanAge } = require('./getHumanAge');

  test('should be declared', () => {
    expect(getHumanAge).toBeInstanceOf(Function);
  });

  test('should return an array of two numbers', () => {
    const result = getHumanAge(0, 0);

    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(2);
  });

  test('should return [0, 0] when both ages are 0', () => {
    expect(getHumanAge(0, 0)).toEqual([0, 0]);
  });

  test('should return [0, 0] when both ages are 14', () => {
    expect(getHumanAge(14, 14)).toEqual([0, 0]);
  });

  test('should return 1 for each animal at ages 15 to 24 exclusive', () => {
    expect(getHumanAge(15, 15)).toEqual([1, 1]);
    expect(getHumanAge(22, 23.5)).toEqual([1, 1]);
  });

  test('should return 2 for each animal at age 24', () => {
    expect(getHumanAge(24, 24)).toEqual([2, 2]);
  });

  test('should return [3, 2] when both ages are 28', () => {
    expect(getHumanAge(28, 28)).toEqual([3, 2]);
  });

  test("should return [3, 3] when cat's age is 28 and dog's age is 29", () => {
    expect(getHumanAge(28, 29)).toEqual([3, 3]);
  });
});
