class Solution:
    def myAtoi(self, s: str) -> int:
        # null string
        if s == "":
            return 0
        # remove leading spaces and check sign
        first_id = 0
        sign = 1
        for i, c in enumerate(s):
            if c == " ":
                first_id +=1
            else:
                if (c=="-"):
                    sign = -1 
                    first_id +=1
                if (c=="+"):
                    first_id +=1
                break
        # get digits
        out = []
        for c in s[first_id:]:
            if c.isnumeric():
                digit = ord(c) - ord("0")
                if (digit==0) and (len(out)==0):
                    continue  # skip leading zeros
                out.append(digit)
            else:
                break
        # check 32 bit
        pmax = [ord(d) - ord("0") for d in str(2**31-1)] # plus max
        mmax = [ord(d) - ord("0") for d in str(2**31)] # minus max
        l=len(out)
        lmax = len(mmax)
        if l == 0:
            return 0
        if l > lmax:
            if sign == 1:
                return 2**31-1
            else:
                return -2**31        
        num = 0
        for i in range(l):
            num += out[i]*(10**(l-1-i))
        if l < lmax:
            return num*sign
        if sign == 1:
            for i in range(l):
                if out[i] > pmax[i]:
                    print("overflow")
                    return 2**31-1
                elif out[i] < pmax[i]:
                    break
            return num
        else:
            for i in range(len(out)):
                if out[i] > mmax[i]:
                    print("overflow")
                    return -2**31
                elif out[i] < mmax[i]:
                    break        
            return num*sign
        