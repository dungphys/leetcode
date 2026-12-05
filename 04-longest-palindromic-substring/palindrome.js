"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Solution {
    lengthOfLongestSubstring(s) {
        let l, r;
        let maxLength = 1;
        let start = 0;
        if (s.length === 0) {
            return "";
        }
        for (let i = 0; i < s.length; i++) {
            // odd palindrome
            l = i;
            r = i;
            while ((l >= 0) && (r < s.length) && (s.charAt(l) === s.charAt(r))) {
                if ((r - l + 1) > maxLength) {
                    maxLength = r - l + 1;
                    start = l;
                }
                l--;
                r++;
            }
            // even palindrome
            l = i;
            r = i + 1;
            while ((l >= 0) && (r < s.length) && (s.charAt(l) === s.charAt(r))) {
                if ((r - l + 1) > maxLength) {
                    maxLength = r - l + 1;
                    start = l;
                }
                l--;
                r++;
            }
        }
        return s.substring(start, start + maxLength);
    }
}
// test case
let solution = new Solution;
let test_cases = [
    ["babad", "bab"],
    ["cbbd", "bb"],
    ["racecar", "racecar"],
    ["abccba", "abccba"],
    ["au", "a"],
    ["a", "a"],
    ["abcde", "a"],
    ["", ""],
];
let passed = 0;
for (const [s, expected] of test_cases) {
    let out = solution.lengthOfLongestSubstring(s);
    console.log("Case: " + s);
    if (out === expected) {
        passed++;
        console.log("Case passed");
    }
    else {
        console.log("Case not passed");
    }
}
console.log(`\n${passed}/${test_cases.length} passed`);
