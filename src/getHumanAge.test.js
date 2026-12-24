'use strict';

describe('getHumanAge', () => {
  const { getHumanAge } = require('./getHumanAge');

  test('should be declared', () => {
    expect(getHumanAge).toBeInstanceOf(Function);
  });

  test('should return [0, 0] for zero age', () => {
    expect(getHumanAge(0, 0)).toEqual([0, 0]);
  });

  test('should return [0, 0] for animals younger than 15', () => {
    expect(getHumanAge(14, 14)).toEqual([0, 0]);
  });

  test('should return [1, 1] when animals are 15 years old', () => {
    expect(getHumanAge(15, 15)).toEqual([1, 1]);
  });

  test('should return [1, 1] when animals are 23 years old', () => {
    expect(getHumanAge(23, 23)).toEqual([1, 1]);
  });

  test('should return [2, 2] when animals are 24 years old', () => {
    expect(getHumanAge(24, 24)).toEqual([2, 2]);
  });

  test('should return [2, 2] when animals are 27 years old', () => {
    expect(getHumanAge(27, 27)).toEqual([2, 2]);
  });

  test('should calculate cat and dog ages differently', () => {
    expect(getHumanAge(28, 28)).toEqual([3, 2]);
  });

  test('should correctly convert large ages', () => {
    expect(getHumanAge(100, 100)).toEqual([21, 17]);
  });
});
