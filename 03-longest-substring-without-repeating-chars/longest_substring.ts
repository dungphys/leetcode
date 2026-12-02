class Solution {
    public longestSubstring(s: string): number {
        let max_len: number=1;
        let start: number=0;
        let char_index = new Map<string, number>();
        for (let i=0;i<s.length;i++) {
            if ((char_index.has(s[i])) && (char_index.get(s[i])! >= start)) {
                start = char_index.get(s[i])! + 1;
            }
            char_index.set(s[i], i);
            max_len = (max_len > (i-start+1)) ? max_len:(i-start+1);
        } 
        max_len = (s.length > 0) ? max_len:0;
        return max_len;
    }
}

// test cases
const solution = new Solution();
let test_cases: [string, number][] = [
    ["abcabcbb", 3],
    ["bbbbb", 1],
    ["pwwkew", 3],
    ["", 0],
    [" ", 1],
    ["au", 2],
    ["dvdf", 3],
    ["anviaj", 5],
];
let passed = 0;
for (const [s, expected] of test_cases) {
    let result = solution.longestSubstring(s);
    if (result === expected) {
        passed++;
        console.log(`PASS  ${s}`);
    } else {
        console.log(`FAIL  ${s}: expected ${expected}, got ${result}`);
    }
}
console.log(`\n${passed}/${test_cases.length} passed`);    