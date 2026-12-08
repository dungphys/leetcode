# LeetCode practices using Python and TypeScript

## Problems
### 1. TwoSum
- **Description:** You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.  You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.

- **Level:** Easy


### 2. Add two numbers

- **Description:** You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list. You may assume the two numbers do not contain any leading zero, except the number 0 itself.

- **Level:** Medium

### 3. Longest Substring Without Repeating Characters

- **Description:** Given a string s, find the length of the longest substring without duplicate characters.

- **Level:** Medium

### 4. Longest Palindromic Substring

- **Description:** Given a string s, return the longest palindromic substring in s.

- **Level:** Medium

### 5. Zigzag Conversion

- **Description:**: The string "PAYPALISHIRING" is written in a zigzag pattern on a given number of rows like this: 

    -P- --- -A- --- -H- --- -N-  
    -A- -P- -L- -S- -I- -I- -G-  
    -Y- --- -I- --- -R- --- ---

    And then read line by line: "PAHNAPLSIIGYIR"

    Write the code that will take a string and make this conversion given a number of rows.

- **Level:** Medium

### 6. Reverse integer

- **Description:**: Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range $[-2^{31}, 2^{31} - 1]$, then return 0.

    Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

- **Level:** Medium

### 7. String to Integer (atoi)

- **Description:**: Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer.

    The algorithm for myAtoi(string s) is as follows:

    - Whitespace: Ignore any leading whitespace (" ").
    - Signedness: Determine the sign by checking if the next character is '-' or '+', assuming positivity if neither present.
    - Conversion: Read the integer by skipping leading zeros until a non-digit character is encountered or the end of the string is reached. If no digits were read, then the result is 0.
    - Rounding: If the integer is out of the 32-bit signed integer range [-231, 231 - 1], then round the integer to remain in the range. Specifically, integers less than -231 should be rounded to -231, and integers greater than 231 - 1 should be rounded to 231 - 1.  
    Return the integer as the final result.

    Note:​​​​​​​ You must not use any built-in library function that converts a string to a number (for example, atoi, stoi, Integer.parseInt, int(), parseInt, Number()). Perform the conversion manually.

- **Level:** Medium