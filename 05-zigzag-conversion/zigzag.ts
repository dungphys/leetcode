class Solution {
    public zigzag(s: string, numRows: number): string {
        if (numRows===1) {
            return s;
        }
        let zz: string[] = new Array<string>(numRows).fill("");
        for (let i = 0; i < s.length; i++) {
            let j = i%(2*numRows-2);
            if (j<numRows) {
                zz[j] += s[i];
            }
            else {
                zz[2*numRows-2-j] += s[i];
            }
        }
        return zz.join("")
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
