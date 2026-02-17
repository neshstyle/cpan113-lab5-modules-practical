import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';

// Part 4 tests
console.log('Add: ', add(5, 3));
console.log('Subtract: ', subtract(10, 4));
console.log('Uppercase: ', toUpperCase('hello'));
console.log('Lowercase: ', toLowerCase('HELLO'));

// Part 5 test (default export)
console.log('Multiply: ', multiply(4, 5));

// Part 6 tests
console.log('Max: ', findMax([1, 2, 3, 4, 5]));
console.log('Reversed: ', reverseArray([1, 2, 3]));

// Part 7 test
addAndLogUpper(10, 20);

// Part 8 Final Challenge
const nums = [7, 12, 3, 9];
const maxNum = findMax(nums);
const multiplied = multiply(maxNum, 3);
const finalResult = toUpperCase(multiplied.toString());

console.log('Final Challenge Result: ', finalResult);
