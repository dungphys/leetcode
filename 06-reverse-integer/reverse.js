"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function reverse(x) {
    const maxDigits = Array.from(String(2 ** 31 - 1), Number);
    const xdigits = Array.from(String(Math.abs(x)), Number);
    let isNegative = x < 0;
    while (xdigits.length < maxDigits.length) {
        xdigits.push(0);
    }
    xdigits.reverse();
    for (let i = 0; i < maxDigits.length; i++) {
        if (xdigits[i] > maxDigits[i]) {
            return 0;
        }
        else if (xdigits[i] < maxDigits[i]) {
            break;
        }
    }
    return isNegative ? -parseInt(xdigits.join('')) : parseInt(xdigits.join(''));
}
// test cases
console.log(reverse(123)); // 321
console.log(reverse(-123)); // -321
console.log(reverse(120)); // 21
console.log(reverse(0)); // 0
console.log(reverse(1534236469)); // 0 (overflow case)
