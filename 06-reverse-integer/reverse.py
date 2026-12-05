class Solution:
    def reverse(self, x: int) -> int:
        max_digits = [int(d) for d in str(2**31-1)]
        # reverse negative
        digits = [int(d) for d in str(abs(x))]
        if (x<0):
            sign = "-"
        else:
            sign = ""
        
        while len(digits)<len(max_digits):
            digits.append(0)
        digits = digits[::-1]
        for i in range(len(digits)):
            if digits[i] > max_digits[i]:
                print("overflow")
                return 0
            elif digits[i] < max_digits[i]:
                break
        return int(sign + ''.join([str(d) for d in digits]))  
    

# test cases
solution = Solution()
print(solution.reverse(123))  # Output: 321
print(solution.reverse(-123))  # Output: -321   
print(solution.reverse(120))  # Output: 2
print(solution.reverse(0))  # Output: 0
print(solution.reverse(1534236469))  # Output: 0 (overflow case)