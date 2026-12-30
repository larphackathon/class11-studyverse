/* Task 255: builds data/c-output.js, "Predict the output" practice for C (CDC Grade 11: first programs, choices and loops,
   arrays and strings; user-defined functions are Grade 12, so none here). Our own programs. Every output shown on the site is
   produced by running the program in the site's own C runner (js/minic.js), and must also equal the output worked out by hand
   below, so a mistake in either stops the build.
   Run: node tests/make-coutput.js   (check-content.js rebuilds it and fails if the file is out of date)
   Entry: [unit, level 1-3, title, code, output, why]. */
const fs = require('fs'), path = require('path'), { run } = require('./c-runner.js');
const P = [];
const prog = body => `#include <stdio.h>\n${/\bstr(len|cat|cmp|cpy|rev|upr|lwr)\(/.test(body) ? '#include <string.h>\n' : ''}int main()\n{\n${body.trim().split('\n').map(l => '  ' + l.replace(/\s+$/, '')).join('\n')}\n  return 0;\n}`;
const add = (u, l, title, body, hand, why) => { const code = prog(body), r = run(code, ''); if (r.err) throw new Error(`${title}: the C runner stopped: ${r.err} (line ${r.line})`);
  if (r.out !== hand) throw new Error(`${title}: the runner printed ${JSON.stringify(r.out)} but the hand-worked output is ${JSON.stringify(hand)}`); P.push([u, l, title, code, r.out, why]); };

/* ===== c-basics: output, operators, precedence ===== */
add('c-basics', 1, 'Two lines', `printf("Hello\\nNepal\\n");`, 'Hello\nNepal\n', '\\n starts a new line, so each word is on its own line.');
add('c-basics', 1, 'Division and remainder', `int a = 17, b = 5;\nprintf("%d %d\\n", a / b, a % b);`, '3 2\n', 'int ÷ int throws the fraction away: 17 / 5 = 3. % gives the remainder: 17 = 5 × 3 + 2.');
add('c-basics', 1, 'Two decimal places', `float x = 7;\nprintf("%.2f\\n", x / 2);`, '3.50\n', 'x is a float, so 7 / 2 keeps its fraction, 3.5. %.2f prints two decimal places.');
add('c-basics', 1, 'The larger one', `int a = 12, b = 30;\nint m = a > b ? a : b;\nprintf("Larger = %d\\n", m);`, 'Larger = 30\n', 'a > b is false, so the conditional operator gives the value after the colon, b.');
add('c-basics', 2, 'Which works first', `printf("%d\\n", 10 - 4 / 2 * 3);`, '4\n', '/ and * come before -, working left to right: 4 / 2 = 2, 2 × 3 = 6, then 10 − 6 = 4.');
add('c-basics', 2, 'Old value first', `int i = 5;\nprintf("%d ", i++);\nprintf("%d\\n", i);`, '5 6\n', 'i++ gives the old value (5) to printf, then adds 1, so the next printf sees 6.');
add('c-basics', 2, 'Shorthand assignments', `int s = 10;\ns += 5;\ns *= 2;\ns %= 7;\nprintf("%d\\n", s);`, '2\n', 's becomes 15, then 30, then 30 % 7 = 2 (30 = 7 × 4 + 2).');
add('c-basics', 2, 'A cast', `int a = 9, b = 4;\nprintf("%d %.2f\\n", a / b, (float)a / b);`, '2 2.25\n', 'a / b is int division, 2. (float)a turns a into 9.0 first, so the division keeps its fraction, 2.25.');
add('c-basics', 2, 'True is 1', `int a = 4, b = 9;\nprintf("%d %d %d\\n", a < b, a == b, a != b);`, '1 0 1\n', 'In C a comparison gives 1 when it is true and 0 when it is false.');
add('c-basics', 2, 'And, or', `int x = 5;\nprintf("%d %d\\n", x > 0 && x < 3, x > 0 || x < 3);`, '0 1\n', '&& needs both sides true (x < 3 is false), so 0. || needs only one, so 1.');
add('c-basics', 2, 'Swap', `int a = 3, b = 8, t;\nt = a;\na = b;\nb = t;\nprintf("a=%d b=%d\\n", a, b);`, 'a=8 b=3\n', 't keeps the old a, so the two values change places.');
add('c-basics', 3, 'One more, after', `int a = 7;\nint b = a++ + 3;\nprintf("%d %d\\n", a, b);`, '8 10\n', 'a++ gives 7 to the sum (b = 7 + 3 = 10) and then makes a 8.');
add('c-basics', 3, 'Average trap', `int a = 5, b = 6, c = 8;\nfloat avg = (a + b + c) / 3;\nprintf("%.2f\\n", avg);`, '6.00\n', '(5 + 6 + 8) / 3 is int ÷ int: 19 / 3 = 6, and only then is 6 stored in the float. Write / 3.0 to get 6.33.');
add('c-basics', 3, 'One sign, not two', `int a = 0;\nif (a = 5)\n  printf("yes %d\\n", a);\nelse\n  printf("no\\n");`, 'yes 5\n', 'a = 5 puts 5 in a (it does not compare). The value 5 is not zero, so the condition is true.');

