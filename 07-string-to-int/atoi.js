"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function myAtoi(str) {
    let i = 0;
    let sign = 1;
    let result = 0;
    // Skip leading whitespaces
    while (i < str.length && str[i] === ' ') {
        i++;
    }
    // Check for sign
    if (i < str.length && (str[i] === '+' || str[i] === '-')) {
        sign = str[i] === '-' ? -1 : 1;
        i++;
    }
    // Convert digits to integer
    while (i < str.length && str[i] >= '0' && str[i] <= '9') {
        const digit = str.charCodeAt(i) - '0'.charCodeAt(0);
        result = result * 10 + digit;
        i++;
    }
    return result * sign;
}
let res = myAtoi("   -42"); // Example usage
console.log(res); // Output: -42
