const assert = require('assert');
const add = require('./math');

assert.strictEqual(add(2, 3), 5);
console.log('Test passed: 2 + 3 = 5');
