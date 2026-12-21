'use strict';

describe('getHumanAge', () => {
  const { getHumanAge } = require('./getHumanAge');

  test('should be declared', () => {
    expect(getHumanAge).toBeInstanceOf(Function);
  });

  test('should return 0 human years before 15 animal years', () => {
    expect(getHumanAge(0, 0)).toEqual([0, 0]);
    expect(getHumanAge(14, 14)).toEqual([0, 0]);
  });

  test('should give the first human year at 15', () => {
    expect(getHumanAge(15, 15)).toEqual([1, 1]);
    expect(getHumanAge(23, 23)).toEqual([1, 1]);
  });

  test('should give the second human year after 9 more years', () => {
    expect(getHumanAge(24, 24)).toEqual([2, 2]);
    expect(getHumanAge(27, 27)).toEqual([2, 2]);
  });

  test('should add a cat year every 4 years after 24', () => {
    expect(getHumanAge(28, 28)).toEqual([3, 2]);
    expect(getHumanAge(28, 0)).toEqual([3, 0]);
    expect(getHumanAge(31, 0)).toEqual([3, 0]);
    expect(getHumanAge(32, 0)).toEqual([4, 0]);
  });

  test('should add a dog year every 5 years after 24', () => {
    expect(getHumanAge(0, 28)).toEqual([0, 2]);
    expect(getHumanAge(0, 29)).toEqual([0, 3]);
    expect(getHumanAge(0, 33)).toEqual([0, 3]);
    expect(getHumanAge(0, 34)).toEqual([0, 4]);
  });

  test('should convert large ages', () => {
    expect(getHumanAge(100, 100)).toEqual([21, 17]);
  });
});
