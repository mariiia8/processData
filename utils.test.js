const { processData } = require('./utils');

describe('processData function', () => {
  test('should return status "pass" when score >= 50', () => {
    const input = { name: 'John', score: 75 };
    const result = processData(input);
    expect(result.status).toBe('pass');
    expect(result).toEqual({ name: 'John', score: 75, status: 'pass' });
  });

  test('should return status "fail" when score < 50', () => {
    const input = { name: 'Jane', score: 45 };
    const result = processData(input);
    expect(result.status).toBe('fail');
    expect(result).toEqual({ name: 'Jane', score: 45, status: 'fail' });
  });

  test('should throw error when name is not a string', () => {
    const input = { name: 123, score: 80 };
    expect(() => processData(input)).toThrow('Name must be a string');
  });

  test('should return object with exactly 3 properties', () => {
    const input = { name: 'Bob', score: 60 };
    const result = processData(input);
    
    expect(Object.keys(result)).toHaveLength(3);
    
    expect(result).toHaveProperty('name');
    expect(result).toHaveProperty('score');
    expect(result).toHaveProperty('status');
  });
});