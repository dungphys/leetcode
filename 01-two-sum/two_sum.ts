/*_problem_
    Given an array of integers nums and an integer target, 
    return indices of the two numbers such that they add up to target.
    You may assume that each input would have exactly one solution, and you may not use the same element twice.
*/
class Solution {
    /**/
    public twoSum(nums: number[], target: number): number[] {
        let map = new Map<number, number>();
        for (let i=0;i<nums.length;i++) {
            if (map.has(target - nums[i])) {
                console.log(i, map.get(target - nums[i]));
                return [map.get(target - nums[i])!, i];
            } 
            map.set(nums[i], i);
        }
        return [];
    }
    /**/
    public twoSumBruteForce(nums: number[], target: number): number[] {
        for (let i=0;i<nums.length-1;i++) {
            for (let j=i+1; j<nums.length;j++) {
                if (nums[i] + nums[j] === target) {
                    return [i,j];
                }
            }
        }
        return [];  
    }
}

const tests: [string, number[], number, number[]][] = [
    // name, nums, target, expected
    ["basic",                 [2, 7, 11, 15],          9,  [0, 1]],
    ["not the first element", [3, 2, 4],               6,  [1, 2]],
    ["duplicate values",      [3, 3],                  6,  [0, 1]],
    ["all negative",          [-1, -2, -3, -4, -5],   -8,  [2, 4]],
    ["mixed signs",           [-3, 4, 3, 90],          0,  [0, 2]],
    ["zeros",                 [0, 4, 3, 0],            0,  [0, 3]],
    ["pair at the end",       [10, 1, 5, 20, 7],       27, [3, 4]],
    ["large values",          [1e9, -1e9, 5, 7],       0,  [0, 1]],
    ["large input",           Array.from({ length: 10000 }, (_, i) => i), 19997, [9998, 9999]],
];

let passed = 0;

const solution = new Solution();

for (const [name, nums, target, expected] of tests) {
    const result = solution.twoSum(nums, target);
    // sort a copy so that index order doesn't matter
    const ok = JSON.stringify([...result].sort((a, b) => a - b)) === JSON.stringify(expected);

    if (ok) {
        passed++;
        console.log(`PASS  ${name}`);
    } else {
        console.log(`FAIL  ${name}: expected [${expected}], got [${result}]`);
    }
}

console.log(`\n${passed}/${tests.length} passed`);