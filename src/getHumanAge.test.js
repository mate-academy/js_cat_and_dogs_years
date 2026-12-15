'use strict';

describe('getHumanAge', () => {
  const { getHumanAge } = require('./getHumanAge');

  test('should be declared', () => {
    expect(getHumanAge).toBeInstanceOf(Function);
  });

  test('should return [0,0] from ages from 0 to 14', () => {
    expect(getHumanAge(0, 0)).toEqual([0, 0]);
    expect(getHumanAge(14, 14)).toEqual([0, 0]);
  });

  test('should return [1,1] for ages 15 or less than 24', () => {
    expect(getHumanAge(15, 15)).toEqual([1, 1]);
    expect(getHumanAge(23, 23)).toEqual([1, 1]);
  });

  test('should return [2,2] when ages are between 24 and 27', () => {
    expect(getHumanAge(24, 24)).toEqual([2, 2]);
    expect(getHumanAge(27, 27)).toEqual([2, 2]);
  });

  test('should increment after 24 by 4 for cat and 5 for dog', () => {
    expect(getHumanAge(28, 28)).toEqual([3, 2]);
    expect(getHumanAge(29, 29)).toEqual([3, 3]);
    expect(getHumanAge(33, 34)).toEqual([4, 4]);
  });

  test('should handle large ages and independent cat and dog ages', () => {
    expect(getHumanAge(100, 100)).toEqual([21, 17]);
    expect(getHumanAge(15, 25)).toEqual([1, 2]);
    expect(getHumanAge(28, 14)).toEqual([3, 0]);
  });
});