/* ===== c-control: if, switch, loops ===== */
add('c-control', 1, 'Odd or even', `int n = 7;\nif (n % 2 == 0)\n  printf("Even\\n");\nelse\n  printf("Odd\\n");`, 'Odd\n', '7 % 2 is 1, not 0, so the else part runs.');
add('c-control', 1, 'Count to five', `int i;\nfor (i = 1; i <= 5; i++)\n  printf("%d ", i);`, '1 2 3 4 5 ', 'The loop starts at 1 and stops after 5; each number is followed by a space.');
add('c-control', 1, 'Grade', `int m = 72;\nif (m >= 80)\n  printf("A\\n");\nelse if (m >= 60)\n  printf("B\\n");\nelse\n  printf("C\\n");`, 'B\n', '72 is not 80 or more, but it is 60 or more, so the second branch runs and the rest is skipped.');
add('c-control', 2, 'Steps of three', `int i = 1, s = 0;\nwhile (i <= 10)\n{\n  s += i;\n  i += 3;\n}\nprintf("%d %d\\n", s, i);`, '22 13\n', 'i takes 1, 4, 7, 10, so s = 1 + 4 + 7 + 10 = 22. Then i becomes 13 and the test fails.');
add('c-control', 2, 'Runs at least once', `int i = 10;\ndo\n{\n  printf("%d\\n", i);\n  i++;\n} while (i < 5);`, '10\n', 'do-while tests at the end, so the body runs once even though 10 < 5 is false.');
add('c-control', 2, 'Switch with break', `int d = 3;\nswitch (d)\n{\n  case 1: printf("One\\n"); break;\n  case 3: printf("Three\\n"); break;\n  default: printf("Other\\n");\n}`, 'Three\n', 'd matches case 3; break then leaves the switch.');
add('c-control', 2, 'Skip with continue', `int i;\nfor (i = 1; i <= 6; i++)\n{\n  if (i % 3 == 0)\n    continue;\n  printf("%d ", i);\n}`, '1 2 4 5 ', 'continue jumps to the next turn of the loop, so 3 and 6 are not printed.');
add('c-control', 2, 'Stop with break', `int i;\nfor (i = 1; i <= 10; i++)\n{\n  if (i * i > 20)\n    break;\n  printf("%d ", i);\n}`, '1 2 3 4 ', '5 × 5 = 25 is more than 20, so break ends the loop before 5 is printed.');
add('c-control', 2, 'Counting down', `int i;\nfor (i = 10; i > 0; i -= 3)\n  printf("%d ", i);`, '10 7 4 1 ', 'i goes 10, 7, 4, 1; the next value, −2, fails i > 0.');
add('c-control', 3, 'No break', `int d = 2;\nswitch (d)\n{\n  case 1: printf("A");\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}\nprintf("\\n");`, 'BC\n', 'Without break, the cases after the match run too ("fall through") until a break: B, then C.');
add('c-control', 3, 'Star triangle', `int i, j;\nfor (i = 1; i <= 3; i++)\n{\n  for (j = 1; j <= i; j++)\n    printf("*");\n  printf("\\n");\n}`, '*\n**\n***\n', 'The inner loop prints i stars, so row 1 has one star, row 2 two and row 3 three.');
add('c-control', 3, 'Times table block', `int i, j;\nfor (i = 1; i <= 3; i++)\n{\n  for (j = 1; j <= 3; j++)\n    printf("%d ", i * j);\n  printf("\\n");\n}`, '1 2 3 \n2 4 6 \n3 6 9 \n', 'For each row i the inner loop prints i × 1, i × 2, i × 3, then a new line.');
add('c-control', 3, 'Reverse a number', `int n = 1234, r = 0;\nwhile (n > 0)\n{\n  r = r * 10 + n % 10;\n  n = n / 10;\n}\nprintf("%d\\n", r);`, '4321\n', 'n % 10 takes the last digit and n / 10 drops it; each digit is added to r one place further left.');
add('c-control', 3, 'Sum of digits', `int n = 905, s = 0;\nwhile (n > 0)\n{\n  s += n % 10;\n  n /= 10;\n}\nprintf("%d\\n", s);`, '14\n', 'The digits 5, 0 and 9 are added: 5 + 0 + 9 = 14.');
add('c-control', 3, 'Multiples of 4 or 6', `int i, c = 0;\nfor (i = 1; i <= 20; i++)\n  if (i % 4 == 0 || i % 6 == 0)\n    c++;\nprintf("%d\\n", c);`, '7\n', 'Multiples of 4: 4, 8, 12, 16, 20. Of 6: 6, 12, 18. 12 is counted once, so 7 numbers.');
add('c-control', 3, 'Factorial', `int i, f = 1;\nfor (i = 1; i <= 5; i++)\n  f *= i;\nprintf("%d\\n", f);`, '120\n', 'f = 1 × 2 × 3 × 4 × 5 = 120.');

