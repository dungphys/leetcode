class ListNode {
    public val: number=0;
    public next: ListNode | null = null;
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val===undefined ? 0 : val);
        this.next = (next===undefined ? null : next);
    }
}

class Solution {
    public addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
        let res: ListNode | null = null;
        let n1: ListNode | null = l1;
        let n2: ListNode | null = l2;
        let miss: number = 0;

        while (n1 || n2 || miss) {
            let v1: number = 0;
            let v2: number = 0;

            if (n1) {
                v1 = n1.val;
                n1 = n1.next;
            }

            if (n2) {
                v2 = n2.val;
                n2 = n2.next;
            }

            let v: number = v1 + v2 + miss;
            miss = Math.floor(v / 10);
            v = v % 10;

            res = new ListNode(v, res);
        }

        let reverse: ListNode | null = null;
        while (res) {
            reverse = new ListNode(res.val, reverse);
            res = res.next;
        }

        return reverse;
    }
}

// 8 test cases
const test_cases: [string, ListNode | null, ListNode | null, ListNode | null][] = [
    // name, l1, l2, expected
    ["basic", new ListNode(2, new ListNode(4, new ListNode(3))), new ListNode(5, new ListNode(6, new ListNode(4))), new ListNode(7, new ListNode(0, new ListNode(8)))],
    ["different lengths", new ListNode(9, new ListNode(9)), new ListNode(1), new ListNode(0, new ListNode(0, new ListNode(1)))],
    ["zeros", new ListNode(0), new ListNode(0), new ListNode(0)],
];

for (const [name, l1, l2, expected] of test_cases) {
    const solution = new Solution();
    const result = solution.addTwoNumbers(l1, l2);

    let currentResult: ListNode | null = result;
    let currentExpected: ListNode | null = expected;
    let isEqual: boolean = true;

    while (currentResult && currentExpected) {
        if (currentResult.val !== currentExpected.val) {
            isEqual = false;
            break;
        }
        currentResult = currentResult.next;
        currentExpected = currentExpected.next;
    }
    
    if (currentResult || currentExpected) {
        isEqual = false;
    }

    console.log(`Test case "${name}": ${isEqual ? "Passed" : "Failed"}`);
}
