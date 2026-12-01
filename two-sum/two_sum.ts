/*_problem_
    Given an array of integers nums and an integer target, 
    return indices of the two numbers such that they add up to target.
    You may assume that each input would have exactly one solution, and you may not use the same element twice.
*/
class Solution {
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
    /**/
    public twoSum(nums: number[], target: number): number[] {
        let map = new Map<number, number>();
        for (let i=0;i<nums.length;i++) { 
            map.set(nums[i], i);
        }
        let idex: number[] = [];
        for (let i=0;i<nums.length;i++) {
            if (map.has(target - nums[i])) 
            {
                idex.push(i);
            }
        }
        return idex;
    }
}

let solution = new Solution();
console.log(solution.twoSum([2,7,11,15], 9)); // Output: [0,1]
console.log(solution.twoSumBruteForce([2,7,11,15], 9)); // Output: [0,1]