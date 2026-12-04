class Solution:
    def longest_palindrome(self, s: str) -> str:
        if not s:
            return ""
        start = 0
        max_len = 1
        for i in range(len(s)):
            # Check for odd-length palindromes
            l, r = i, i
            while l >= 0 and r < len(s) and s[l] == s[r]:
                if r - l + 1 > max_len:
                    max_len = r - l + 1
                    start = l
                l -= 1
                r += 1
            # Check for even-length palindromes
            l, r = i, i + 1
            while l >= 0 and r < len(s) and s[l] == s[r]:
                if r - l + 1 > max_len:
                    max_len = r - l + 1
                    start = l
                l -= 1
                r += 1
        return s[start:start + max_len]
    
if __name__ == "__main__":
    solution = Solution()
    test_cases = [
        ("babad", "bab"),
        ("cbbd", "bb"),
        ("a", "a"),
        ("ac", "a"),
        ("", ""),
        ("racecar", "racecar"),
        ("abccba", "abccba"),
        ("abcde", "a")
    ]
    passed = 0
    for s, expected in test_cases:
        result = solution.longest_palindrome(s)
        print(f"Input: {s}, Expected: {expected}, Longest Palindromic Substring: {result}")
        if result == expected:
            passed += 1
    print(f"Passed: {passed}/{len(test_cases)}")