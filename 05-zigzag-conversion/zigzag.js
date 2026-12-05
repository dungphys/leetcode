"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Solution {
    zigzag(s, numRows) {
        if (numRows === 1) {
            return s;
        }
        let zz = new Array(numRows).fill("");
        for (let i = 0; i < s.length; i++) {
            let j = i % (2 * numRows - 2);
            if (j < numRows) {
                zz[j] += s[i];
            }
            else {
                zz[2 * numRows - 2 - j] += s[i];
            }
        }
        return zz.join("");
    }
}
let solution = new Solution();
// test cases
console.log(solution.zigzag("PAYPALISHIRING", 3) === "PAHNAPLSIIGYIR");
console.log(solution.zigzag("PAYPALISHIRING", 4) === "PINALSIGYAHRPI");
console.log(solution.zigzag("A", 1) === "A");
console.log(solution.zigzag("AB", 1) === "AB");
console.log(solution.zigzag("AB", 2) === "AB");
console.log(solution.zigzag("ABC", 2) === "ACB");
console.log(solution.zigzag("ABCDE", 4) === "ABCED");
