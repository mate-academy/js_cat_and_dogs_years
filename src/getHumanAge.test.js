'use strict';

describe('getHumanAge', () => {
  const { getHumanAge } = require('./getHumanAge');

  test('should be declared', () => {
    expect(getHumanAge).toBeInstanceOf(Function);
  });

  test('should return an array of two numbers', () => {
    const result = getHumanAge(10, 10);

    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(2);
  });

  test('should return [0, 0] for zero ages', () => {
    expect(getHumanAge(0, 0)).toEqual([0, 0]);
  });

  test('should return [0, 0] before the first 15 years pass', () => {
    expect(getHumanAge(1, 1)).toEqual([0, 0]);
    expect(getHumanAge(14, 14)).toEqual([0, 0]);
  });

  test('should return [1, 1] for the first 15 years', () => {
    expect(getHumanAge(15, 15)).toEqual([1, 1]);
  });

  test('should return [1, 1] before the next 9 years pass', () => {
    expect(getHumanAge(16, 16)).toEqual([1, 1]);
    expect(getHumanAge(23, 23)).toEqual([1, 1]);
  });

  test('should return [2, 2] after 15 + 9 years', () => {
    expect(getHumanAge(24, 24)).toEqual([2, 2]);
    expect(getHumanAge(27, 27)).toEqual([2, 2]);
  });

  test('should add 1 cat year every 4 years after 24', () => {
    expect(getHumanAge(28, 0)[0]).toBe(3);
    expect(getHumanAge(31, 0)[0]).toBe(3);
    expect(getHumanAge(32, 0)[0]).toBe(4);
  });

  test('should add 1 dog year every 5 years after 24', () => {
    expect(getHumanAge(0, 28)[1]).toBe(2);
    expect(getHumanAge(0, 29)[1]).toBe(3);
    expect(getHumanAge(0, 33)[1]).toBe(3);
    expect(getHumanAge(0, 34)[1]).toBe(4);
  });

  test('should convert cat and dog ages independently', () => {
    expect(getHumanAge(28, 28)).toEqual([3, 2]);
    expect(getHumanAge(15, 0)).toEqual([1, 0]);
    expect(getHumanAge(0, 15)).toEqual([0, 1]);
  });

  test('should work for big ages', () => {
    expect(getHumanAge(100, 100)).toEqual([21, 17]);
  });
});
