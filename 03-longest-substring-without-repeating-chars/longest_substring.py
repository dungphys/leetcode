class Solution:
    def longest_substring(self, s: str) -> int:
        # return length of the longest substring without repeating characters
        max_len = 1
        start = 0
        char_index = dict()
        for i, char in enumerate(s):
            if char in char_index and char_index[char] >= start:
                start = char_index[char] + 1
            char_index[char] = i
            max_len = max(max_len, i - start + 1)  
        return max_len if s else 0
    
if __name__ == "__main__":
    solution = Solution()
    test_cases = [
        ("abcabcbb", 3),
        ("bbbbb", 1),
        ("pwwkew", 3),
        ("", 0),
        (" ", 1),
        ("au", 2),
        ("dvdf", 3)
    ]
    for s, expected in test_cases:
        result = solution.longest_substring(s)
        assert result == expected, f"Test failed for input: {s}. Expected: {expected}, Got: {result}"
    print("All tests passed.")