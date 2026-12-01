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
        pair = dict()
        for n in range(len(nums)):
            if pair.get(target - nums[n]) is not None:
                return [pair.get(target-nums[n]), n] 
            pair[nums[n]] = n
        return None


if __name__ == "__main__":
    sol = Solution()
    tests = [
        # name, nums, target, expected
        ("basic",                 [2, 7, 11, 15],       9,     [0, 1]),
        ("not the first element", [3, 2, 4],            6,     [1, 2]),
        ("duplicate values",      [3, 3],               6,     [0, 1]),
        ("dup + one more",        [3, 2, 3],            6,     [0, 2]),
        ("all negative",          [-1, -2, -3, -4, -5], -8,    [2, 4]),
        ("mixed signs",           [-3, 4, 3, 90],       0,     [0, 2]),
        ("zeros",                 [0, 4, 3, 0],         0,     [0, 3]),
        ("pair at the end",       [10, 1, 5, 20, 7],    27,    [3, 4]),
        ("large values",          [10**9, -10**9, 5, 7], 0,    [0, 1]),
        ("no self-pairing",       [3, 5],               6,     []),
        ("no solution",           [1, 2, 3],            100,   []),
        ("single element",        [5],                  10,    []),
        ("empty array",           [],                   0,     []),
        ("large input",           list(range(10000)),   19997, [9998, 9999]),
    ]

    passed = 0

    for name, nums, target, expected in tests:
        result = sol.two_sum(nums, target)
        print(result)
    # "or []" lets a None return count as no solution
        ok = sorted(result or []) == expected

        if ok:
            passed += 1
            print(f"PASS  {name}")
        else:
            print(f"FAIL  {name}: expected {expected}, got {result}")

    print(f"\n{passed}/{len(tests)} passed")