"""_problem_
    Given an array of integers nums and an integer target, 
    return indices of the two numbers such that they add up to target.
    You may assume that each input would have exactly one solution, and you may not use the same element twice.
"""
class Solution:
    #
    def two_sum_br(self, nums, target):
        # brut-force solution O(n^2)
        for i in range(len(nums)-1):
            for j in range(i+1, len(nums)):
                if (nums[i]+nums[j]) == target:
                    return [i,j]
        return None

    def two_sum(self, nums, target):
        # better solution O(n)
        pair = {
            target - nums[i]: i  for i in range(len(nums))
        }
        index = []
        for n in nums:
            if pair.get(n) is not None:
                index.append(pair.get(n))
        return index


if __name__ == "__main__":
    nums = [2, 7, 11, 15]
    target = 9
    sol = Solution()
    print(sol.two_sum_br(nums, target))
    print(sol.two_sum(nums, target))