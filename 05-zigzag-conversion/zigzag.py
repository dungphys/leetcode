class Solution: 
    def zigzag(self, s: str, nrow: int) -> str:
        if nrow==1:
            return s
        zz = ["" for i in range(nrow)]
        for i, c in enumerate(s):
            j = i%(2*nrow-2)
            if (j<nrow):
                zz[j] = zz[j] + c
            else:
                zz[2*nrow-2-j] = zz[2*nrow-2-j] + c 
        return "".join(zz)

solution = Solution()
# 8 test cases
print(solution.zigzag("PAYPALISHIRING", 3))
print(solution.zigzag("PAYPALISHIRING", 4))
print(solution.zigzag("A", 1))
print(solution.zigzag("AB", 1))
print(solution.zigzag("ABC", 1))
print(solution.zigzag("ABCD", 2))
print(solution.zigzag("ABCDE", 4))
print(solution.zigzag("ABCDEFGHI", 5))