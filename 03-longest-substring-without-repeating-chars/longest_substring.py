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