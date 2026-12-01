class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def add_two_numbers(self, l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
        res = None
        n1, n2 = l1, l2
        miss = 0
        while n1 or n2 or miss:
            if n1:
                v1, n1 = n1.val, n1.next
            else:
                v1 = 0
            if n2:
                v2, n2 = n2.val, n2.next
            else:
                v2 = 0
            v = v1 + v2 + miss
            miss = v // 10
            v = v % 10
            res = ListNode(v, res)
        reverse = None
        while res:
            reverse = ListNode(res.val, reverse)
            res = res.next
        return reverse

if __name__ == "__main__":
    sol = Solution()
    tests = [
        # name, l1, l2, expected
        ("basic", [2, 4, 3], [5, 6, 4], [7, 0, 8]),
        ("different lengths", [9, 9], [1], [0, 0, 1]),
        ("single digit", [5], [5], [0, 1]),
        ("zeros", [0], [0], [0]),
        ("longer first", [1, 2, 3, 4], [5, 6], [6, 8, 3, 4]),
        ("longer second", [7, 8], [9, 9, 9], [6, 8, 0, 1]),
    ]

    passed = 0

    for name, l1_vals, l2_vals, expected_vals in tests:
        # Create linked lists from input values
        l1 = None
        for val in reversed(l1_vals):
            l1 = ListNode(val, l1)
        l2 = None
        for val in reversed(l2_vals):
            l2 = ListNode(val, l2)

        result_node = sol.add_two_numbers(l1, l2)

        # Convert result linked list to list of values
        result_vals = []
        while result_node:
            result_vals.append(result_node.val)
            result_node = result_node.next

        ok = result_vals == expected_vals

        if ok:
            passed += 1
            print(f"PASS {name}")
        else:
            print(f"FAIL {name}: expected {expected_vals}, got {result_vals}")

    print(f"\n{passed}/{len(tests)} passed")    