/* ===== c-arrays: one- and two-dimensional arrays, strings ===== */
add('c-arrays', 1, 'First and last', `int a[5] = {4, 8, 15, 16, 23};\nprintf("%d %d\\n", a[0], a[4]);`, '4 23\n', 'Counting starts at 0, so a[0] is the first element and a[4] the fifth, last one.');
add('c-arrays', 1, 'Add them up', `int a[4] = {2, 4, 6, 8}, i, s = 0;\nfor (i = 0; i < 4; i++)\n  s += a[i];\nprintf("%d\\n", s);`, '20\n', '2 + 4 + 6 + 8 = 20.');
add('c-arrays', 1, 'Two elements', `int a[5] = {10, 20, 30, 40, 50};\nprintf("%d\\n", a[1] + a[3]);`, '60\n', 'a[1] is 20 and a[3] is 40 (counting from 0).');
add('c-arrays', 2, 'Backwards', `int a[5] = {1, 3, 5, 7, 9}, i;\nfor (i = 4; i >= 0; i--)\n  printf("%d ", a[i]);`, '9 7 5 3 1 ', 'The loop runs from the last index, 4, down to 0.');
add('c-arrays', 2, 'Largest and where', `int a[6] = {12, 45, 7, 45, 30, 2}, i, max = a[0], at = 0;\nfor (i = 1; i < 6; i++)\n  if (a[i] > max)\n  {\n    max = a[i];\n    at = i;\n  }\nprintf("%d at %d\\n", max, at);`, '45 at 1\n', 'The second 45 is not greater than 45, so the first place found, index 1, is kept.');
add('c-arrays', 2, 'Count the even ones', `int a[5] = {3, 8, 10, 7, 6}, i, c = 0;\nfor (i = 0; i < 5; i++)\n  if (a[i] % 2 == 0)\n    c++;\nprintf("%d\\n", c);`, '3\n', '8, 10 and 6 leave no remainder when divided by 2.');
add('c-arrays', 2, 'Length of a string', `char s[] = "Kathmandu";\nprintf("%d\\n", strlen(s));`, '9\n', 'strlen counts the characters before the \\0 at the end: K-a-t-h-m-a-n-d-u.');
add('c-arrays', 2, 'Join two strings', `char a[20] = "Good ", b[] = "Morning";\nstrcat(a, b);\nprintf("%s %d\\n", a, strlen(a));`, 'Good Morning 12\n', 'strcat adds b to the end of a. "Good " has 5 characters (with the space) and "Morning" 7.');
add('c-arrays', 2, 'Same or not', `char a[] = "apple", b[] = "Apple";\nif (strcmp(a, "apple") == 0)\n  printf("Same ");\nif (strcmp(a, b) != 0)\n  printf("Different\\n");`, 'Same Different\n', 'strcmp gives 0 only when the strings match exactly; capital A is not the same character as a.');
add('c-arrays', 2, 'Capital letters', `char s[] = "nepal";\nstrupr(s);\nprintf("%s\\n", s);`, 'NEPAL\n', 'strupr changes every letter of the string to a capital.');
add('c-arrays', 3, 'Diagonal', `int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, i, s = 0;\nfor (i = 0; i < 3; i++)\n  s += m[i][i];\nprintf("%d\\n", s);`, '15\n', 'm[i][i] is on the main diagonal: m[0][0] + m[1][1] + m[2][2] = 1 + 5 + 9 = 15.');
add('c-arrays', 3, 'Row totals', `int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, i, j, s;\nfor (i = 0; i < 3; i++)\n{\n  s = 0;\n  for (j = 0; j < 3; j++)\n    s += m[i][j];\n  printf("%d ", s);\n}`, '6 15 24 ', 's starts again at 0 for every row: 1 + 2 + 3, 4 + 5 + 6, 7 + 8 + 9.');
add('c-arrays', 3, 'Palindrome test', `char s[20] = "level", t[20];\nstrcpy(t, s);\nstrrev(t);\nif (strcmp(s, t) == 0)\n  printf("Palindrome\\n");\nelse\n  printf("Not a palindrome\\n");`, 'Palindrome\n', 'strcpy makes a copy, strrev turns the copy round, and "level" reads the same backwards.');
add('c-arrays', 3, 'How many a', `char s[] = "banana";\nint i, c = 0;\nfor (i = 0; s[i] != '\\0'; i++)\n  if (s[i] == 'a')\n    c++;\nprintf("%d\\n", c);`, '3\n', 'The loop walks along the string until the closing \\0 and counts each a: b-a-n-a-n-a.');
add('c-arrays', 3, 'Sort four numbers', `int a[4] = {5, 2, 9, 1}, i, j, t;\nfor (i = 0; i < 3; i++)\n  for (j = 0; j < 3 - i; j++)\n    if (a[j] > a[j + 1])\n    {\n      t = a[j];\n      a[j] = a[j + 1];\n      a[j + 1] = t;\n    }\nfor (i = 0; i < 4; i++)\n  printf("%d ", a[i]);`, '1 2 5 9 ', 'Bubble sort swaps neighbours that are in the wrong order; after 3 passes the numbers are in ascending order.');

/* checks and output */
const units = ['c-basics', 'c-control', 'c-arrays'];
for (const u of units) { const l = P.filter(p => p[0] === u); if (l.length < 10 || ![1, 2, 3].every(v => l.some(p => p[1] === v))) throw new Error(u + ': needs 10 programs with every level'); }
if (new Set(P.map(p => p[2])).size !== P.length) throw new Error('repeated title');
const out = '/* Generated by tests/make-coutput.js (task 255). Do not edit by hand: change the generator and run it.\n   "Predict the output" for C, our own programs; every output was produced by the site\'s C runner and matches the hand-worked one. [unit, level 1-3, title, code, output, why] */\n'
  + 'window.COUT = ' + JSON.stringify(P) + ';\n';
module.exports = () => ({ list: P, units, text: out });
if (require.main === module) { fs.writeFileSync(path.join(__dirname, '..', 'data', 'c-output.js'), out); console.log(`C output practice: ${P.length} programs`); }
