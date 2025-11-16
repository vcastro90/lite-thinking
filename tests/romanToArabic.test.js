const { test, expect } = require('@playwright/test');
const { convertNumber } = require('../src/RomanToArabic');

test.describe('Romano a Arabigo', () => {
  test('III = 3', () => {
    expect(convertNumber("III")).toBe(3);    
  });
  test('x = 3', () => {
    expect(convertNumber("x")).not.toBe(3);    
  });
    test('IV = 4', () => {
    expect(convertNumber("IV")).toBe(4);    
  });
    test('IX = 9', () => {
    expect(convertNumber("IX")).toBe(9);    
  });
    test('LVIII = 58', () => {
    expect(convertNumber("LVIII")).toBe(58);    
  });
    test('MCMXCIV = 1994', () => {
    expect(convertNumber("MCMXCIV")).toBe(1994);    
  });
    test('mmmcmxcix = 3999', () => {
    expect(convertNumber("mmmcmxcix")).toBe(3999);    
  });   
});