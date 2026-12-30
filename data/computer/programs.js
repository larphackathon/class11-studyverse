/* Computer Science 2: programming concepts and C (CDC unit 5). Every program here is run by the tests and its output is compared. The right quiz option is written first. */
(function () {
  const sub = 'computer', R = String.raw;
  const wrap = (body, pre = '') => `#include <stdio.h>\n${pre}int main()\n{\n${body}\n  return 0;\n}`;

  U({
    sub, id: 'programming', title: 'Programming concepts', art: '🧩', code: 'CDC contents 5.1',
    out: 'Describe programming languages, translators, errors, control structures, algorithms, flowcharts, pseudocode and codes such as BCD, ASCII and Unicode.',
    why: 'Programming has 5 marks in the grid. Compiler and interpreter, or an algorithm with a flowchart, are usual short questions.',
    one: ['First think (algorithm), then draw (flowchart), then write (program). Most mistakes are made in thinking, not in typing.', 'Only three patterns build every program: sequence, selection, loop.'],
    frames: [[{ n: 4, s: 3 }, 'The loop begins: is i less than or equal to n?'], [{ n: 4, s: 4 }, 'Inside the loop: the sum grows'], [{ n: 4, s: 16 }, 'The answer is No: print the sum']],
    s: [
      { id: 'languages', h: 'Languages and translators', d: 'The CPU speaks only one language, and it has two letters.', k: [['Program', 'A set of instructions, written in a programming language, that tells the computer how to do a task.'], ['Programming language', 'A language with fixed rules for writing instructions to a computer.'], ['Machine language', 'Instructions written in 0 and 1. The CPU runs them without translation.'], ['Assembly language', 'A low level language that uses short words such as ADD and MOV in place of bits.'], ['High level language', 'A language near to English and mathematics, such as C, Java or Python.'], ['Compiler', 'A translator that changes the whole program to machine code before it runs.'], ['Interpreter', 'A translator that changes and runs a program one line at a time.'], ['Assembler', 'A translator that changes assembly language to machine code.']], b: [
        ['p', 'To add two numbers, a CPU needs a pattern such as 10110000 00000101. You would rather write `sum = a + b;`. All programming languages stand somewhere between these two, near the machine or near people.'],
        ['table', ['Point', 'Machine language', 'Assembly language', 'High level language'], [['Written with', '0 and 1', 'short words: ADD, MOV', 'words and signs: if, +'], ['Translator', 'none', 'assembler', 'compiler or interpreter'], ['Running', 'fastest', 'very fast', 'a little slower'], ['On another type of CPU', 'write again', 'write again', 'usually translate again'], ['Learning, correcting', 'very hard', 'hard', 'easier'], ['Used for', 'the CPU itself', 'parts of systems, small devices', 'almost all programs']]],
        ['p', 'Machine and assembly language are <b>low level</b>: they depend on one type of CPU. High level languages are <b>portable</b>: the same program can work on other machines.'],
        ['h', 'Fourth generation language (4GL)'],
        ['p', 'You say <i>what</i> you want, not <i>how</i> to do it. In SQL: `SELECT name FROM student WHERE marks > 80`. In C the same work needs a loop, a test and a print statement. 4GLs are quick for databases and reports, but they need more memory and are not made for every kind of work.'],
        ['h', 'Language processors (translators)'],
        ['table', ['Point', 'Compiler', 'Interpreter'], [['Translates', 'the whole program at once', 'line by line'], ['Errors', 'shown together after checking', 'stops at the first one'], ['Running', 'faster', 'slower'], ['Makes a separate file', 'yes, such as an .exe', 'no'], ['Needed at each run?', 'no', 'yes'], ['Good for', 'finished programs', 'learning and testing'], ['Examples', 'C, C++', 'Python, old BASIC']]],
        ['p', 'An <b>assembler</b> is the third one. Its work is simpler: about one machine instruction for each line of assembly language.'],
        ['worked', 'Why is a compiled program faster?', 'A loop with 3 lines runs 1000 times. How often are the lines translated?', [['Compiler: 3 lines, once', 'After that only machine code runs.'], ['Simple interpreter: 3 × 1000 = 3000 times', 'Each line is translated every time it is reached.'], ['So the compiled program is faster', 'But after each change it must be compiled again.']]],
        ['tip', 'A picture for memory', 'A compiler translates the whole book and then gives it to you. An interpreter stands beside you and translates each sentence as it is spoken.'], ['check', 0], ['check', 1], ['check', 13], ['check', 14]] },
      { id: 'levels', h: 'Generations, styles, and the making of a program', d: 'Five generations of languages, four ways of thinking, six steps of work.', k: [['Programming paradigm', 'A style of thinking and building programs, such as procedural or object oriented.'], ['Language processor', 'System software that translates a program into machine language: compiler, interpreter or assembler.'], ['Source code', 'The program as the programmer writes it.'], ['Object code', 'The machine code that a compiler or assembler makes from source code.'], ['Linker', 'A program that joins object code with library code to make the executable file.']], b: [
        ['table', ['Generation', 'Language', 'Example'], [['1GL', 'Machine language', '0 and 1'], ['2GL', 'Assembly language', 'ADD, MOV'], ['3GL', 'High level: we write how to do it', 'C, Pascal, FORTRAN, Java'], ['4GL', 'We say what is wanted', 'SQL'], ['5GL', 'Based on logic and artificial intelligence', 'Prolog']]],
        ['mistake', 'C++ and Java in the wrong row', 'Some Nepali note books put C++ and Java under 4GL. Most books call them 3GL, because we still write each step. SQL is the safe example of a 4GL.'],
        ['h', 'Styles of programming (paradigms)'],
        ['table', ['Paradigm', 'Idea', 'Example'], [['Procedural (structured)', 'Steps in order, using sequence, selection and loops', 'C'], ['Object oriented', 'Data and its operations together in objects', 'C++, Java'], ['Declarative', 'State the facts or the result wanted', 'SQL, Prolog'], ['Functional', 'Built from mathematical functions', 'Haskell']]],
        ['p', '<b>Structured programming</b> breaks a program into small parts and uses only sequence, selection and iteration, without jumping around with `goto`. Such a program is easier to read, test and correct.'],
        ['h', 'What happens when you press “Run”'],
['fig', D(440, 150, 'Source code goes through the compiler to object code, then the linker adds library code and makes the executable file, and the loader puts it into RAM', [['r', 8, 20, 84, 36, 'ink'], ['t', 50, 43, 'source .c'], ['a', 94, 38, 122, 38], ['r', 126, 20, 84, 36, 'key', 1], ['t', 168, 43, 'compiler', 'key'], ['a', 212, 38, 240, 38], ['r', 244, 20, 84, 36, 'ink'], ['t', 286, 43, 'object .obj'], ['l', 330, 38, 390, 38, 'ink'], ['a', 390, 38, 390, 88], ['r', 348, 92, 84, 36, 'key', 1], ['t', 390, 115, 'linker', 'key'], ['a', 286, 74, 344, 100, 'example', 1], ['t', 286, 70, 'library', 'example'], ['a', 344, 112, 268, 112], ['r', 180, 94, 84, 36, 'ink'], ['t', 222, 117, '.exe file'], ['a', 176, 112, 148, 112], ['r', 60, 94, 84, 36, 'key', 1], ['t', 102, 117, 'loader', 'key'], ['a', 56, 112, 36, 112], ['t', 18, 117, 'RAM', 'formula']]), 'From the text that you type to a running program.'],
        ['steps', ['You write <b>source code</b>, such as sum.c.', 'The <b>compiler</b> checks the grammar and makes <b>object code</b>.', 'The <b>linker</b> joins it with library code, such as that of `printf`, and makes the executable file sum.exe.', 'The <b>loader</b> puts the file into RAM, and the CPU runs it.']],
        ['h', 'Six steps of making a program'],
        ['steps', ['<b>Problem analysis:</b> know the input, output and rules.', '<b>Design:</b> algorithm, flowchart or pseudocode (the program design tools).', '<b>Coding:</b> write the program.', '<b>Compiling and debugging:</b> remove syntax and logical errors.', '<b>Testing:</b> run with known values.', '<b>Documentation and maintenance:</b> write notes and improve later.']],
        ['check', 7], ['check', 9], ['check', 10], ['check', 11]] },
      { id: 'errors', h: 'Errors', d: 'Three kinds. One of them hides.', k: [['Syntax error', 'A mistake against the grammar of the language. The compiler finds it.'], ['Semantic (logical) error', 'The program runs, but its meaning is wrong, so the answer is wrong.'], ['Runtime error', 'A mistake that appears while the program is running.'], ['Debugging', 'Finding and removing errors.']], b: [
        ['p', 'An error in a program is also called a <b>bug</b>. Think of a sentence. “Ram rice eats the” breaks the grammar: this is a <b>syntax</b> error. “The rice eats Ram” has good grammar but a wrong meaning: this is a <b>semantic</b> error.'],
        ['table', ['Point', 'Syntax error', 'Semantic error', 'Runtime error'], [['What is wrong', 'the grammar', 'the meaning, the formula', 'something impossible happens'], ['When seen', 'while compiling', 'in the wrong output', 'while running'], ['Message?', 'yes, with a line number', 'no', 'often: the program stops'], ['Does it run?', 'no', 'yes, to the end', 'yes, until the error'], ['Example in C', '`printf("Hi")` without a semicolon', '`avg = a + b / 2;`', '`x = 10 / 0;`']]],
        ['p', 'More examples. <b>Syntax:</b> a bracket not closed, a wrong keyword, a variable not declared. <b>Semantic:</b> `>` in place of `<`, a loop that runs once too often, `=` in place of `==`. <b>Runtime:</b> division by zero, a file that is not there, no memory left.'],
        ['h', 'Why logical errors are hard to find'],
        ['worked', 'Find the hidden error', 'A program finds the average of 10 and 20 by `avg = a + b / 2;`. It prints 20. Why?', [['Division is done first: 20 / 2 = 10', 'Division is stronger than addition.'], ['10 + 10 = 20', 'The program did what was written.'], ['Right: `avg = (a + b) / 2;` gives 15', 'The computer did not know what you <i>wanted</i>, so it gave no message.']]],
        ['h', 'How to debug'],
        ['steps', ['Read the <b>first</b> error message; later ones may come from it.', 'Look also at the line above the given number.', 'Test with small values whose answer you know.', 'Follow the program by hand and write the value of each variable (dry run).', 'Print the values in the middle of the program.', 'Change one thing, and test again.']],
        ['mistake', 'No message does not mean no mistake', 'The compiler does not know what you wanted. Always test with a value whose answer you know.'], ['check', 2], ['check', 12], ['check', 15]] },
      { id: 'design', h: 'Algorithm, flowchart, pseudocode', d: 'A recipe, a map, and half a program.', k: [['Algorithm', 'The steps to solve a problem, in order, which end after a fixed number of steps.'], ['Flowchart', 'A picture of an algorithm with standard symbols.'], ['Pseudocode', 'A program written in simple English, without the rules of any language.']], b: [
        ['p', 'Nobody builds a house without a plan. The three plans of a programmer are called <b>program design tools</b>.'],
        ['h', 'Algorithm'],
        ['p', 'A good algorithm has <b>input</b> and <b>output</b>; every step is <b>clear</b> and can really be done; and it <b>ends</b>. The same problem can have many algorithms.'],
        ['steps', ['Start.', 'Read a number n.', 'Divide n by 2 and find the remainder.', 'If the remainder is 0, print “Even”. Otherwise print “Odd”.', 'Stop.']],
        ['h', 'Flowchart'],
['fig', D(440, 150, 'Flowchart symbols: oval, parallelogram, rectangle, diamond, arrow and small circle', [['p', 'M48 21H112A13 13 0 0 1 112 47H48A13 13 0 0 1 48 21Z', 'ink', 1], ['t', 80, 39, 'Start', 'ink'], ['t', 80, 66, 'start, stop', 'dim'], ['p', 'M181 20H275L259 48H165Z', 'key', 1], ['t', 220, 39, 'Read n', 'key'], ['t', 220, 66, 'input, output', 'dim'], ['r', 305, 20, 110, 28, 'formula', 1], ['t', 360, 39, 's = a + b', 'formula'], ['t', 360, 66, 'process', 'dim'], ['p', 'M80 81L135 104L80 127L25 104Z', 'mistake', 1], ['t', 80, 109, 'a > b ?', 'mistake'], ['t', 80, 144, 'decision', 'dim'], ['a', 180, 104, 260, 104], ['t', 220, 144, 'flow', 'dim'], ['c', 360, 104, 15, 'example', 1], ['t', 360, 109, 'A', 'example'], ['t', 360, 144, 'connector', 'dim']]), 'Learn the six shapes. A wrong shape costs marks.'],
        ['fig', D(330, 290, 'Flowchart: start, read a number, test whether the remainder by 2 is zero, print even or odd, stop', [['p', 'M130 8H200A14 14 0 0 1 200 36H130A14 14 0 0 1 130 8Z', 'ink', 1], ['t', 165, 27, 'Start', 'ink'], ['a', 165, 36, 165, 54], ['p', 'M122 56H226L208 86H104Z', 'key', 1], ['t', 165, 76, 'Read n', 'key'], ['a', 165, 86, 165, 106], ['p', 'M165 108L238 144L165 180L92 144Z', 'mistake', 1], ['t', 165, 149, 'n % 2 = 0 ?', 'mistake'], ['l', 92, 144, 56, 144, 'ink'], ['a', 56, 144, 56, 196], ['t', 76, 136, 'Yes', 'example'], ['l', 238, 144, 274, 144, 'ink'], ['a', 274, 144, 274, 196], ['t', 256, 136, 'No', 'mistake'], ['p', 'M26 198H108L92 226H10Z', 'key', 1], ['t', 59, 217, '“Even”', 'key'], ['p', 'M236 198H318L302 226H220Z', 'key', 1], ['t', 269, 217, '“Odd”', 'key'], ['l', 59, 226, 59, 266, 'ink'], ['a', 59, 266, 114, 266], ['l', 269, 226, 269, 266, 'ink'], ['a', 269, 266, 216, 266], ['p', 'M130 252H200A14 14 0 0 1 200 280H130A14 14 0 0 1 130 252Z', 'ink', 1], ['t', 165, 271, 'Stop', 'ink']]), 'Even or odd. Both arrows of the diamond carry a label.'],
        ['list', ['Draw from top to bottom, with an arrow on every line.', 'One arrow leaves each box; <b>two</b> leave a diamond, marked Yes and No.', 'Write short text in the box, not a whole sentence.', 'All ways must reach Stop.', 'When the page is full, use the small circle with the same letter in both places.']],
        ['h', 'Pseudocode'],
        ['code', `START
  READ n
  IF remainder of n / 2 is 0 THEN
    PRINT "Even"
  ELSE
    PRINT "Odd"
  END IF
STOP`, null, 'The lines inside IF are moved to the right. This shows what belongs together.'],
        ['table', ['Point', 'Algorithm', 'Flowchart', 'Pseudocode'], [['Form', 'numbered sentences', 'picture', 'lines like a program'], ['Best for', 'thinking', 'seeing the ways and loops', 'writing the program next'], ['Weak point', 'loops are hard to see', 'big for long programs, hard to change', 'no fixed standard']]],
        ['check', 3], ['check', 16]] },
      { id: 'control', h: 'Control structures', d: 'Go on, choose, or repeat.', k: [['Control structure', 'The pattern that decides which statement runs next: sequence, selection or iteration.'], ['Selection', 'Choosing one of several ways by testing a condition.'], ['Iteration', 'Repeating statements while a condition is true; also called a loop.']], b: [
['fig', D(440, 236, 'Three control structures: sequence, two boxes in order; selection, a diamond with two ways; iteration, a diamond with an arrow that goes back', [['t', 60, 20, 'Sequence', 'key'], ['a', 60, 28, 60, 56], ['r', 20, 58, 80, 28, 'formula', 1], ['t', 60, 77, 'step 1', 'formula'], ['a', 60, 86, 60, 114], ['r', 20, 116, 80, 28, 'formula', 1], ['t', 60, 135, 'step 2', 'formula'], ['a', 60, 144, 60, 176], ['t', 205, 20, 'Selection', 'key'], ['a', 205, 28, 205, 50], ['p', 'M205 51L247 76L205 101L163 76Z', 'mistake', 1], ['t', 205, 81, 'test ?', 'mistake'], ['l', 163, 76, 148, 76, 'ink'], ['a', 148, 76, 148, 122], ['t', 152, 66, 'Yes', 'example'], ['l', 247, 76, 262, 76, 'ink'], ['a', 262, 76, 262, 122], ['t', 260, 66, 'No', 'mistake'], ['r', 123, 124, 50, 28, 'formula', 1], ['t', 148, 143, 'A', 'formula'], ['r', 237, 124, 50, 28, 'formula', 1], ['t', 262, 143, 'B', 'formula'], ['l', 148, 152, 148, 180, 'ink'], ['l', 262, 152, 262, 180, 'ink'], ['l', 148, 180, 262, 180, 'ink'], ['a', 205, 180, 205, 212], ['t', 370, 20, 'Iteration', 'key'], ['a', 370, 28, 370, 50], ['p', 'M370 51L412 76L370 101L328 76Z', 'mistake', 1], ['t', 370, 81, 'test ?', 'mistake'], ['a', 370, 101, 370, 138], ['t', 388, 122, 'Yes', 'example'], ['r', 335, 140, 70, 28, 'formula', 1], ['t', 370, 159, 'work', 'formula'], ['l', 370, 168, 370, 190, 'ink'], ['l', 370, 190, 312, 190, 'ink'], ['l', 312, 190, 312, 40, 'ink'], ['a', 312, 40, 366, 40], ['l', 412, 76, 428, 76, 'ink'], ['a', 428, 76, 428, 212], ['t', 422, 66, 'No', 'mistake']]), 'Every program is built from these three.'],
        ['table', ['Control structure', 'Meaning', 'Daily example', 'In C'], [['Sequence', 'one after another', 'wash, cook, eat', 'statements in order'], ['Selection', 'choose a way', 'if it rains, take an umbrella', '`if`, `if-else`, `switch`'], ['Iteration (loop)', 'repeat', 'climb steps until the top', '`for`, `while`, `do-while`']]],
        ['worked', 'Which structures are used?', 'Read ten marks and count how many are 40 or more.', [['Iteration', 'The same work is done for each of ten marks.'], ['Selection inside the loop', 'Is this mark 40 or more?'], ['Sequence', 'Set count to 0, do the loop, then print count.']]],
        ['mistake', 'A loop that never ends', 'Something inside the loop must change the condition. If i is never increased, “i ≤ 10” stays true for ever: an <b>infinite loop</b>.'],
        ['check', 4], ['check', 17]] },
      { id: 'flowcharts', h: 'More algorithms and flowcharts', d: 'The problems exams ask again and again.', k: [['Trace', 'Following an algorithm by hand with real values to check it.']], b: [
        ['h', 'Smallest of three numbers'],
        ['steps', ['Start.', 'Read a, b, c.', 'If a < b and a < c, print a and go to step 5.', 'Otherwise, if b < c, print b; else print c.', 'Stop.']],
['fig', D(440, 356, 'Flowchart for the smallest of three numbers: read a, b, c; if a is less than b and less than c print a; else if b is less than c print b; else print c; stop', [['p', 'M188 7H252A13 13 0 0 1 252 33H188A13 13 0 0 1 188 7Z', 'ink', 1], ['t', 220, 25, 'Start', 'ink'], ['a', 220, 33, 220, 50], ['p', 'M171 52H285L269 80H155Z', 'key', 1], ['t', 220, 71, 'Read a, b, c', 'key'], ['a', 220, 80, 220, 100], ['p', 'M220 102L315 136L220 170L125 136Z', 'mistake', 1], ['t', 220, 141, 'a &lt; b and a &lt; c ?', 'mistake'], ['l', 125, 136, 66, 136, 'ink'], ['a', 66, 136, 66, 240], ['t', 96, 128, 'Yes', 'example'], ['a', 220, 170, 220, 196], ['t', 236, 188, 'No', 'mistake'], ['p', 'M220 198L280 226L220 254L160 226Z', 'mistake', 1], ['t', 220, 231, 'b &lt; c ?', 'mistake'], ['l', 280, 226, 374, 226, 'ink'], ['a', 374, 226, 374, 264], ['t', 310, 218, 'No', 'mistake'], ['a', 220, 254, 220, 276], ['t', 240, 270, 'Yes', 'example'], ['p', 'M32 242H116L100 270H16Z', 'key', 1], ['t', 66, 261, 'Print a', 'key'], ['p', 'M186 278H270L254 306H170Z', 'key', 1], ['t', 220, 297, 'Print b', 'key'], ['p', 'M340 266H424L408 294H324Z', 'key', 1], ['t', 374, 285, 'Print c', 'key'], ['l', 66, 270, 66, 338, 'ink'], ['a', 66, 338, 172, 338], ['a', 220, 306, 220, 322], ['l', 374, 294, 374, 338, 'ink'], ['a', 374, 338, 268, 338], ['p', 'M188 324H252A13 13 0 0 1 252 350H188A13 13 0 0 1 188 324Z', 'ink', 1], ['t', 220, 342, 'Stop', 'ink']]), 'Three ways, one Stop.'],
        ['p', 'For the <b>largest</b> number change each < to >. For the larger of <b>two</b> numbers one diamond is enough: a > b?'],
        ['h', 'Multiplication table of a number'],
        ['steps', ['Start.', 'Read n.', 'Set i = 1.', 'If i ≤ 10, print n × i; otherwise go to step 7.', 'Set i = i + 1.', 'Go back to step 4.', 'Stop.']],
['fig', D(400, 372, 'Flowchart for a multiplication table: read n, set i to 1, while i is not more than 10 print n times i and add 1 to i, then stop', [['p', 'M148 7H212A13 13 0 0 1 212 33H148A13 13 0 0 1 148 7Z', 'ink', 1], ['t', 180, 25, 'Start', 'ink'], ['a', 180, 33, 180, 50], ['p', 'M141 52H235L219 80H125Z', 'key', 1], ['t', 180, 71, 'Read n', 'key'], ['a', 180, 80, 180, 98], ['r', 135, 99, 90, 28, 'formula', 1], ['t', 180, 118, 'i = 1', 'formula'], ['a', 180, 127, 180, 162], ['p', 'M180 163L245 192L180 221L115 192Z', 'mistake', 1], ['t', 180, 197, 'i ≤ 10 ?', 'mistake'], ['a', 180, 221, 180, 244], ['t', 200, 238, 'Yes', 'example'], ['p', 'M111 246H265L249 274H95Z', 'key', 1], ['t', 180, 265, 'Print n, i, n × i', 'key'], ['a', 180, 274, 180, 294], ['r', 125, 295, 110, 28, 'formula', 1], ['t', 180, 314, 'i = i + 1', 'formula'], ['l', 125, 309, 50, 309, 'ink'], ['l', 50, 309, 50, 144, 'ink'], ['a', 50, 144, 176, 144], ['l', 245, 192, 330, 192, 'ink'], ['a', 330, 192, 330, 336], ['t', 272, 184, 'No', 'mistake'], ['p', 'M298 337H362A13 13 0 0 1 362 363H298A13 13 0 0 1 298 337Z', 'ink', 1], ['t', 330, 355, 'Stop', 'ink']]), 'The arrow that goes back to the diamond makes the loop.'],
        ['h', 'Total and percentage of five subjects'],
        ['steps', ['Start.', 'Read m1, m2, m3, m4, m5.', 'total = m1 + m2 + m3 + m4 + m5.', 'percent = total / 5, when full marks are 100 in each subject.', 'Print total and percent.', 'Stop.']],
['fig', D(300, 322, 'Flowchart for total and percentage: read five marks, find the total, find the percentage, print both, stop', [['p', 'M118 7H182A13 13 0 0 1 182 33H118A13 13 0 0 1 118 7Z', 'ink', 1], ['t', 150, 25, 'Start', 'ink'], ['a', 150, 33, 150, 52], ['p', 'M51 54H265L249 82H35Z', 'key', 1], ['t', 150, 73, 'Read m1, m2, m3, m4, m5', 'key'], ['a', 150, 82, 150, 102], ['r', 35, 104, 230, 28, 'formula', 1], ['t', 150, 123, 'total = m1+m2+m3+m4+m5', 'formula'], ['a', 150, 132, 150, 152], ['r', 55, 154, 190, 28, 'formula', 1], ['t', 150, 173, 'percent = total / 5', 'formula'], ['a', 150, 182, 150, 202], ['p', 'M71 204H245L229 232H55Z', 'key', 1], ['t', 150, 223, 'Print total, percent', 'key'], ['a', 150, 232, 150, 284], ['p', 'M118 285H182A13 13 0 0 1 182 311H118A13 13 0 0 1 118 285Z', 'ink', 1], ['t', 150, 303, 'Stop', 'ink']]), 'No diamond: this is a pure sequence.'],
        ['worked', 'Trace: sum of 1 to 4', 's = 0, i = 1. While i ≤ 4: s = s + i, then i = i + 1. Print s.', [['i = 1: s = 0 + 1 = 1', 'The test 1 ≤ 4 is true.'], ['i = 2: s = 3; i = 3: s = 6; i = 4: s = 10', 'Each time i grows by 1.'], ['i = 5: 5 ≤ 4 is false', 'The test is made 5 times, the work 4 times.'], ['Print 10', 'Check: 4 × 5 / 2 = 10.']]],
        ['tip', 'Always trace your own answer', 'Try it with two sets of values, one of them special: equal numbers, zero, or a negative number.'],
        ['check', 8]] },
      { id: 'codes', h: 'Codes for characters', d: 'How can a machine of 0 and 1 keep the letter क?', k: [['Absolute binary', 'A number stored directly in base 2 with no special code for its digits.'], ['BCD', 'Binary coded decimal: each decimal digit is written with its own 4 bits.'], ['ASCII', 'American Standard Code for Information Interchange. A 7-bit code for 128 characters.'], ['Unicode', 'A code with a number for every character of every writing system.']], b: [
        ['table', ['Point', 'Absolute binary', 'BCD'], [['How', 'the whole number', 'digit by digit'], ['25 is', '11001', '0010 0101'], ['Space', 'less', 'more: patterns 1010 to 1111 are never used'], ['Calculation', 'fast', 'slower'], ['Showing the digits', 'must be changed first', 'easy'], ['Used in', 'computers', 'calculators, digital clocks, meters']]],
        ['table', ['Character', 'Code', 'Remember'], [['A', '65', 'B is 66, Z is 90'], ['a', '97', '32 more than A; z is 122'], ['0', '48', '9 is 57'], ['space', '32', 'it is also a character'], ['0 to 31, and 127', 'control codes', 'new line is 10, tab is 9']]],
        ['p', 'Memory keeps only bits. To keep a letter we need an agreement: this pattern means A. Such an agreement is a <b>code</b>.'],
        ['h', 'Absolute binary and BCD'],
        ['worked', 'Write 59 in both ways', 'Find the absolute binary and the BCD of 59.', [['59 = 32 + 16 + 8 + 2 + 1', 'Powers of 2 that add up to 59.'], ['Absolute binary: 111011', 'The whole number is changed; 6 bits.'], ['5 = 0101 and 9 = 1001', 'Each digit alone, with 4 bits.'], ['BCD: 0101 1001', '8 bits.']]],
        ['h', 'ASCII'],
        ['p', '7 bits give 2^{7} = 128 codes: 33 control codes and 95 signs that can be printed. The <b>8-bit extended</b> sets have 256 codes, with letters such as é, but they are not the same in all countries.'],
        ['worked', 'Read the code', 'What word is 78 69 66 in ASCII?', [['78 − 65 = 13: the 14th letter, N', 'A is 65, so count on from A.'], ['69 is E, 66 is B', 'The same method.'], ['NEB', 'In small letters it would be 110 101 98, each 32 more.']]],
        ['h', 'Unicode'],
        ['p', 'ASCII has no place for नेपाली. <b>Unicode</b> gives one number to every character of all writing systems, and also to signs and emoji: version 18 (2026) has more than 172,000 characters. क is U+0915, which is 2325 in decimal. The first 128 codes are the same as ASCII.'],
        ['table', ['Point', 'ASCII', 'Unicode'], [['Bits', '7', 'up to 21; stored as UTF-8, UTF-16 or UTF-32'], ['Characters', '128', 'more than 172,000 now'], ['Languages', 'English', 'all, also Nepali'], ['Space', '1 byte', 'UTF-8: 1 to 4 bytes; क needs 3']]],
        ['mistake', 'The character 5 and the number 5', 'The character `\'5\'` is stored as 53, which is 110101. The number 5 is stored as 101.'],
        ['mistake', 'Preeti is not Unicode', 'The Preeti font only draws Nepali shapes over English codes. Without the font you see strange English letters. Unicode text is readable on every device.'],
        ['check', 5], ['check', 6], ['check', 18], ['check', 19]] }],
    quiz: [
      ['The only language that a CPU understands without translation is', ['machine language', 'It is made of 0 and 1.'], ['assembly language', 'It needs an assembler.'], ['C', 'It needs a compiler.'], ['Python', 'It needs an interpreter.']],
      ['Which translates and runs a program line by line?', ['Interpreter', 'It stops at the first error.'], ['Compiler', 'It translates the whole program first.'], ['Assembler', 'It is for assembly language.'], ['Linker', 'It joins parts of a program.']],
      ['The program runs but gives a wrong average. This is', ['a semantic (logical) error', 'The grammar is right but the meaning is wrong.'], ['a syntax error', 'The compiler would show it.'], ['a runtime error', 'The program would stop.'], ['not an error', 'The answer is wrong.']],
      ['The diamond in a flowchart shows', ['a decision', 'It has a Yes way and a No way.'], ['input', 'This is the slanted box.'], ['a process', 'This is the rectangle.'], ['the start', 'This is the oval.']],
      ['Which is NOT a control structure?', ['Comment', 'It is only a note for people.'], ['Sequence', 'It is the first of the three.'], ['Selection', 'It chooses a path.'], ['Iteration', 'It repeats.']],
      ['The BCD code of 39 is', ['0011 1001', '3 is 0011 and 9 is 1001.'], ['100111', 'This is absolute binary.'], ['0011 1000', 'This is 38.'], ['1001 0011', 'This is 93.']],
      ['If the ASCII code of A is 65, the code of D is', ['68', 'B 66, C 67, D 68.'], ['69', 'This is E.'], ['100', 'This is small d.'], ['4', 'D is the fourth letter, but codes begin at 65.']],
      ['Which is a fourth generation language?', ['SQL', 'You say what you want, not how to get it.'], ['Machine language', 'That is first generation.'], ['Assembly language', 'That is second generation.'], ['C', 'That is a third generation language.']],
      ['In a flowchart a loop is shown by', ['an arrow that goes back to an earlier box', 'The flow returns to test the condition again.'], ['two oval boxes', 'Ovals mark only start and stop.'], ['a parallelogram', 'That is for input and output.'], ['a single rectangle', 'That is one process, not a repetition.']],
      ['Which program joins the compiled code with library code to make the executable file?', ['Linker', 'It joins object code and libraries.'], ['Loader', 'It puts the program into memory to run.'], ['Interpreter', 'It translates and runs line by line.'], ['Assembler', 'It translates assembly language only.']],
      ['Which is the first step of developing a program?', ['Analysing the problem', 'We must know input, output and rules before designing.'], ['Coding', 'Code is written after the design.'], ['Testing', 'There is nothing to test yet.'], ['Documentation only', 'Notes are completed along the way and at the end.']],
      ['C is mainly a', ['procedural language', 'A program is steps and functions.'], ['fourth generation language', 'In C we must say how, not just what.'], ['machine language', 'C must be compiled.'], ['mark-up language', 'HTML is a mark-up language.']],
      ['A program that compiles but gives a wrong answer has a', ['logical error', 'The meaning is wrong.'], ['syntax error', 'That stops compiling.'], ['linker error', 'That stops the executable being made.'], ['hardware fault', 'The instructions themselves are wrong.']],
      ['Which translator is needed for a program written with ADD and MOV?', ['assembler', 'These short words belong to assembly language.'], ['compiler', 'It translates high level languages such as C.'], ['interpreter', 'It runs high level programs line by line.'], ['loader', 'It only puts a ready program into RAM.']],
      ['Which part of the work can still be done if a Python program fails with a division by zero in line 10?', ['Lines 1 to 9 can run', 'An interpreter runs each line before it goes to the next.'], ['No line can run at all', 'A compiler would refuse like this.'], ['Only line 10 runs', 'This is the line that fails.'], ['Only the lines after 10 run', 'The program stops at line 10.']],
      ['Why is a logical error harder to find than a syntax error?', ['The computer gives no message', 'The program runs, and only the answer is wrong.'], ['The compiler hides it on purpose', 'The compiler does not know that anything is wrong.'], ['It appears only in long programs', 'One wrong sign in a short program is enough.'], ['It stops the computer', 'The program ends normally.']],
      ['Pseudocode is', ['a plan in simple English lines that look like a program', 'It has no fixed grammar.'], ['a picture with boxes and arrows', 'This is a flowchart.'], ['a program with errors', 'Pseudocode is not run at all.'], ['code in 0 and 1', 'This is machine language.']],
      ['In which control structure can some statements never run?', ['selection', 'The way that is not chosen is skipped.'], ['sequence', 'All its statements run, one after another.'], ['a list of five printf statements', 'This is a sequence, so all run.'], ['a comment', 'It is not a control structure.']],
      ['How many bits does 407 need in BCD?', ['12', 'Three digits with 4 bits each.'], ['9', 'This is pure binary: 110010111.'], ['3', 'This is the number of digits.'], ['16', 'This would be four digits.']],
      ['Which 4-bit pattern is never used in BCD?', ['1100', 'It would be 12, but a digit is at most 9.'], ['1001', 'This is the digit 9.'], ['0000', 'This is the digit 0.'], ['0111', 'This is the digit 7.']]],
    cards: [['Translator of C?', 'Compiler'], ['ASCII code of a?', '97'], ['How many bits for a digit in BCD?', '4'], ['Example of a 4GL?', 'SQL'], ['Symbol for input in a flowchart?', 'Parallelogram'], ['Three control structures?', 'Sequence, selection, iteration'],
      ['Language processors', 'Compiler, interpreter, assembler'], ['Paradigm of C', 'Procedural (structured)'],
      ['Four features of a good algorithm?', 'It ends, each step is clear, it has input and output, and every step can be done'], ['Source code and object code?', 'What the programmer writes; the machine code that the compiler makes'], ['Unicode code of क?', 'U+0915, which is 2325'], ['Three program design tools?', 'Algorithm, flowchart, pseudocode'], ['Another name for a semantic error?', 'Logical error'], ['Bits in ASCII and number of characters?', '7 bits, 128 characters']],
    exam: [
      { g: 'B', stem: '', parts: [['Differentiate between a compiler and an interpreter.', [['Translates the whole program; line by line', 1], ['Shows errors together; stops at the first error', 1], ['Runs faster; runs slower', 1], ['Makes an executable file; does not', 1], ['Examples: C; Python', 1]]]] },
      { g: 'B', stem: '', parts: [['What is an algorithm? Write an algorithm and draw a flowchart to find the larger of two numbers.', [['Steps in order to solve a problem', 1], ['Algorithm reads both numbers and compares them', 1], ['Prints the larger one and stops', 1], ['Flowchart with correct symbols', 1], ['Decision with labelled Yes and No arrows', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a programming error? Explain its three types with examples.', [['A mistake that stops a program or makes it wrong', 1], ['Syntax: against the grammar, missing semicolon', 1], ['Semantic: wrong meaning, wrong formula', 1], ['Runtime: appears while running, division by zero', 1], ['Removing errors is called debugging', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a programming language? Explain the generations of programming languages.', [['A language with rules for writing instructions to a computer', 1], ['First and second: machine and assembly', 1], ['Third: high level such as C', 1], ['Fourth: say what is wanted, SQL', 1], ['Fifth: logic and artificial intelligence', 1]]]] },
      { g: 'B', stem: '', parts: [['Write an algorithm and draw a flowchart to find the smallest of three numbers.', [['Start, stop and input of three numbers', 1], ['Comparison of a with b and c', 1], ['Comparison of b with c', 1], ['Correct symbols: oval, parallelogram, diamond', 1], ['Arrows with Yes and No, and three outputs', 1]]]] },
      { g: 'B', stem: '', parts: [['What are low level, high level and 4GL languages? Give two examples of each kind or one good point.', [['Low level: close to the machine; machine and assembly language', 1], ['Low level is fast but depends on one type of CPU', 1], ['High level: close to English; C and Java', 1], ['High level is easy and works on other machines after translation', 1], ['4GL: we say what we want, not how, such as SQL', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a control structure? Explain its three types with a diagram or example.', [['The pattern that decides which statement runs next', 1], ['Sequence: one after another', 1], ['Selection: one way is chosen by a condition', 1], ['Iteration: statements are repeated while a condition is true', 1], ['Correct diagram or example for them', 1]]]] },
      { g: 'B', stem: '', parts: [['Write an algorithm and draw a flowchart to print the multiplication table of a number.', [['Start, stop and input of n', 1], ['i = 1 before the loop', 1], ['Test: i not more than 10, in a diamond', 1], ['Print n × i and then add 1 to i', 1], ['Arrow goes back to the test; correct symbols', 1]]]] },
      { g: 'B', stem: '', parts: [['What is BCD? Write 59 in BCD and in absolute binary. Why was Unicode made?', [['Each decimal digit is written with its own 4 bits', 1], ['BCD of 59 is 0101 1001', 1], ['Absolute binary of 59 is 111011', 1], ['ASCII has only 128 characters, mostly English', 1], ['Unicode has a code for the letters of all languages, such as Nepali', 1]]]] },
      { g: 'C', stem: '', parts: [['What is a flowchart? Draw any four symbols with their use.', [['A picture of the steps with standard symbols', 1], ['Oval for start and stop; parallelogram for input and output', 1], ['Rectangle for process; diamond for decision', 1]]], ['Write an algorithm and draw a flowchart to input the marks of five subjects and find the total and percentage.', [['Start and input of five marks', 1], ['total is the sum of the five', 1], ['percent = total / 5 when full marks are 100 each', 1], ['Output of total and percent, stop', 1], ['Flowchart with correct symbols and arrows', 1]]]] }],
    doubts: [
      ['Why not write everything in machine language if it is fastest?', 'machine language kina nalekhne fast huda pani', 'Who has to read it?', ['People make many mistakes with 0 and 1.', 'It works on one type of CPU only.', 'Compilers now make very fast code.'], 'It is very hard to write, read and correct, and it must be written again for another CPU. High level languages save people’s time.', ['Which low level language uses words?', 'Assembly language.'], 'languages'],
      ['Algorithm, pseudocode, program: what is the difference?', 'algorithm pseudocode program farak', 'Which one can the computer run?', ['Algorithm: steps in plain sentences.', 'Pseudocode: looks like a program but has no fixed grammar.', 'Program: exact grammar of one language.'], 'The algorithm is the idea, the pseudocode is the plan, and the program is the final work that a computer can run.', ['Can two programs come from one algorithm?', 'Yes, in two languages.'], 'design'],
      ['Why is 25 in BCD longer than in binary?', 'bcd ra binary farak 25 kina lamo', 'Does BCD use all sixteen patterns of 4 bits?', ['BCD keeps each digit in 4 bits.', 'Patterns 1010 to 1111 are never used.', 'So space is wasted.'], 'BCD wastes six of sixteen patterns for each digit, but it is easy to show on calculators and clocks.', ['BCD of 7?', '0111.'], 'codes'],
      ['What is the difference between a linker and a loader?', 'linker ra loader ma farak', 'One builds the file, the other runs it.', ['The compiler makes object code.', 'The linker joins it with library code.', 'The loader copies the finished file into RAM.'], 'The linker makes the executable file; the loader puts it into memory.', ['Which one is used each time you run a program?', 'The loader.'], 'levels'],
      ['Is Python compiled or interpreted? What about Java?', 'python java compiler ki interpreter bytecode', 'Is there a step in the middle?', ['Python is normally run by an interpreter.', 'Java is first compiled to bytecode, and a virtual machine runs the bytecode.', 'So Java uses both ways.'], 'Compiling or interpreting is the way a language is run, not a law of the language. For the exam: C is compiled, Python is interpreted, Java uses both.', ['What does the Java compiler make?', 'Bytecode.'], 'languages'],
      ['Must a flowchart always have one Start and one Stop?', 'flowchart ma start stop kati ota huncha', 'Where does the reader enter, and where does he or she leave?', ['There is exactly one Start.', 'It is best to bring all ways to one Stop.', 'Every way must reach the Stop.'], 'Use one Start and join all ways into one Stop. A way that ends nowhere is a mistake.', ['How many arrows leave a diamond?', 'Two, with the labels Yes and No.'], 'flowcharts']],
    lab: { h: 'Run a flowchart with your finger', p: 'The chart adds 1 + 2 + ... + n. How many times is the diamond asked when n = 4?', v: [['n', 'n', 1, 5, 1, 4, ''], ['s', 'Step', 1, 20, 1, 1, '']],
      out: v => { const x = COMP.flow(v); return [['i', x.i == null ? 'not set' : x.i], ['sum', x.sum == null ? 'not set' : x.sum], ['Box', x.name]]; }, say: v => COMP.flow(v).say },
    acts: [
      { t: 'order', h: 'From idea to program', p: 'What do you do first?', items: ['Understand the problem', 'Write the algorithm', 'Draw the flowchart', 'Write the program', 'Compile and remove syntax errors', 'Test with known values'], why: 'Time spent on the first three steps is saved twice in the last two.' },
      { t: 'sort', h: 'What kind of error?', p: 'Would the compiler find it?', bins: ['Syntax', 'Semantic', 'Runtime'], items: [['A missing semicolon', 0, 'It breaks the grammar.'], ['Area = length + breadth', 1, 'The program runs, but the formula is wrong.'], ['Division by zero', 2, 'It appears when the program runs.'], ['`printf("Hi);` with one quote', 0, 'The quote is not closed.'], ['Loop runs 9 times, not 10', 1, 'The condition is wrong.'], ['The file to open is not there', 2, 'It is found while running.']] },
      { t: 'drill', h: 'ASCII and BCD', p: 'A is 65, a is 97, 0 is 48.', make: r => { const k = r(0, 3), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', i = r(0, 25); if (k === 0) return { q: `ASCII code of ${L[i]} = ?`, a: 65 + i, w: `${L[i]} is letter ${i + 1}, so 65 + ${i} = ${65 + i}.` }; if (k === 1) return { q: `ASCII code of ${L[i].toLowerCase()} = ?`, a: 97 + i, w: `Small letters begin at 97: 97 + ${i} = ${97 + i}.` }; const n = r(11, 99), c = [...String(n)].map(d => (+d).toString(2).padStart(4, '0')); return k === 2 ? { q: `${n} in BCD = ? (8 bits)`, a: c.join(''), w: `${String(n)[0]} = ${c[0]} and ${String(n)[1]} = ${c[1]}.` } : { q: `BCD ${c.join(' ')} = ? in decimal`, a: n, w: `${c[0]} = ${String(n)[0]} and ${c[1]} = ${String(n)[1]}.` }; } }]
  });

  U({
    sub, id: 'c-basics', title: 'C: first programs', art: '🅲', code: 'CDC contents 5.2, structure to input and output',
    out: 'Write C programs with correct structure, data types, variables, operators and input and output functions.',
    why: 'Every C answer needs this skeleton. The header, main, declarations, input and output lines each earn a mark.',
    one: ['Skeleton of every answer: header, main, declare, read, work out, print.', 'Specifiers: d for digits, f for fraction, c for character, s for string.'],
    frames: [[{ k: 0, n: 65, d: 2 }, 'char: the code 65 prints A'], [{ k: 1, n: 7, d: 2 }, 'int: 7 / 2 gives 3'], [{ k: 2, n: 7, d: 2 }, 'float: 7 / 2 gives 3.500000']],
    s: [
      { id: 'structure', h: 'The shape of a C program', d: 'Five lines that you will write a thousand times.', k: [['Header file', 'A file with declarations of ready-made functions, such as stdio.h.'], ['Preprocessor directive', 'A line that begins with # and is handled before compiling, such as `#include`.'], ['main()', 'The function where every C program starts.'], ['Comment', 'A note for people. The compiler skips it.']], b: [
        ['p', 'C was made by <b>Dennis Ritchie</b> at Bell Labs in 1972. It grew out of the language B and was used to write the UNIX operating system. In 1989 it got a standard, ANSI C, so that all compilers speak the same C.'],
        ['list', ['<b>Simple and small:</b> only 32 keywords.', '<b>Structured:</b> sequence, choice and loop, in blocks.', '<b>Fast:</b> it is compiled to machine language.', '<b>Portable:</b> the same source can be compiled on other machines.', '<b>Middle level:</b> easy words as in a high level language, and work near the hardware as in a low level one.', '<b>Rich library:</b> ready-made functions in header files.']],
        ['p', '<b>Weak sides:</b> C does not test whether an array index is too large, and it gives little help with errors while the program runs.'],
        ['code', wrap(R`  /* my first program */
  printf("Namaste, Sunrise!\n");`), 'Namaste, Sunrise!'],
        ['table', ['Line', 'Meaning'], [['`#include <stdio.h>`', 'brings in printf and scanf'], ['`int main()`', 'the program starts here'], ['`{ }`', 'begin and end of a block'], ['`/* ... */` or `//`', 'comment'], ['`printf("...");`', 'shows text'], ['`return 0;`', 'tells the system that all went well']]],
        ['h', 'The order of the parts'],
        ['steps', ['Comment: what the program does (free to leave out).', 'Preprocessor lines: `#include`, `#define`.', 'Global declarations, if needed.', '`int main()` and `{`.', 'Declarations of variables, then the statements.', '`return 0;` and `}`.']],
        ['h', 'What happens to your program'],
        ['fig', D(440, 150, 'From source code to a running program: preprocessor, compiler, linker, executable file', [['t', 48, 24, 'first.c', 'key'], ['r', 10, 38, 76, 28, 'formula', 1], ['t', 48, 57, 'source', 'formula'], ['a', 86, 52, 112, 52], ['r', 114, 38, 92, 28, 'formula', 1], ['t', 160, 57, 'preprocessor', 'formula'], ['a', 206, 52, 232, 52], ['r', 233, 38, 78, 28, 'formula', 1], ['t', 272, 57, 'compiler', 'formula'], ['a', 311, 52, 337, 52], ['r', 338, 38, 96, 28, 'formula', 1], ['t', 386, 57, 'linker', 'formula'], ['a', 386, 66, 386, 104], ['t', 386, 124, 'first.exe', 'key'], ['t', 160, 92, 'puts in', 'dim'], ['t', 160, 110, 'the # lines', 'dim'], ['t', 272, 92, 'C to machine', 'dim'], ['t', 272, 110, 'language', 'dim'], ['t', 48, 92, 'you write it', 'dim'], ['t', 386, 142, 'then it runs', 'example']]), 'You press one key; the computer does these steps.'],
        ['h', 'Preprocessor and header files'],
        ['p', 'The <b>preprocessor</b> works before the compiler. `#include <stdio.h>` is replaced by the text of that file. `#define PI 3.14` puts 3.14 wherever the word PI stands in the program.'],
        ['table', ['Header file', 'Some functions'], [['`stdio.h`', '`printf`, `scanf`, `getchar`, `puts`'], ['`math.h`', '`sqrt`, `pow`, `fabs`, `cbrt`'], ['`string.h`', '`strlen`, `strcpy`, `strcmp`, `strcat`'], ['`ctype.h`', '`toupper`, `tolower`, `isdigit`'], ['`conio.h`', '`clrscr`, `getch` (only old Turbo C and similar)']]],
        ['h', 'A header file of your own'],
        ['code', `/* file school.h */
#define PASS_MARK 35
#define SUBJECTS 6

/* file result.c */
#include <stdio.h>
#include "school.h"
/* now PASS_MARK and SUBJECTS can be used here */`, null, 'Two files. Quotes: the compiler looks first in the folder of the program, then in the system folders. Angle brackets: only in the system folders.'],
        ['p', 'Why do it? In a large project many programs need the same constants and declarations. You write them once and correct them in one place.'],
        ['h', 'Simple and compound statements'],
        ['p', 'A <b>simple statement</b> is one instruction with a semicolon: `x = 5;`. A <b>compound statement</b> (a block) is a group of statements inside `{ }`. C treats a block as one statement, so it can be the body of an `if` or a loop. No semicolon is needed after `}`.'],
        ['mistake', 'Three small things', 'C sees a difference between `Printf` and `printf`. Every statement ends with `;`. No `;` after `#include` or `int main()`.'], ['check', 0], ['check', 1], ['check', 15], ['check', 23]] },
      { id: 'words', h: 'Characters, tokens and names', d: 'From letters to words to sentences.', k: [['Character set', 'All the signs that may be used in a C program.'], ['Token', 'The smallest unit of a program: keyword, identifier, constant, string, operator or special symbol.'], ['Keyword', 'A word with a fixed meaning in C, such as int or while. C has 32 of them.'], ['Identifier', 'A name that the programmer gives to a variable or function.']], b: [
        ['p', 'Nepali has letters, words and sentences. C has characters, tokens and statements.'],
        ['list', ['<b>Letters:</b> A to Z and a to z.', '<b>Digits:</b> 0 to 9.', '<b>Special symbols:</b> `+ - * / % = < > & | ! ; , . ( ) { } [ ] # " \'` and others.', '<b>White space:</b> space, tab, new line.']],
        ['worked', 'Count the tokens', 'How many tokens has `sum = a + 25;` ?', [['`sum` and `a`', 'Two identifiers.'], ['`=` and `+`', 'Two operators.'], ['`25`', 'One constant.'], ['`;`', 'One special symbol.'], ['6 tokens', 'White space between them is not counted.']]],
        ['h', 'The 32 keywords'],
        ['table', ['Group', 'Keywords'], [['Types', '`char int float double void short long signed unsigned`'], ['Choice', '`if else switch case default`'], ['Loops and jumps', '`for while do break continue goto return`'], ['Storage', '`auto static extern register`'], ['Others', '`const volatile sizeof typedef struct union enum`']]],
        ['p', 'All keywords have small letters. You cannot use one as a name.'],
        ['h', 'Rules for a name'],
        ['list', ['Only letters, digits and the underscore.', 'It begins with a letter or an underscore, not with a digit.', 'No space, and no other sign.', 'Not a keyword.', 'Capital and small letters are different: `Total` and `total` are two names.']],
        ['table', ['Name', 'Right or wrong', 'Why'], [['`total`, `roll_no`, `_x1`', 'right', 'letters, digits, underscore'], ['`2nd`', 'wrong', 'begins with a digit'], ['`roll no`', 'wrong', 'has a space'], ['`float`', 'wrong', 'is a keyword'], ['`rs$`', 'wrong', '$ is not allowed by the standard']]],
        ['tip', 'Good names', '`marks` says more than `m`. A good name is a free comment.'],
        ['check', 2], ['check', 14], ['check', 16]] },
      { id: 'types', h: 'Data types and variables', d: 'Boxes of different sizes, each with a name.', k: [['Variable', 'A named place in memory whose value can change.'], ['Data type', 'It tells what kind of value a variable holds and how much memory it needs.'], ['Declaration', 'A statement that gives the type and name of a variable, such as `int age;`.']], b: [
        ['fig', D(440, 150, 'Variables as boxes in memory: a char takes 1 byte, an int 4 bytes, a float 4 bytes, a double 8 bytes', [['r', 30, 46, 22, 34, 'formula', 1], ['t', 41, 64, 'A', 'key'], ['t', 41, 32, 'char', 'example'], ['t', 41, 104, '1 byte', 'dim'], ['r', 82, 46, 88, 34, 'formula', 1], ['l', 104, 72, 104, 80, 'dim'], ['l', 126, 72, 126, 80, 'dim'], ['l', 148, 72, 148, 80, 'dim'], ['t', 126, 64, '17', 'key'], ['t', 126, 32, 'int', 'example'], ['t', 126, 104, '4 bytes', 'dim'], ['r', 186, 46, 88, 34, 'formula', 1], ['l', 208, 72, 208, 80, 'dim'], ['l', 230, 72, 230, 80, 'dim'], ['l', 252, 72, 252, 80, 'dim'], ['t', 230, 64, '5.6', 'key'], ['t', 230, 32, 'float', 'example'], ['t', 230, 104, '4 bytes', 'dim'], ['r', 290, 46, 128, 34, 'formula', 1], ['l', 306, 72, 306, 80, 'dim'], ['l', 322, 72, 322, 80, 'dim'], ['l', 338, 72, 338, 80, 'dim'], ['l', 354, 72, 354, 80, 'dim'], ['l', 370, 72, 370, 80, 'dim'], ['l', 386, 72, 386, 80, 'dim'], ['l', 402, 72, 402, 80, 'dim'], ['t', 354, 64, '0.333…', 'key'], ['t', 354, 32, 'double', 'example'], ['t', 354, 104, '8 bytes', 'dim']]), 'Usual sizes today. The type decides how large the box is and how its bits are read.'],
        ['table', ['Type', 'Holds', 'Usual size', 'Specifier'], [['`char`', 'one character', '1 byte', '`%c`'], ['`int`', 'whole number', '4 bytes', '`%d`'], ['`float`', 'decimal, about 6 digits', '4 bytes', '`%f`'], ['`double`', 'decimal, about 15 digits', '8 bytes', '`%lf`']]],
        ['table', ['Kind', 'Types'], [['Primary (basic)', '`char`, `int`, `float`, `double`, `void` (no value)'], ['Derived', 'arrays and others made from the basic types'], ['User-defined', '`struct`, `union`, `enum` (Class 12)']]],
        ['h', 'Declare, give a value, change it'],
        ['code', `int age;            /* declare */
age = 17;           /* give a value */
int a = 5, b = 9;   /* both at once */
age = age + 1;      /* change it: 18 */`, null, 'A variable must be declared before it is used.'],
        ['code', wrap(R`  int age = 17;
  float height = 5.6;
  char grade = 'A';
  const float PI = 3.14;
  printf("%d %.1f %c %.2f", age, height, grade, PI);`), '17 5.6 A 3.14', '`%.1f` shows one digit after the point.'],
        ['h', 'Qualifiers: short, long, signed, unsigned'],
        ['table', ['Type', 'Bytes', 'Range', 'Specifier'], [['`char`', '1', '-128 to 127', '`%c`'], ['`unsigned char`', '1', '0 to 255', '`%c`'], ['`short int`', '2', '-32,768 to 32,767', '`%d`'], ['`unsigned short`', '2', '0 to 65,535', '`%u`'], ['`int` (4 bytes)', '4', '-2,147,483,648 to 2,147,483,647', '`%d`'], ['`unsigned int` (4 bytes)', '4', '0 to 4,294,967,295', '`%u`'], ['`long int`', '4 or 8', 'at least that of a 4-byte int', '`%ld`'], ['`float`', '4', 'about 3.4 × 10^{-38} (exactly 1.2 × 10^{-38}) to 3.4 × 10^{38}', '`%f`'], ['`double`', '8', 'about 1.7 × 10^{-308} (exactly 2.2 × 10^{-308}) to 1.7 × 10^{308}', '`%lf`']]],
        ['p', 'Old Turbo C gives 2 bytes for `int`, with the range -32,768 to 32,767. Today’s compilers use 4 bytes. Say which one you mean in the exam.'],
        ['worked', 'Where does the range come from?', 'A signed whole number has 2 bytes. What is its range?', [['2 bytes = 16 bits, so 2^{16} = 65,536 different patterns', 'Each bit is 0 or 1.'], ['Half for the negative numbers: -32,768 to -1', '65,536 ÷ 2 = 32,768.'], ['Half for zero and the positive ones: 0 to 32,767', 'Zero takes one place, so the top is one smaller.'], ['unsigned: 0 to 65,535', 'No negative numbers, so the top is twice as high.']]],
        ['h', 'sizeof'],
        ['code', wrap(R`  printf("%d %d %d %d", (int)sizeof(char), (int)sizeof(int),
         (int)sizeof(float), (int)sizeof(double));`), '1 4 4 8', '`sizeof` is an operator that gives the number of bytes a type or variable takes. These sizes are the usual ones on today’s computers; old 16-bit compilers such as Turbo C give 2 for int. `(int)` is there because sizeof gives an unsigned type and `%d` needs an int.'],
        ['mistake', 'A number that is too big', 'If a value does not fit in its type, the program does not warn you. It simply gives a wrong number. Choose `long` or `double` for big values.'],
        ['check', 3], ['check', 7]] },
      { id: 'constants', h: 'Constants and escape sequences', d: 'Values that never change.', k: [['Constant', 'A value that does not change while the program runs.'], ['Symbolic constant', 'A name given to a value with #define.'], ['Escape sequence', 'A backslash and a letter that stand for one special character, such as `\\n`.']], b: [
        ['table', ['Kind of constant', 'Example'], [['Integer', '`25`, `-4`'], ['Real (floating)', '`3.14`, `2.5e3` (that is 2500)'], ['Character', '`\'A\'` in single quotes, one character'], ['String', '`"Nepal"` in double quotes'], ['Symbolic', '`#define PI 3.14`'], ['Declared', '`const int MAX = 100;`'], ['Escape', '`\\n`']]],
        ['h', 'Why use a named constant?'],
        ['code', wrap(R`  float bill = 1000;
  printf("VAT = %.2f\n", bill * VAT / 100);
  printf("Total = %.2f", bill + bill * VAT / 100);`, '#define VAT 13\n'), 'VAT = 130.00\nTotal = 1130.00', 'If the rate changes, you correct one line. The name also explains the number.'],
        ['table', ['Point', '#define', 'const'], [['Work done by', 'the preprocessor', 'the compiler'], ['Has a type', 'no', 'yes'], ['Semicolon, =', 'no', 'yes'], ['Example', '`#define MAX 100`', '`const int MAX = 100;`']]],
        ['mistake', '#define has no semicolon', '`#define PI 3.14;` puts the semicolon into every place where PI is used. Write it without one and without `=`.'],
        ['h', 'Escape sequences'],
        ['table', ['Sign', 'Meaning'], [['`\\n`', 'new line'], ['`\\t`', 'tab, a wide space'], ['`\\b`', 'one step back'], ['`\\r`', 'back to the start of the line'], ['`\\a`', 'a beep'], ['`\\\\`', 'a backslash'], ['`\\"` and `\\\'`', 'a quote'], ['`\\0`', 'null, the end of a string']]],
        ['code', wrap(R`  printf("Ram\tSita\n");
  printf("\"Nepal\" 50%%\n");
  printf("C:\\class11");`), 'Ram\tSita\n"Nepal" 50%\nC:\\class11', 'To print one %, write %%.'],
        ['check', 12]] },
      { id: 'scope', h: 'Local and global variables', d: 'Where a variable can be seen.', k: [['Local variable', 'A variable declared inside a block or function; it can be used only there.'], ['Global variable', 'A variable declared outside every function; all parts of the program can use it.'], ['Scope', 'The part of a program where a name can be used.']], b: [
        ['p', 'Your class monitor is known in your class only: <b>local</b>. The principal is known in the whole school: <b>global</b>.'],
        ['code', wrap(R`  int x = 5;
  {
    int y = 3;
    printf("%d %d %d\n", g, x, y);
  }
  printf("%d", x);`, 'int g = 10;\n'), '10 5 3\n5', '`g` is global, `x` is local to main, `y` is local to the inner block and cannot be used outside it.'],
        ['table', ['Point', 'Local', 'Global'], [['Declared', 'Inside a block', 'Outside all functions'], ['Seen by', 'That block only', 'The whole program'], ['Lives', 'While the block runs', 'While the program runs'], ['Value if not given', 'Unknown (garbage)', '0']]],
        ['h', 'The same name twice'],
        ['code', wrap(R`  printf("%d ", x);
  {
    int x = 5;
    printf("%d ", x);
  }
  printf("%d", x);`, 'int x = 10;\n'), '10 5 10', 'Inside the block the local x hides the global x. After the block the global one is seen again.'],
        ['p', '<b>Which is better?</b> Use local variables when you can. A global one can be changed from anywhere, and then an error is hard to find.'],
        ['mistake', 'Using a local variable before it has a value', '`int sum; sum = sum + 5;` adds 5 to rubbish. Write `int sum = 0;`.'],
        ['check', 9], ['check', 11]] },
      { id: 'io', h: 'Input and output', d: 'scanf asks, printf tells.', k: [['Format specifier', 'A sign such as `%d` that tells printf or scanf the type of a value.'], ['Formatted function', 'An input or output function that uses format specifiers: printf and scanf.'], ['Unformatted function', 'A function that reads or shows only characters or strings: getchar, putchar, gets, puts.']], b: [
        ['code', wrap(R`  float p, t, r, si;
  printf("Enter P, T and R: ");
  scanf("%f %f %f", &p, &t, &r);
  si = p * t * r / 100;
  printf("SI = %.2f", si);`), 'Enter P, T and R: SI = 1000.00', 'Simple interest. The user typed 5000 2 10.', '5000 2 10'],
        ['p', 'The sign <b>&amp;</b> gives the <b>address</b> of the variable. scanf needs to know where to put the value, like a postman.'],
        ['code', `printf("control string", value1, value2);
scanf("control string", &variable1, &variable2);`, null, 'The syntax. One specifier for each value, in the same order.'],
        ['h', 'Format specifiers'],
        ['table', ['Specifier', 'For'], [['`%d` or `%i`', '`int`'], ['`%u`', '`unsigned int`'], ['`%ld`', '`long int`'], ['`%f`', '`float`'], ['`%lf`', '`double` in scanf (printf takes `%f` or `%lf`)'], ['`%c`', '`char`'], ['`%s`', 'a string'], ['`%e`', 'power-of-ten form: 1.234568e+04'], ['`%o`, `%x`', 'octal, hexadecimal'], ['`%%`', 'the sign % itself']]],
        ['code', wrap(R`  int n = 65;
  printf("%d %c %o %x", n, n, n, n);`), '65 A 101 41', 'One value, four faces. The specifier decides how the bits are shown.'],
        ['h', 'Width and digits'],
        ['code', wrap(R`  printf("[%5d]\n[%-5d]\n[%05d]\n", 42, 42, 42);
  printf("[%8.2f]\n[%.3f]", 3.14159, 3.14159);`), '[   42]\n[42   ]\n[00042]\n[    3.14]\n[3.142]', '`%5d`: 5 places, at the right. `-`: at the left. `0`: filled with zeros. `%8.2f`: 8 places in all, 2 after the point.'],
        ['h', 'One character, one line'],
        ['table', ['Function', 'Work', 'Kind'], [['`printf`, `scanf`', 'values with specifiers', 'formatted'], ['`getchar()`', 'reads one character', 'unformatted'], ['`putchar(c)`', 'shows one character', 'unformatted'], ['`gets(s)`', 'reads a line, with spaces', 'unformatted'], ['`puts(s)`', 'shows a string and goes to a new line', 'unformatted'], ['`getch()`, `getche()`', 'read a key without Enter (conio.h)', 'unformatted, not standard']]],
        ['code', wrap(R`  char c;
  c = getchar();
  putchar(c);
  putchar('!');
  puts(" Thank you");`), 'A! Thank you', 'The user typed A.', 'A'],
        ['p', '`gets` cannot stop a user from typing too much, so the new C standard removed it. School programs still use it; `fgets` is the safe way.'],
        ['mistake', '& is forgotten', '`scanf("%d", n);` is the most common error of the year. Write `&n`. Only a string needs no &.'],
        ['mistake', 'Wrong specifier', '`printf("%d", 3.5)` does not print 3. The result is rubbish. Match every type with its specifier.'],
        ['check', 4], ['check', 17], ['check', 18], ['check', 22]] },
      { id: 'operators', h: 'Operators', d: 'The small signs that do all the work.', k: [['Operator', 'A sign that tells the computer to do an operation, such as a calculation or a comparison.'], ['Operand', 'A value on which an operator works.'], ['Expression', 'Operators and operands that give one value, such as `a + 2 * b`.'], ['Precedence', 'The rule that says which operator works first.'], ['Associativity', 'The rule for operators of the same rank: from left to right, or from right to left.']], b: [
        ['table', ['Kind', 'Operators', 'Example'], [['Arith\u00ADmetic', '`+ - * / %`', '`7 % 3` is 1'], ['Rela\u00ADtional', '`< <= > >= == !=`', '`5 > 3` is 1'], ['Logical', '`&& || !`', '`a > 0 && b > 0`'], ['Assign\u00ADment', '`= += -= *= /=`', '`s += 5` is `s = s + 5`'], ['Unary', '`++ -- -`', '`i++`'], ['Condi\u00ADtional', '`? :`', '`a > b ? a : b`']]],
        ['p', 'By the number of operands: <b>unary</b> has one (`-a`, `!a`, `i++`), <b>binary</b> has two (`a + b`), <b>ternary</b> has three (`? :`).'],
        ['h', 'Arithmetic'],
        ['code', wrap(R`  int a = 7, b = 2;
  printf("%d %d %.2f\n", a / b, a % b, (float)a / b);
  printf("%d %d\n", a++, a);
  printf("%d\n", 2 + 3 * 4);
  printf("%d", a > b ? a : b);`).replace('printf("%d %d\\n", a++, a);', 'printf("%d ", a++);\n  printf("%d\\n", a);'), '3 1 3.50\n7 8\n14\n8', 'int ÷ int throws the fraction away. `a++` gives the old value first, then adds 1.'],
        ['p', '`%` works with whole numbers only. It finds the last digit (`n % 10`) and tests for even numbers (`n % 2 == 0`).'],
        ['h', 'Relational and logical'],
        ['code', wrap(R`  int a = 5, b = 0;
  printf("%d %d %d\n", a > b, a == b, a != b);
  printf("%d %d %d", a && b, a || b, !a);`), '1 0 1\n0 1 0', 'True is shown as 1 and false as 0.'],
        ['table', ['A', 'B', '`A && B`', '`A || B`', '`!A`'], [['0', '0', '0', '0', '1'], ['0', '1', '0', '1', '1'], ['1', '0', '0', '1', '0'], ['1', '1', '1', '1', '0']]],
        ['h', 'Assignment'],
        ['code', wrap(R`  int a = 5;
  a += 3;
  printf("%d ", a);
  a -= 2;
  printf("%d ", a);
  a *= 4;
  printf("%d ", a);
  a /= 5;
  printf("%d ", a);
  a %= 3;
  printf("%d", a);`), '8 6 24 4 1', '`a += 3` is a short form of `a = a + 3`.'],
        ['h', 'Precedence'],
        ['table', ['Rank', 'Operators', 'Works from'], [['1', '`( )`', 'left'], ['2', '`! ++ --`, unary `-`, cast, `sizeof`', 'right'], ['3', '`* / %`', 'left'], ['4', '`+ -`', 'left'], ['5', '`< <= > >=`', 'left'], ['6', '`== !=`', 'left'], ['7', '`&&`', 'left'], ['8', '`||`', 'left'], ['9', '`? :`', 'right'], ['10', '`= += -= *= /= %=`', 'right']]],
        ['worked', 'Step by step', 'Find 10 + 6 / 4 * 2 - 7 % 3, all int.', [['6 / 4 = 1', '/, * and % have the same rank: go from the left. The fraction is lost.'], ['1 * 2 = 2', 'Next from the left.'], ['7 % 3 = 1', 'The remainder.'], ['10 + 2 - 1 = 11', 'Now + and -.']]],
        ['mistake', '= and ==', '`=` puts a value into a variable. `==` asks whether two values are equal. `if (a = 5)` is always true.'],
        ['tip', 'When you are not sure', 'Write brackets. They cost nothing and make the order clear.'], ['check', 5], ['check', 6], ['check', 19], ['check', 21]] },
      { id: 'ops-more', h: 'Ternary, increment and type casting', d: 'Small tools that exam questions name.', k: [['Ternary operator', 'The operator ? : which takes three operands: condition ? value if true : value if false.'], ['Type casting', 'Changing the type of a value for one use by writing the new type in brackets.']], b: [
        ['h', 'The ternary operator'],
        ['p', 'Also called the <b>conditional operator</b>. It is a short `if-else` that gives a value.'],
        ['code', wrap(R`  int m = 40;
  printf("%s", m >= 35 ? "Pass" : "Fail");`), 'Pass', 'Condition, question mark, value if true, colon, value if false.'],
        ['h', 'Increment and decrement'],
        ['code', wrap(R`  int a = 8, b = 13;
  int big = a > b ? a : b;
  int i = 5, j;
  j = ++i;
  printf("%d %d %d", big, i, j);`), '13 6 6', '`++i` adds first and then gives the value; `i++` gives the old value first.'],
        ['table', ['Statement', 'j', 'i after it (i was 5)'], [['`j = i++;`', '5', '6'], ['`j = ++i;`', '6', '6'], ['`j = i--;`', '5', '4'], ['`j = --i;`', '4', '4']]],
        ['h', 'Type conversion'],
        ['p', '<b>Implicit</b> conversion is done by C itself: in `int + float` the int becomes a float. <b>Explicit</b> conversion (casting) is written by you: `(float) total / 5`.'],
        ['code', wrap(R`  int x;
  float y;
  x = 7.9;
  y = 7;
  printf("%d %.1f", x, y);`), '7 7.0', 'Implicit: the box decides. The int box cuts off the fraction; it does not round.'],
        ['code', wrap(R`  int a = 7, b = 2;
  printf("%d\n", a / b);
  printf("%.1f", (float) a / b);`), '3\n3.5', '<b>Type casting</b> changes the type of a value for one use: `(float) a` makes 7 into 7.0 before dividing, so the answer keeps its decimal part. Without it, int ÷ int drops the decimals.'],
        ['mistake', 'Casting too late', '`(float)(a / b)` divides first, as int, and gives 3.0. Write `(float) a / b`.'],
        ['h', 'The library math.h'],
        ['table', ['Library function (math.h)', 'Gives'], [['`sqrt(x)`', 'square root'], ['`cbrt(x)`', 'cube root'], ['`pow(x, y)`', 'x to the power y'], ['`fabs(x)`', 'size of a real number']]],
        ['p', '`cbrt` came into C in 1999, so old Turbo C does not have it. There, write `pow(x, 1.0 / 3)`. `sin(x)` and `cos(x)` need the angle in radians.'],
        ['code', wrap(R`  float n = 64;
  printf("%.0f %.0f %.0f", sqrt(n), cbrt(n), pow(2, 5));`, '#include <math.h>\n'), '8 4 32', 'Square root, cube root and power.'],
        ['check', 10], ['check', 8], ['check', 13], ['check', 20]] },
      { id: 'formulas', h: 'Formula programs', d: 'Read, work out, print: six programs of one family.', k: [['Desk check', 'Working out an answer by hand to test a program.']], b: [
        ['steps', ['Write the formula.', 'Declare one variable for each letter; use `float` if there can be a fraction.', 'Read the known values with `scanf`.', 'Write the formula in C: every × needs a `*`.', 'Print the answer, and test it by hand.']],
        ['h', 'Sum and average'],
        ['code', wrap(R`  float a, b, c, sum, avg;
  scanf("%f %f %f", &a, &b, &c);
  sum = a + b + c;
  avg = sum / 3;
  printf("Sum = %.2f\nAverage = %.2f", sum, avg);`), 'Sum = 20.00\nAverage = 6.67', 'The user typed 5 7 8.', '5 7 8'],
        ['h', 'Circle'],
        ['code', wrap(R`  float r, area, c;
  scanf("%f", &r);
  area = PI * r * r;
  c = 2 * PI * r;
  printf("Area = %.2f\nCircumference = %.2f", area, c);`, '#define PI 3.14\n'), 'Area = 153.86\nCircumference = 43.96', 'The user typed 7.', '7'],
        ['h', 'Square root and cube root'],
        ['code', wrap(R`  float n;
  scanf("%f", &n);
  printf("Square root = %.2f\n", sqrt(n));
  printf("Cube root = %.2f", cbrt(n));`, '#include <math.h>\n'), 'Square root = 27.00\nCube root = 9.00', 'The user typed 729.', '729'],
        ['h', 'Simple interest and net amount'],
        ['code', wrap(R`  float p, t, r, si, a;
  scanf("%f %f %f", &p, &t, &r);
  si = p * t * r / 100;
  a = p + si;
  printf("Interest = %.2f\nAmount = %.2f", si, a);`), 'Interest = 2400.00\nAmount = 12400.00', '10000 × 3 × 8 ÷ 100 = 2400. The user typed 10000 3 8.', '10000 3 8'],
        ['h', 'Celsius to Fahrenheit'],
        ['code', wrap(R`  float c, f;
  scanf("%f", &c);
  f = 1.8 * c + 32;
  printf("%.1f C = %.1f F", c, f);`), '37.0 C = 98.6 F', 'The user typed 37.', '37'],
        ['mistake', '9 / 5 in C', '`f = 9 / 5 * c + 32` gives a wrong answer, because `9 / 5` is 1. Write 1.8 or `9.0 / 5`.'],
        ['h', 'Distance'],
        ['code', wrap(R`  float u, a, t, s;
  scanf("%f %f %f", &u, &a, &t);
  s = u * t + 0.5 * a * t * t;
  printf("s = %.2f m", s);`), 's = 45.00 m', 'By hand: 5 × 5 + ½ × 1.6 × 25 = 45. The user typed 5 1.6 5.', '5 1.6 5'],
        ['p', 'Write ½ as `0.5` or `1.0 / 2`. `1 / 2` is 0 in C, and then the second part is lost.'],
        ['tip', 'All of them in one minute', 'Only the formula line and the names change. Learn the shape, not six programs.']] }],
    quiz: [
      ['Where does every C program start?', ['In `main()`', 'It is called by the system.'], ['At the first comment', 'Comments are skipped.'], ['In `printf`', 'It is called from main.'], ['In `stdio.h`', 'It only has declarations.']],
      ['Which header file is needed for `printf`?', ['`stdio.h`', 'Standard input and output.'], ['`math.h`', 'It has sqrt and pow.'], ['`string.h`', 'It has strlen and strcpy.'], ['`main.h`', 'There is no such standard file.']],
      ['Which is a valid name for a variable?', ['`total_1`', 'Letters, underscore and digit.'], ['`1total`', 'It begins with a digit.'], ['`total marks`', 'A space is not allowed.'], ['`while`', 'It is a keyword.']],
      ['The specifier for a float is', ['`%f`', 'f for fraction.'], ['`%d`', 'This is for int.'], ['`%c`', 'This is for char.'], ['`%s`', 'This is for a string.']],
      ['What is wrong in `scanf("%d", n);`?', ['& is missing before n', 'scanf needs the address.'], ['`%d` must be `%f`', 'It depends on the type, and int uses %d.'], ['the semicolon', 'The semicolon is correct.'], ['nothing', 'The value would go to a wrong place.']],
      ['The value of `17 % 5` is', ['2', '% gives the remainder.'], ['3', 'This is 17 / 5 in whole numbers.'], ['3.4', 'This is true division.'], ['85', 'This is 17 × 5.']],
      ['The value of `9 / 2` in C is', ['4', 'Both are int, so the fraction is lost.'], ['4.5', 'You need 9.0 / 2 for this.'], ['5', 'C does not round.'], ['1', 'This is 9 % 2.']],
      ["In C, what does `sizeof(char)` give?", ["1", "A char always takes 1 byte."], ["2", "No standard C type is defined to be 2 bytes in this way."], ["4", "That is the usual size of int and float."], ["8", "That is the usual size of double."]],
      ["What does this C code print? `printf(\"%.1f\", (float)7 / 2);`", ["3.5", "(float)7 makes 7 a float, so the division keeps the decimal."], ["3.0", "That happens with (float)(7 / 2): the int division is done first."], ["3", "%.1f always prints one decimal place."], ["4.0", "C does not round 3.5 up in this division."]],
      ['A variable declared outside all functions is', ['global', 'Every function of the file can use it.'], ['local', 'A local one is inside a block.'], ['a constant', 'Its value can still change.'], ['a symbolic constant', 'That is made with #define.']],
      ['If i = 4, then after j = i++; the values are', ['j = 4 and i = 5', 'The old value is used first, then 1 is added.'], ['j = 5 and i = 5', 'That is what ++i gives.'], ['j = 4 and i = 4', 'i is increased by 1.'], ['j = 5 and i = 4', 'i++ changes i, not the other way.']],
      ['A local variable that has not been given a value contains', ['an unknown (garbage) value', 'C does not set it.'], ['always 0', 'Only global and static ones start at 0.'], ['always 1', 'There is no such rule.'], ['a space', 'Its bits are whatever was in memory.']],
      ['Which is a correct symbolic constant?', ['#define PI 3.14', 'No = and no semicolon.'], ['#define PI = 3.14;', 'The = and ; become part of the replacement.'], ['define PI 3.14', 'The # is missing.'], ['constant PI 3.14', 'constant is not a C word.']],
      ['sqrt(81) is declared in', ['math.h', 'It holds the maths functions.'], ['string.h', 'It holds string functions.'], ['stdio.h', 'It holds input and output functions.'], ['conio.h', 'It holds console functions of old compilers.']],
      ['Which of these is a valid variable name?', ['total_1', 'Letters, digits and underscore, not starting with a digit.'], ['1total', 'It starts with a digit.'], ['total 1', 'It has a space.'], ['float', 'It is a keyword.']],
      ['What happens to the lines that begin with # ?', ['they are handled before compiling', 'The preprocessor does this work.'], ['they are skipped like comments', 'Comments are skipped, but #include brings in a file.'], ['they run at the end', 'They are not statements that run.'], ['they are printed', 'Only printf and puts print.']],
      ['Which group has only keywords?', ['int, while, return', 'All three belong to the 32 words of C.'], ['int, main, while', 'main is the name of a function.'], ['printf, for, if', 'printf is a library function.'], ['float, total, else', 'total is a name made by a programmer.']],
      ['What does `printf("%5d", 42);` print?', ['three spaces and then 42', 'The value takes 5 places, at the right side.'], ['42 and then three spaces', 'This is what %-5d does.'], ['00042', 'This is what %05d does.'], ['42000', 'The width never changes the value.']],
      ['What does `printf("%.2f", 3.14159);` print?', ['3.14', 'Two digits after the point.'], ['3.142', 'This has three digits.'], ['3.14159', 'The precision .2 cuts it, with rounding.'], ['3', 'The point and two digits are kept.']],
      ['The value of `10 + 6 / 4 * 2` for whole numbers in C is', ['12', '6 / 4 is 1, then 1 * 2 = 2, then 10 + 2.'], ['13', 'This keeps the fraction of 6 / 4.'], ['8', 'The + is not done first.'], ['32', 'The + is not done first.']],
      ['`int x; x = 7.9;` What is in x?', ['7', 'The fraction is cut off; C does not round.'], ['8', 'There is no rounding.'], ['7.9', 'An int cannot hold a fraction.'], ['0', 'The whole part stays.']],
      ['If a = 5 and b = 0, what is the value of `a && b`?', ['0', 'Both must be true, and b is 0 (false).'], ['1', 'This is a || b.'], ['5', 'A logical operator gives only 1 or 0.'], ['50', 'No numbers are joined.']],
      ['Which function reads a single character?', ['getchar()', 'It takes no value inside the brackets.'], ['putchar()', 'It shows a character.'], ['puts()', 'It shows a line of text.'], ['gets()', 'It reads a whole line.']],
      ['For what is a user-defined header file included?', ['to use your own constants or declarations in many programs', 'It is written as `#include "my.h"`.'], ['to make the program run faster', 'The speed does not change.'], ['to replace main()', 'Every program still needs main().'], ['to print the result', 'printf does this.']]
    ],
    cards: [['Who made C?', 'Dennis Ritchie, 1972'], ['How many keywords in C (ANSI)?', '32'], ['Specifier for a character?', '`%c`'], ['What does `&` mean in scanf?', 'Address of the variable'], ['`x += 3` means?', '`x = x + 3`'], ['Escape sequence for a new line?', '`\\n`'], ["sizeof(char) in C?", "1 byte"], ["Type casting example that keeps the decimal?", "(float)7 / 2 gives 3.5"], ["#include \"myfuns.h\" vs #include <stdio.h>?", "Double quotes look in the program’s own folder first; angle brackets look in the standard folder."],
      ['Ternary operator form', 'condition ? a : b'], ['Header for sqrt and pow', 'math.h'],
      ['Smallest unit of a C program?', 'Token'], ['Six kinds of tokens?', 'Keyword, identifier, constant, string, operator, special symbol'], ['What does the preprocessor do?', 'Handles the lines with # before compiling'], ['Range of a 2-byte int?', '-32768 to 32767'], ['`%6.2f` means?', '6 places in all, 2 after the point'], ['Which operator works last?', 'Assignment ='], ['The number of bytes of a type?', '`sizeof(type)`'], ['Celsius to Fahrenheit in C?', '`f = 1.8 * c + 32;`']],
    exam: [
      { g: 'B', stem: '', parts: [['Write a C program to read the radius of a circle and print its area.', [['`#include <stdio.h>` and `main()`', 1], ['Declares `float r, a;`', 1], ['Reads with `scanf("%f", &r);`', 1], ['Works out `a = 3.14 * r * r;`', 1], ['Prints with `printf("%.2f", a);`', 1]], ['code', wrap(R`  float r, a;
  printf("Radius: ");
  scanf("%f", &r);
  a = 3.14 * r * r;
  printf("Area = %.2f", a);`), 'Radius: Area = 78.50', 'With the radius 5.', '5']]] },
      { g: 'B', stem: '', parts: [['What is an operator? Explain any four types of operators in C with examples.', [['A sign that tells the computer to do an operation', 1], ['Arithmetic: `a + b`', 1], ['Relational: `a > b`', 1], ['Logical: `a > 0 && b > 0`', 1], ['Assignment, unary or conditional, with an example', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a data type? Write the four basic data types with size and specifier.', [['It tells what kind of value a variable holds and how much memory it needs', 1], ['`char`, 1 byte, `%c`', 1], ['`int`, 2 or 4 bytes, `%d`', 1], ['`float`, 4 bytes, `%f`', 1], ['`double`, 8 bytes, `%lf`', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between local and global variables. What is a symbolic constant?', [['Local: declared inside a block, used only there', 1], ['Global: declared outside functions, used everywhere', 1], ['Local value unknown if not given; global is 0', 1], ['Symbolic constant: a name given to a value', 1], ['Example: #define PI 3.14', 1]]]] },
      { g: 'B', stem: '', parts: [['What is the ternary operator? Write a program that uses it to print the larger of two numbers.', [['Operator ? : with three operands', 1], ['Form: condition ? a : b', 1], ['Declare and read two integers', 1], ['big = a > b ? a : b', 1], ['Print the result with printf', 1]]]] },
      { g: 'C', stem: '', parts: [['Explain the structure of a C program with an example.', [['Header lines with # come first', 1], ['Global declarations, if any', 1], ['`main()`, where the program starts, with { }', 1], ['Declarations, statements and `return 0;`', 1]]], ['What is a header file? Name three with one function of each.', [['A file with declarations of ready-made functions', 1], ['`stdio.h`: printf', 1], ['`math.h`: sqrt', 1], ['`string.h`: strlen', 1]]]] },
      { g: 'B', stem: '', parts: [['Write a C program to read three numbers and print their sum and average.', [['Header and main', 1], ['Declares three numbers, sum and a float average', 1], ['Reads them with scanf and &', 1], ['`sum = a + b + c;` and `avg = sum / 3;`', 1], ['Prints both', 1]], ['code', wrap(R`  float a, b, c, sum, avg;
  scanf("%f %f %f", &a, &b, &c);
  sum = a + b + c;
  avg = sum / 3;
  printf("Sum = %.2f\n", sum);
  printf("Average = %.2f", avg);`), 'Sum = 40.00\nAverage = 13.33', 'With the numbers 10, 14, 16.', '10 14 16']]] },
      { g: 'B', stem: '', parts: [['What is type casting? Differentiate between implicit and explicit conversion with examples.', [['Changing the type of a value', 1], ['Implicit: C does it by itself', 1], ['Example: int + float gives float', 1], ['Explicit: the programmer writes the type in brackets', 1], ['Example: `(float) 7 / 2` gives 3.5', 1]]]] },
      { g: 'B', stem: '', parts: [['Explain any four input and output functions of C with examples.', [['Input reads data; output shows it; they need stdio.h', 1], ['`printf("%d", n);` formatted output', 1], ['`scanf("%d", &n);` formatted input', 1], ['`getchar()` reads one character, or `gets(s)` a line', 1], ['`putchar(c)` shows one character, or `puts(s)` a line', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a token? Explain the rules for naming an identifier, with two right and two wrong names.', [['Token: the smallest unit of a program', 1], ['Only letters, digits and underscore; begins with a letter or underscore', 1], ['No space and not a keyword', 1], ['Right: `total`, `roll_no`', 1], ['Wrong: `2nd`, `float`, with the reason', 1]]]] }],
    doubts: [
      ['Why does 5/2 give 2 and not 2.5?', '5/2 2 kina auncha 2.5 hunu parne integer division', 'What are the types of 5 and 2?', ['Both are int.', 'int ÷ int gives int.', 'Make one of them a decimal: 5.0/2 or (float)5/2.'], 'C throws away the fraction when both numbers are int. Change one to float to keep it, and print the answer with `%f`, not `%d`.', ['What is 7/2.0?', '3.5.'], 'operators'],
      ['What is the difference between a++ and ++a?', 'a++ ra ++a farak increment', 'Which happens first: use or add?', ['a++ : use the old value, then add 1.', '++a : add 1, then use the new value.', 'Alone on a line they do the same.'], 'Post-increment gives the old value to the expression. Pre-increment gives the new one.', ['a = 5; b = ++a; What is b?', '6.'], 'ops-more'],
      ['Why do some books write void main() and clrscr()?', 'void main clrscr getch kina turbo c book', 'Which compiler do they use?', ['They are for old Turbo C.', 'clrscr and getch are in conio.h, which is not standard.', 'int main() with return 0 is the standard.'], 'Those books use Turbo C. In the exam both are accepted by most teachers, but `int main()` with `return 0;` is correct everywhere.', ['Which header has getch()?', 'conio.h.'], 'structure'],
      ['What is the difference between a keyword and an identifier?', 'keyword ra identifier farak', 'Who chose the word?', ['Keyword: chosen by the language.', 'Identifier: chosen by you.', 'You cannot use a keyword as a name.'], '`int` and `if` are keywords with a fixed meaning. `total` and `marks` are identifiers that you made.', ['Is `main` a keyword?', 'No. It is the name of a function.'], 'words'],
      ['I stored 50000 in an int and it printed -15536. Why?', 'int ma thulo number rakhda negative kina aaucha overflow range 50000', 'What is the largest number that your int can hold?', ['In an old compiler such as Turbo C an int has 2 bytes and ends at 32767.', 'A larger number starts again from the negative end: 50000 − 65536 = −15536.', 'Use `long` with `%ld` for large numbers. With a 4-byte int, 50000 fits.'], 'The number was larger than the range of a 2-byte int. This is called overflow, and the compiler may not warn you.', ['Which type is safe for 100000 in Turbo C?', '`long int`.'], 'types'],
      ['(int)7.9 gives 7. How do I round to the nearest whole number?', 'decimal lai round garne kasari int cast 7.9 bata 8', 'What does (int) do with the part after the point?', ['A cast to int only cuts the fraction off. It does not round.', 'Add 0.5 first, then cast: `(int)(x + 0.5)`.', '7.9 + 0.5 = 8.4 gives 8, and 7.2 + 0.5 = 7.7 gives 7.'], 'For a positive number write `(int)(x + 0.5)`. The cast alone always goes down to the smaller whole number.', ['What is `(int)(3.4 + 0.5)`?', '3.'], 'ops-more'],
      ['Is int 2 bytes or 4 bytes? Which one do I write?', 'int 2 byte ki 4 byte kun lekhne', 'Which compiler does your book use?', ['C fixes only the smallest size: at least 2 bytes.', 'Turbo C uses 2 bytes: -32768 to 32767.', 'Today’s compilers use 4 bytes.'], 'Both are found. Write “2 bytes in 16-bit compilers such as Turbo C, 4 bytes in today’s compilers”. This answer is right for every examiner.', ['What is the range of a 2-byte int?', '-32768 to 32767.'], 'types'],
      ['When do I write %f and when %lf?', 'f ra lf specifier kahile float double', 'Is it scanf or printf?', ['In scanf: `%f` for a float, `%lf` for a double.', 'scanf must know the size of the box: 4 or 8 bytes.', 'In printf both are right for both types.'], 'The difference matters in scanf only. A double read with `%f` gets a wrong value.', ['Which specifier reads `double d;` ?', '`%lf`, with `&d`.'], 'io']
    ],
    lab: { h: 'One value, four data types', p: 'Store the same number as char, int, float and double. Which type drops the decimals? Which takes the most memory?', v: [['k', 'Type (char, int, float, double)', 0, 3, 1, 1, ''], ['n', 'Value of x', 1, 126, 1, 65, ''], ['d', 'Divide by', 1, 9, 1, 2, '']],
      out: v => { const x = COMP.ctype(v); return [['Declaration', '`' + x.decl + '`'], ['Print line', '`' + x.print + '`'], ['Output', x.out], ['Memory', x.bytes + (x.bytes === 1 ? ' byte' : ' bytes')]]; }, say: v => COMP.ctype(v).say },
    acts: [
      { t: 'run', h: 'Your first real program', p: 'Make the program print <b>Hello Nepal</b>. Change only the text between the quotes.', code: wrap('  printf("Hello ???");'), sol: wrap('  printf("Hello Nepal");'), cases: [['', 'Hello Nepal']], why: 'You have written and run a C program.' },
      { t: 'run', h: 'Area of a rectangle', p: 'Read length and breadth (whole numbers) and print only the area.', code: wrap(R`  int l, b, area;
  scanf("%d %d", &l, &b);
  /* write two lines here */
`), sol: wrap(R`  int l, b, area;
  scanf("%d %d", &l, &b);
  area = l * b;
  printf("%d", area);`), cases: [['8 5', '40'], ['12 3', '36'], ['1 1', '1']] },
      { t: 'run', h: 'Find and repair', p: 'This program has three mistakes. Read the message, repair one, and run again.', code: R`#include <stdio.h>
int main()
{
  int a, b, sum
  scanf("%d %d", a, &b);
  sum = a + b;
  Printf("Sum = %d", sum);
  return 0;
}`, sol: wrap(R`  int a, b, sum;
  scanf("%d %d", &a, &b);
  sum = a + b;
  printf("Sum = %d", sum);`), cases: [['4 9', 'Sum = 13'], ['20 22', 'Sum = 42']], why: 'A semicolon, an & and a small p.' },
      { t: 'trace', h: 'Exchange two values', p: 'Follow the boxes. Why is the third variable needed?', code: ['int a = 5, b = 9, t;', 't = a;', 'a = b;', 'b = t;', 'printf("%d %d", a, b);'], steps: [[1, { a: 5, b: 9 }, '', 'a and b get their values. t is still empty.'], [2, { a: 5, b: 9, t: 5 }, '', 'A copy of a is kept safe in t.'], [3, { a: 9, b: 9, t: 5 }, '', 'a takes the value of b. The old 5 lives only in t.'], [4, { a: 9, b: 5, t: 5 }, '', 'b takes 5 from t.'], [5, { a: 9, b: 5, t: 5 }, '9 5', 'The values are exchanged.']] },
      { t: 'sort', h: 'May this be a name?', p: 'Use the rules for identifiers.', bins: ['Valid', 'Not valid'], items: [['`marks`', 0, 'Only letters.'], ['`9class`', 1, 'It begins with a digit.'], ['`roll_no`', 0, 'An underscore is allowed.'], ['`roll-no`', 1, 'This means roll minus no.'], ['`float`', 1, 'It is a keyword.'], ['`_total`', 0, 'It may begin with an underscore.'], ['`first name`', 1, 'A space is not allowed.'], ['`Float`', 0, 'With a capital F it is not the keyword, but it is a poor choice.']] },
      { t: 'drill', h: 'What does C say?', p: 'All numbers are int. Work out the value.', need: 6, make: r => { const a = r(2, 20), b = r(2, 7), c = r(2, 9), E = [[`${a} / ${b}`, Math.floor(a / b), 'The fraction is thrown away'], [`${a} % ${b}`, a % b, `${a} = ${b} × ${Math.floor(a / b)} + ${a % b}`], [`${a} + ${b} * ${c}`, a + b * c, `First ${b} * ${c} = ${b * c}`], [`(${a} + ${b}) * ${c}`, (a + b) * c, `First the brackets: ${a + b}`], [`${a} > ${b} && ${b} > ${c}`, +(a > b && b > c), `${a} > ${b} is ${+(a > b)} and ${b} > ${c} is ${+(b > c)}`], [`${a} - ${b} / ${c}`, a - Math.floor(b / c), `First ${b} / ${c} = ${Math.floor(b / c)}`]], e = E[r(0, 5)]; return { q: '`' + e[0] + '` = ?', a: e[1], w: `${e[2]}. The value is ${e[1]}.` }; } }]
  });

  U({
    sub, id: 'c-control', title: 'C: choices and loops', art: '🔁', code: 'CDC contents 5.2, selection and iteration',
    out: 'Write C programs with if, if-else, else-if, nested if, switch, while, do-while, for and nested loops.',
    why: 'The CDC model paper asks for the difference between do and while loops (5 marks) and which loop tests at the end (1 mark).',
    one: ['Three questions for every loop: where does it start, when does it stop, how does it change?', 'while looks before it jumps. do-while jumps first and looks later, so it runs at least once.'],
    frames: [[{ k: 0, n: 5 }, 'Inner loop to i: a triangle'], [{ k: 1, n: 5 }, 'Inner loop to n: a square'], [{ k: 3, n: 5 }, 'Print j: rows of numbers']],
    s: [
      { id: 'if', h: 'Choosing with if', d: 'One road, two roads, many roads.', k: [['Selection', 'Choosing which statements run, by a condition.'], ['Condition', 'An expression that is true or false. In C, 0 is false and any other value is true.'], ['Nested if', 'An if inside another if.']], b: [
        ['p', 'Without `if`, a program does the same thing for everybody. With it, the program looks at the data and <b>decides</b>.'],
        ['fig', D(440, 190, 'Flowcharts: if has one box on the Yes way; if-else has a box on each way', [['t', 100, 20, 'if', 'key'], ['a', 100, 28, 100, 46], ['p', 'M100 48L145 74L100 100L55 74Z', 'mistake', 1], ['t', 100, 79, 'test ?', 'mistake'], ['a', 100, 100, 100, 124], ['t', 120, 118, 'Yes', 'example'], ['r', 70, 124, 60, 28, 'formula', 1], ['t', 100, 143, 'A', 'formula'], ['a', 100, 152, 100, 182], ['l', 145, 74, 176, 74, 'ink'], ['l', 176, 74, 176, 166, 'ink'], ['a', 176, 166, 104, 166], ['t', 162, 64, 'No', 'mistake'], ['t', 320, 20, 'if-else', 'key'], ['a', 320, 28, 320, 46], ['p', 'M320 48L365 74L320 100L275 74Z', 'mistake', 1], ['t', 320, 79, 'test ?', 'mistake'], ['l', 275, 74, 254, 74, 'ink'], ['a', 254, 74, 254, 120], ['t', 256, 64, 'Yes', 'example'], ['l', 365, 74, 386, 74, 'ink'], ['a', 386, 74, 386, 120], ['t', 384, 64, 'No', 'mistake'], ['r', 224, 122, 60, 28, 'formula', 1], ['t', 254, 141, 'A', 'formula'], ['r', 356, 122, 60, 28, 'formula', 1], ['t', 386, 141, 'B', 'formula'], ['l', 254, 150, 254, 166, 'ink'], ['l', 386, 150, 386, 166, 'ink'], ['l', 254, 166, 386, 166, 'ink'], ['a', 320, 166, 320, 184]]), 'With if, the No way does nothing. With if-else, exactly one of A and B runs.'],
        ['table', ['Form', 'Syntax', 'Use'], [['`if`', '`if (condition) statement;`', 'do something, or nothing'], ['`if-else`', '`if (condition) A; else B;`', 'one of two'], ['`if-else-if`', '`if (c1) A; else if (c2) B; else C;`', 'one of many'], ['nested `if`', '`if (c1) { if (c2) A; }`', 'a second question after the first']]],
        ['h', 'if-else-if ladder'],
        ['code', wrap(R`  int m;
  scanf("%d", &m);
  if (m >= 80)
    printf("Distinction");
  else if (m >= 60)
    printf("First division");
  else if (m >= 35)
    printf("Pass");
  else
    printf("Try again");`), 'First division', 'The user typed 72. The tests are made from top to bottom, and the first true one wins.', '72'],
        ['p', 'Order matters. If you test `m >= 35` first, a student with 85 gets only “Pass”.'],
        ['h', 'Nested if'],
        ['code', wrap(R`  int a, b, c;
  scanf("%d %d %d", &a, &b, &c);
  if (a == b)
  {
    if (b == c)
      printf("All three are equal");
    else
      printf("Only a and b are equal");
  }
  else
    printf("They are not all equal");`), 'All three are equal', 'The second question is asked only if the first answer is yes. The user typed 7 7 7.', '7 7 7'],
        ['mistake', 'To which if does the else belong?', 'An else belongs to the <b>nearest</b> if before it, whatever the spaces show. Write braces `{ }`, and there is no doubt.'],
        ['h', 'Conditions'],
        ['worked', 'Largest of three numbers', 'Which condition says that a is the largest?', [['a must be at least b, and a must be at least c', 'Both must be true.'], ['`if (a >= b && a >= c)`', 'Join two conditions with &&.'], ['`if (a > b > c)` is wrong', 'C works out a > b first and gets 1 or 0, and then compares that with c.']]],
        ['mistake', 'A semicolon after if', '`if (m >= 35);` ends the if at once. The next line then always runs. Use braces `{ }` when more than one statement belongs to the if.'],
        ['mistake', '= in place of ==', '`if (x = 5)` puts 5 into x, and 5 is true, so the condition is always true.'],
        ['check', 0], ['check', 13], ['check', 14]] },
      { id: 'if-prog', h: 'Programs with if', d: 'Profit, wages, electricity, leap year.', k: [['Boundary value', 'A value at the edge of a condition, such as exactly 20 units. Test it always.']], b: [
        ['h', 'Gain or loss'],
        ['code', wrap(R`  float cp, sp;
  scanf("%f %f", &cp, &sp);
  if (sp > cp)
    printf("Gain = %.2f", sp - cp);
  else if (cp > sp)
    printf("Loss = %.2f", cp - sp);
  else
    printf("No gain, no loss");`), 'Loss = 150.00', 'The user typed 1200 1050.', '1200 1050'],
        ['h', 'Wages with overtime'],
        ['code', wrap(R`  float h, pay;
  scanf("%f", &h);
  if (h <= 8)
    pay = h * 100;
  else
    pay = 8 * 100 + (h - 8) * 120;
  printf("Pay = %.2f", pay);`), 'Pay = 1040.00', 'Rs 100 for each of the first 8 hours, Rs 120 for each hour after that. The user typed 10.', '10'],
        ['h', 'Electricity bill'],
        ['worked', 'Work it out before you code', 'Rs 80 for up to 20 units; Rs 7.25 a unit from 21 to 100; Rs 9.50 a unit above 100. What is the bill for 120 units?', [['First 20 units: Rs 80', 'The least charge.'], ['Next 80 units: 80 × 7.25 = Rs 580', 'Units 21 to 100.'], ['Last 20 units: 20 × 9.50 = Rs 190', 'Only the units above 100 have the high price.'], ['80 + 580 + 190 = Rs 850', 'Use this number to test your program.']]],
        ['code', wrap(R`  float u, bill;
  scanf("%f", &u);
  if (u <= 20)
    bill = 80;
  else if (u <= 100)
    bill = 80 + (u - 20) * 7.25;
  else
    bill = 80 + 80 * 7.25 + (u - 100) * 9.50;
  printf("Rs %.2f", bill);`), 'Rs 442.50', '80 + 50 × 7.25 = 442.50. The user typed 70.', '70'],
        ['h', 'Leap year'],
        ['code', wrap(R`  int y;
  scanf("%d", &y);
  if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)
    printf("%d is a leap year", y);
  else
    printf("%d is not a leap year", y);`), '1900 is not a leap year', 'This is for years AD. A century year must be divisible by 400. The user typed 1900.', '1900'],
        ['tip', 'Three tests for every if program', 'One value for each way, and the boundary value itself: for the wages, try 5, 10 and exactly 8.'],
        ['check', 20]] },
      { id: 'switch', h: 'Choosing with switch', d: 'A row of doors with numbers on them.', k: [['switch', 'A statement that jumps to the case equal to the value of an expression.'], ['switch values', 'switch tests only whole-number values: int or char. It cannot test a float, a double or a string.'], ['break', 'It leaves the switch or the loop at once.'], ['default', 'The part of a switch that runs when no case matches.']], b: [
        ['code', `switch (expression)
{
  case value1: statements; break;
  case value2: statements; break;
  default:     statements;
}`, null, 'The syntax. After case stands a constant and a colon, not a semicolon.'],
        ['code', wrap(R`  int a, b;
  char op;
  scanf("%d %c %d", &a, &op, &b);
  switch (op)
  {
    case '+': printf("%d", a + b); break;
    case '-': printf("%d", a - b); break;
    case '*': printf("%d", a * b); break;
    default:  printf("Unknown sign");
  }`), '42', 'A small calculator. The user typed 6 * 7.', '6 * 7'],
        ['p', 'For division add `case \'/\':` and test b first: if b is 0, print a message, because division by zero stops the program.'],
        ['h', 'Two cases for one job'],
        ['code', wrap(R`  char ch;
  scanf("%c", &ch);
  switch (ch)
  {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
      printf("Vowel");
      break;
    default:
      printf("Not a small vowel");
  }`), 'Vowel', 'Here the missing break is useful: five cases share the same statements. The user typed e.', 'e'],
        ['h', 'Day of the week'],
        ['code', wrap(R`  int d;
  scanf("%d", &d);
  switch (d)
  {
    case 1: printf("Sunday"); break;
    case 2: printf("Monday"); break;
    case 3: printf("Tuesday"); break;
    case 4: printf("Wednesday"); break;
    case 5: printf("Thursday"); break;
    case 6: printf("Friday"); break;
    case 7: printf("Saturday"); break;
    default: printf("Wrong number");
  }`), 'Monday', 'Name of the day from its number. The user typed 2.', '2'],
        ['h', 'if-else-if or switch?'],
        ['table', ['Point', 'if-else-if', 'switch'], [['Tests', 'any condition, also < and >', 'only equality'], ['Works with', 'all types', 'int and char'], ['Many fixed choices', 'long', 'short and clear'], ['Needs break?', 'no', 'yes, nearly always'], ['Good for', 'marks, ranges, wages', 'menus, days, signs']]],
        ['mistake', 'No break', 'Without `break` the program falls into the next case and runs it too. This is called <b>fall-through</b>.'], ['check', 1], ['check', 2], ['check', 10], ['check', 15]] },
      { id: 'while', h: 'while and do-while', d: 'Look first, or jump first?', k: [['Loop (iteration)', 'Repeating statements while a condition is true.'], ['Entry-controlled loop', 'A loop that tests before the body: while and for.'], ['Exit-controlled loop', 'A loop that tests after the body: do-while.'], ['Infinite loop', 'A loop whose condition never becomes false.']], b: [
        ['p', 'To print 100 lines you do not write 100 statements. You write one, and a <b>loop</b> repeats it. Every loop needs three things: a <b>start</b> value, a <b>condition</b>, and a <b>change</b> that brings the end nearer.'],
        ['fig', D(440, 250, 'Flowcharts of two loops. While: the test comes first, then the body, then back to the test. Do-while: the body comes first, then the test, and Yes goes back to the body', [['t', 110, 20, 'while', 'key'], ['a', 110, 28, 110, 52], ['p', 'M110 53L160 80L110 107L60 80Z', 'mistake', 1], ['t', 110, 85, 'test ?', 'mistake'], ['a', 110, 107, 110, 140], ['t', 130, 128, 'Yes', 'example'], ['r', 70, 142, 80, 28, 'formula', 1], ['t', 110, 161, 'body', 'formula'], ['l', 110, 170, 110, 192, 'ink'], ['l', 110, 192, 34, 192, 'ink'], ['l', 34, 192, 34, 40, 'ink'], ['a', 34, 40, 106, 40], ['l', 160, 80, 184, 80, 'ink'], ['a', 184, 80, 184, 222], ['t', 178, 70, 'No', 'mistake'], ['t', 110, 238, '0 or more turns', 'dim'], ['t', 330, 20, 'do-while', 'key'], ['a', 330, 28, 330, 62], ['r', 290, 64, 80, 28, 'formula', 1], ['t', 330, 83, 'body', 'formula'], ['a', 330, 92, 330, 128], ['p', 'M330 129L380 156L330 183L280 156Z', 'mistake', 1], ['t', 330, 161, 'test ?', 'mistake'], ['l', 280, 156, 248, 156, 'ink'], ['l', 248, 156, 248, 46, 'ink'], ['a', 248, 46, 326, 46], ['t', 266, 146, 'Yes', 'example'], ['a', 330, 183, 330, 214], ['t', 348, 204, 'No', 'mistake'], ['t', 330, 238, '1 or more turns', 'dim']]), 'The place of the test decides everything.'],
        ['code', wrap(R`  int i = 1;
  while (i <= 5)
  {
    printf("%d ", i * i);
    i++;
  }`), '1 4 9 16 25 ', 'Start: i = 1. Condition: i <= 5. Change: i++.'],
        ['h', 'The difference in one program'],
        ['code', wrap(R`  int i = 10;
  while (i < 5)
  {
    printf("while ");
    i++;
  }
  do
  {
    printf("do-while ");
    i++;
  } while (i < 5);`), 'do-while ', 'The condition is false from the start. while prints nothing. do-while prints once.'],
        ['table', ['Point', 'while', 'do-while'], [['Test', 'at the beginning', 'at the end'], ['Kind', 'entry-controlled', 'exit-controlled'], ['Least number of runs', '0', '1'], ['Semicolon after ( )', 'no', 'yes'], ['Syntax', '`while (c) { … }`', '`do { … } while (c);`'], ['Good for', 'unknown number of turns', 'menus, asking again']]],
        ['h', 'Taking a number apart'],
        ['code', wrap(R`  int n, r, sum = 0;
  scanf("%d", &n);
  while (n != 0)
  {
    r = n % 10;
    sum = sum + r;
    n = n / 10;
  }
  printf("%d", sum);`), '10', 'Sum of the digits of 1234. The user typed 1234. `% 10` takes the last digit, `/ 10` removes it.', '1234'],
        ['worked', 'Trace: digits of 1234', 'Follow n, r and sum.', [['n = 1234: r = 4, sum = 4', 'Then n = 123.'], ['n = 123: r = 3, sum = 7', 'Then n = 12.'], ['n = 12: r = 2, sum = 9', 'Then n = 1.'], ['n = 1: r = 1, sum = 10', 'Then n = 1 / 10 = 0, and the loop stops.']]],
        ['h', 'Ask again until 0'],
        ['code', wrap(R`  int n, i;
  do
  {
    scanf("%d", &n);
    if (n != 0)
    {
      for (i = 1; i <= 3; i++)
        printf("%d ", n * i);
      printf("\n");
    }
  } while (n != 0);
  printf("Bye");`), '2 4 6 \n5 10 15 \nBye', 'A do-while loop fits, because we must ask at least once. For a full table let i go to 10. The user typed 2 5 0.', '2 5 0'],
        ['mistake', 'A loop that never stops', 'You forgot `i++`, or you wrote `while (i <= 5);` with a semicolon: then the empty statement is repeated for ever.'],
        ['check', 3], ['check', 5], ['check', 11], ['check', 12], ['check', 16]] },
      { id: 'jumps', h: 'break, continue and goto', d: 'Leaving a loop or skipping a turn.', k: [['continue', 'Skips the rest of the present turn of a loop and starts the next one.'], ['goto', 'Jumps to a line marked with a label in the same function.']], b: [
        ['p', 'You look for a friend in ten rooms. When you find him, you stop: <b>break</b>. If a room is locked, you go to the next: <b>continue</b>.'],
        ['code', wrap(R`  int i;
  for (i = 1; i <= 8; i++)
  {
    if (i == 3)
      continue;
    if (i == 6)
      break;
    printf("%d ", i);
  }`), '1 2 4 5 ', '3 is skipped by `continue`; at 6 `break` ends the loop.'],
        ['table', ['Point', 'break', 'continue'], [['Effect', 'Ends the loop or switch', 'Goes to the next turn'], ['Used in', 'loops and switch', 'loops only'], ['Code after it in the turn', 'not run', 'not run'], ['Turns after it', 'none', 'go on']]],
        ['code', wrap(R`  int n, sum = 0;
  while (1)
  {
    scanf("%d", &n);
    if (n == 0)
      break;
    if (n < 0)
      continue;
    sum = sum + n;
  }
  printf("Sum of positive numbers = %d", sum);`), 'Sum of positive numbers = 15', '`while (1)` is always true, so only break can end it. Negative numbers are skipped. The user typed 4 -3 6 5 0.', '4 -3 6 5 0'],
        ['mistake', 'continue in a while loop', 'If `i++` stands below `continue`, it is skipped too, and the loop never ends. In a for loop this cannot happen: the change is always done.'],
        ['h', 'goto'],
        ['code', `int i = 1;
again:
  printf("%d ", i);
  i++;
  if (i <= 3)
    goto again;`, null, 'A label is a name with a colon. This part of a program prints 1 2 3, like a do-while loop. (The practice runner of this site does not know goto.)'],
        ['p', '`goto` makes programs hard to follow, so structured programming avoids it.'],
        ['check', 6], ['check', 7]] },
      { id: 'for', h: 'The for loop', d: 'Start, stop and step, all on one line.', k: [['for loop', 'A loop with start, condition and change written together. Best when the number of turns is known.']], b: [
        ['code', `for (start; condition; change)
{
  body
}`, null, 'The syntax. Two semicolons inside the brackets, none after them.'],
        ['fig', D(440, 196, 'The order of work in a for loop: start once, then test, body and change again and again until the test is false', [['r', 18, 26, 96, 28, 'formula', 1], ['t', 66, 45, '1  i = 1', 'formula'], ['a', 114, 40, 160, 40], ['p', 'M224 12L286 40L224 68L162 40Z', 'mistake', 1], ['t', 224, 45, '2  i ≤ n ?', 'mistake'], ['a', 286, 40, 340, 40], ['t', 312, 32, 'Yes', 'example'], ['r', 343, 26, 90, 28, 'formula', 1], ['t', 388, 45, '3  body', 'formula'], ['l', 388, 54, 388, 120, 'ink'], ['a', 388, 120, 280, 120], ['r', 170, 106, 108, 28, 'formula', 1], ['t', 224, 125, '4  i++', 'formula'], ['a', 224, 106, 224, 70], ['t', 262, 94, 'again', 'dim'], ['l', 196, 55, 120, 130, 'ink'], ['a', 120, 130, 120, 164], ['t', 136, 92, 'No', 'mistake'], ['t', 120, 184, 'after the loop', 'dim']]), 'Number 1 is done once. Then 2, 3, 4, 2, 3, 4 …'],
        ['code', wrap(R`  int n, i, f = 1;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    f = f * i;
  printf("%d", f);`), '120', 'Factorial of 5: 1 × 2 × 3 × 4 × 5. The user typed 5.', '5'],
        ['p', 'Factorials grow quickly: 12! = 479,001,600 still fits into an int of 4 bytes, 13! does not. In old Turbo C (2 bytes) only 7! fits. For bigger ones use `double`.'],
        ['table', ['Header', 'Values of i', 'Turns'], [['`for (i = 1; i <= 5; i++)`', '1 2 3 4 5', '5'], ['`for (i = 0; i < 5; i++)`', '0 1 2 3 4', '5'], ['`for (i = 10; i >= 1; i--)`', '10 9 … 1', '10'], ['`for (i = 2; i <= 20; i = i + 2)`', '2 4 … 20', '10'], ['`for (;;)`', 'no test at all', 'no end']]],
        ['h', 'Multiplication table'],
        ['code', wrap(R`  int n, i;
  scanf("%d", &n);
  for (i = 1; i <= 10; i++)
    printf("%d x %d = %d\n", n, i, n * i);`), '4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\n4 x 4 = 16\n4 x 5 = 20\n4 x 6 = 24\n4 x 7 = 28\n4 x 8 = 32\n4 x 9 = 36\n4 x 10 = 40', 'The user typed 4.', '4'],
        ['h', 'Which loop should I use?'],
        ['table', ['Loop', 'Best when'], [['`for`', 'you know the number of turns: tables, arrays, series'], ['`while`', 'you do not know it: digits of a number, reading until 0'], ['`do-while`', 'the body must run at least once: menus']]],
        ['mistake', 'One turn too many', '`i < 10` from 1 gives 9 turns. `i <= 10` gives 10. Count the first and the last turn by hand.'],
        ['mistake', 'Semicolon after for ( )', '`for (i = 1; i <= 5; i++);` repeats nothing five times. Then your body runs once, with i = 6.'],
        ['check', 4], ['check', 17], ['check', 18]] },
      { id: 'nested', h: 'Nested loops and patterns', d: 'A clock: the minute hand runs round while the hour hand moves one step.', k: [['Nested loop', 'A loop inside another loop.'], ['Pattern program', 'A program that prints signs or numbers in rows and columns with nested loops.']], b: [
        ['p', 'For <b>each</b> turn of the outer loop, the inner loop runs from its beginning to its end. If the outer loop has 3 turns and the inner loop 5, the inner body runs 3 × 5 = 15 times.'],
        ['code', wrap(R`  int i, j;
  for (i = 1; i <= 4; i++)
  {
    for (j = 1; j <= i; j++)
      printf("%d ", j);
    printf("\n");
  }`), '1 \n1 2 \n1 2 3 \n1 2 3 4 ', 'The outer loop makes rows. The inner loop makes the numbers of one row.'],
        ['key', 'How to think of a pattern', 'Rows: the outer loop. How many things in row i? That is the limit of the inner loop. What is printed? That is inside printf. New line: after the inner loop.'],
        ['table', ['Row i shows', 'Inner loop', 'Print'], [['5 times the same 2', '`j = 1; j <= 5`', '2'], ['1 2 3 4 5', '`j = 1; j <= 5`', 'j'], ['i stars', '`j = 1; j <= i`', '*'], ['i written i times', '`j = 1; j <= i`', 'i'], ['a falling triangle', '`j = 1; j <= n - i + 1`', '* or j']]],
        ['code', wrap(R`  int i, j;
  for (i = 1; i <= 4; i++)
  {
    for (j = 1; j <= i; j++)
      printf("* ");
    printf("\n");
  }`), '* \n* * \n* * * \n* * * * ', 'A triangle of stars: row i has i stars.'],
        ['h', 'Rows that are all the same'],
        ['code', wrap(R`  int i, j;
  for (i = 1; i <= 3; i++)
  {
    for (j = 1; j <= 5; j++)
      printf("%d ", j);
    printf("\n");
  }
  for (i = 1; i <= 3; i++)
  {
    for (j = 1; j <= 5; j++)
      printf("2 ");
    printf("\n");
  }`), '1 2 3 4 5 \n1 2 3 4 5 \n1 2 3 4 5 \n2 2 2 2 2 \n2 2 2 2 2 \n2 2 2 2 2 ', 'Only what is printed is different.'],
        ['h', 'Falling patterns'],
        ['code', wrap(R`  int i, j;
  for (i = 5; i >= 1; i--)
  {
    for (j = 5; j >= 6 - i; j--)
      printf("%d ", j);
    printf("\n");
  }`), '5 4 3 2 1 \n5 4 3 2 \n5 4 3 \n5 4 \n5 ', 'A shrinking pattern: the outer loop counts the length, the inner loop prints from 5 downward.'],
        ['h', 'Many tables'],
        ['code', wrap(R`  int n, i;
  for (n = 2; n <= 4; n++)
  {
    for (i = 1; i <= 5; i++)
      printf("%d\t", n * i);
    printf("\n");
  }`), '2\t4\t6\t8\t10\t\n3\t6\t9\t12\t15\t\n4\t8\t12\t16\t20\t', 'Tables of 2, 3 and 4 with nested loops. For full tables let i go to 10.'],
        ['p', '<b>Other uses:</b> tables of marks (students × subjects), matrices, sorting, the seats of a hall, the points of a picture.'],
        ['mistake', 'The new line inside the inner loop', 'If `printf("\\n")` belongs to the inner loop, every sign stands on its own line. Use braces for the outer loop.'],
        ['check', 9], ['check', 19]] },
      { id: 'numbers', h: 'Prime, palindrome, Armstrong', d: 'Three number programs the exam keeps asking.', k: [['Prime number', 'A number greater than 1 that only 1 and itself divide.'], ['Palindrome number', 'A number that reads the same from both ends, such as 121.'], ['Armstrong number', 'A number equal to the sum of its digits, each raised to the number of digits, such as 153.']], b: [
        ['p', 'All of them use two tools. `n % i == 0` asks “does i divide n?”. `% 10` and `/ 10` take a number apart from the right.'],
        ['h', 'Prime'],
        ['code', wrap(R`  int n, i, c = 0;
  scanf("%d", &n);
  for (i = 2; i <= n / 2; i++)
    if (n % i == 0)
      c++;
  if (n > 1 && c == 0)
    printf("%d is prime", n);
  else
    printf("%d is not prime", n);`), '29 is prime', 'c counts the divisors from 2 to n/2. The user typed 29: none divide it.', '29'],
        ['p', 'Why only to n/2? No number larger than half of n, except n itself, can divide n. The test `n > 1` is needed because 1 is not prime.'],
        ['h', 'Palindrome'],
        ['code', wrap(R`  int n, t, r, rev = 0;
  scanf("%d", &n);
  t = n;
  while (t > 0)
  {
    r = t % 10;
    rev = rev * 10 + r;
    t = t / 10;
  }
  if (rev == n)
    printf("%d is a palindrome", n);
  else
    printf("%d is not a palindrome", n);`), '121 is a palindrome', 'Each turn takes the last digit (t % 10) and adds it to the reverse. The copy t is used so that n is kept for the comparison. The user typed 121.', '121'],
        ['worked', 'Trace: reverse of 134', 't = 134, rev = 0.', [['rev = 0 × 10 + 4 = 4, t = 13', 'The last digit goes in first.'], ['rev = 4 × 10 + 3 = 43, t = 1', 'Times 10 makes room for the new digit.'], ['rev = 43 × 10 + 1 = 431, t = 0', 'The loop stops.'], ['431 is not 134', 'Not a palindrome.']]],
        ['h', 'Armstrong'],
        ['code', wrap(R`  int n, t, d, i, p, k = 0, s = 0;
  scanf("%d", &n);
  for (t = n; t > 0; t = t / 10)
    k++;
  for (t = n; t > 0; t = t / 10)
  {
    d = t % 10;
    p = 1;
    for (i = 1; i <= k; i++)
      p = p * d;
    s = s + p;
  }
  if (s == n)
    printf("%d is an Armstrong number", n);
  else
    printf("%d is not an Armstrong number", n);`), '153 is an Armstrong number', 'The first loop counts the digits (k = 3). The second adds each digit raised to the power k: 27 + 125 + 1 = 153. The user typed 153.', '153'],
        ['p', 'Many books write only the cube of each digit. This is right for <b>three-digit</b> numbers. A number of four digits needs the 4th power: 1634 = 1^4 + 6^4 + 3^4 + 4^4.'],
        ['h', 'All Armstrong numbers to 1000'],
        ['code', wrap(R`  int n, i;
  for (n = 1; n <= 1000; n++)
  {
    int t = n, d = 0, s = 0, p;
    while (t > 0)
    {
      d++;
      t = t / 10;
    }
    for (t = n; t > 0; t = t / 10)
    {
      p = 1;
      for (i = 1; i <= d; i++)
        p = p * (t % 10);
      s = s + p;
    }
    if (s == n)
      printf("%d ", n);
  }`), '1 2 3 4 5 6 7 8 9 153 370 371 407 ', 'All Armstrong numbers from 1 to 1000.'],
        ['mistake', 'Set the sum to zero in the right place', 'When one program tests many numbers, `s = 0` must stand <b>inside</b> the outer loop. Otherwise the old sum is carried on.']] },
      { id: 'series', h: 'Series, factors and Fibonacci', d: 'Find the rule of term i, and the loop does the rest.', k: [['Factor', 'A number that divides another number with no remainder.'], ['Fibonacci series', 'A series in which each term is the sum of the two terms before it.']], b: [
        ['p', 'For the sum of a series, set `s = 0` before the loop and add <b>term i</b> in each turn. For a product, begin with 1.'],
        ['table', ['Series', 'Term i', 'Sum for n = 4'], [['1 + 2 + 3 + … + n', '`i`', '10'], ['1^2 + 2^2 + 3^2 + … + n^2', '`i * i`', '30'], ['2 + 4 + 6 + …', '`2 * i`', '20'], ['1 + 3 + 5 + …', '`2 * i - 1`', '16'], ['1 + 1/2 + 1/3 + …', '`1.0 / i`', '2.083']]],
        ['code', wrap(R`  int n, i;
  float s = 0;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    s = s + 1.0 / i;
  printf("%.3f", s);`), '2.083', 'Sum of 1 + 1/2 + 1/3 + ... + 1/n for n = 4. The user typed 4. Write `1.0 / i`, not `1 / i`, or every term after the first is 0.', '4'],
        ['mistake', '1 / i in a series', 'Both are int, so 1 / 2, 1 / 3 … are all 0, and the sum stays 1. Write `1.0 / i` and use a float sum.'],
        ['h', 'Factors'],
        ['code', wrap(R`  int n, i;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    if (n % i == 0)
      printf("%d ", i);`), '1 2 3 6 ', 'All factors of 6. The user typed 6.', '6'],
        ['h', 'Fibonacci series'],
        ['code', wrap(R`  int n, i, a = 1, b = 1, c;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
  {
    printf("%d ", a);
    c = a + b;
    a = b;
    b = c;
  }`), '1 1 2 3 5 8 ', 'First n terms of the Fibonacci series: each term is the sum of the two before it. The user typed 6.', '6'],
        ['worked', 'Trace the three boxes', 'a = 1, b = 1.', [['print 1; c = 2; a = 1, b = 2', 'The two boxes move one step to the right.'], ['print 1; c = 3; a = 2, b = 3', 'Always print a.'], ['print 2; c = 5; a = 3, b = 5', 'Next come 3, 5, 8.']]],
        ['h', 'Highest common factor'],
        ['code', wrap(R`  int a, b, i, h = 1;
  scanf("%d %d", &a, &b);
  for (i = 1; i <= a && i <= b; i++)
    if (a % i == 0 && b % i == 0)
      h = i;
  printf("HCF = %d, LCM = %d", h, a * b / h);`), 'HCF = 6, LCM = 36', 'The last number that divides both is kept. HCF × LCM = a × b. The user typed 12 18.', '12 18'],
        ['check', 8]] }],
    quiz: [
      ['Which condition is true when x is between 1 and 10, both included?', ['`x >= 1 && x <= 10`', 'Both must be true.'], ['`1 <= x <= 10`', 'C reads it as (1 <= x) <= 10, which is always true.'], ['`x >= 1 || x <= 10`', 'Every number passes this.'], ['`x > 1 && x < 10`', '1 and 10 are left out.']],
      ['Which statement leaves a switch?', ['`break`', 'It jumps out at once.'], ['`default`', 'It is the case for all other values.'], ['`continue`', 'It is for loops.'], ['`exit case`', 'There is no such statement.']],
      ['switch cannot test a value of type', ['`float`', 'Only int and char are allowed.'], ['`int`', 'This is allowed. int is the usual type for switch.'], ['`char`', 'This is allowed. A char is stored as a whole number.'], ['`int` with a negative value', 'This is allowed. A case label can be negative, like case -1:.']],
      ['Which loop tests its condition at the end?', ['do-while', 'So the body runs at least once.'], ['while', 'It tests first.'], ['for', 'It tests before each turn.'], ['nested for', 'Each for tests first.']],
      ['How many times does `for (i = 0; i < 5; i++)` run its body?', ['5', 'i = 0, 1, 2, 3, 4.'], ['4', 'Count 0 also.'], ['6', 'It stops when i is 5.'], ['0', '0 < 5 is true, so it starts.']],
      ['A loop that never ends is called', ['an infinite loop', 'Its condition never becomes false.'], ['a nested loop', 'This is a loop inside a loop.'], ['an exit loop', 'This is about where the test is.'], ['a dead loop in all books', 'The usual name is infinite loop.']],
      ['What is printed? `for (i = 1; i <= 5; i++) { if (i == 3) continue; printf("%d", i); }`', ['1245', 'continue skips only 3.'], ['12', 'This would be with break.'], ['12345', 'The 3 is skipped.'], ['345', 'Only the turn of 3 is skipped.']],
      ['Which statement skips the rest of the current turn and goes to the next turn?', ['continue', 'The loop goes on.'], ['break', 'It ends the whole loop.'], ['goto', 'It jumps to a label.'], ['return', 'It leaves the function.']],
      ['The terms after 1, 1, 2, 3, 5 in the Fibonacci series begin with', ['8, 13', '3 + 5 = 8 and 5 + 8 = 13.'], ['7, 9', 'This adds 2 each time.'], ['10, 15', 'This is not the sum of the two before.'], ['6, 7', 'This counts up by 1.']],
      ['How many stars are printed by: for (i = 1; i <= 3; i++) for (j = 1; j <= i; j++) printf("*");', ['6', '1 + 2 + 3.'], ['9', 'That would need the inner limit 3 each time.'], ['3', 'The inner loop runs i times in each turn.'], ['4', 'Add the turns of the inner loop: 1, 2 and 3.']],
      ['In a switch, the part that runs when no case matches is', ['default', 'It is the fall-back.'], ['else', 'else belongs to if.'], ['break', 'It only leaves the switch.'], ['continue', 'It belongs to loops.']],
      ['while (1) makes', ['a loop that runs until it is left by break', 'The condition is always true.'], ['a loop that runs once', 'The condition never becomes false.'], ['a syntax error', 'It is legal C.'], ['a loop that never starts', '1 means true.']],
      ['Which loop tests its condition after the body?', ['do-while', 'It runs at least once.'], ['while', 'It tests first.'], ['for', 'It tests first.'], ['nested for', 'Each for still tests first.']],
      ['`if (a) printf("Yes");` prints Yes when a is', ['any value except 0', 'In C, 0 is false and everything else is true, also -5.'], ['only 1', '1 is true, but so is 7.'], ['only a positive number', 'A negative number is also true.'], ['0', '0 is false.']],
      ['To which if does an else belong when there are no braces?', ['to the nearest if before it', 'The spaces at the start of the line do not matter.'], ['to the first if', 'Braces are needed for this.'], ['to every if', 'One else has one if.'], ['to the if with the same indentation', 'C does not look at the indentation.']],
      ['What does this print? `int x = 2; switch (x) { case 1: printf("A"); case 2: printf("B"); case 3: printf("C"); break; case 4: printf("D"); }`', ['BC', 'It enters at case 2 and falls through until break.'], ['B', 'This needs a break after case 2.'], ['ABC', 'It does not enter at case 1.'], ['BCD', 'The break after case 3 stops it.']],
      ['How many times does this body run? `i = 1; while (i < 10) i = i * 2;`', ['4', 'i is 1, 2, 4, 8; at 16 the test fails.'], ['9', 'This would be with i++.'], ['5', 'At 16 the body does not run.'], ['10', 'i does not grow by 1.']],
      ['In `for (i = 1; i <= 5; i++)`, which part is done only once?', ['`i = 1`', 'The start value is set once, before the first test.'], ['`i <= 5`', 'It is tested before every turn.'], ['`i++`', 'It is done after every turn.'], ['the body', 'It runs five times.']],
      ['After `for (i = 1; i <= 5; i++) ;` the value of i is', ['6', 'The loop stops when the test 6 <= 5 is false.'], ['5', 'With 5 the test is still true.'], ['1', 'i was changed five times.'], ['0', 'i begins at 1.']],
      ['`for (i = 1; i <= 3; i++) for (j = 1; j <= 5; j++)` runs the inner body', ['15 times', '3 × 5.'], ['8 times', 'Multiply, do not add.'], ['5 times', 'This is for one turn of the outer loop.'], ['3 times', 'This is the outer loop alone.']],
      ['A leap year test in C is `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`. For which year is it false?', ['1900', '1900 is divisible by 100 but not by 400.'], ['2000', 'It is divisible by 400.'], ['2024', 'It is divisible by 4 and not by 100.'], ['1996', 'It is divisible by 4 and not by 100.']]],
    cards: [['Entry-controlled loops?', 'while and for'], ['Exit-controlled loop?', 'do-while'], ['What does break do?', 'Leaves the loop or switch'], ['What does continue do?', 'Goes to the next turn'], ['Last digit of n?', '`n % 10`'], ['Remove the last digit of n?', '`n / 10`'], ["What is an Armstrong number?", "The sum of its digits, each raised to the number of digits, equals the number (153 = 1^3 + 5^3 + 3^3)."],
      ['break vs continue', 'break ends the loop; continue skips one turn'], ['Why 1.0 / i in a series?', 'Integer division would give 0'],
      ['What is false in C?', '0; every other value is true'], ['Three parts of a for loop?', 'Start; condition; change'], ['An endless loop with for?', '`for (;;)`'], ['Condition for a leap year?', 'Divisible by 4 and not by 100, or divisible by 400'], ['First Armstrong numbers of three digits?', '153, 370, 371, 407'], ['Reverse a number: the main line?', '`rev = rev * 10 + n % 10;`']],
    exam: [
      { g: 'B', stem: '', parts: [['Differentiate between while and do-while loops with syntax.', [['while tests first; do-while tests at the end', 1], ['Runs 0 or more times; runs at least once', 1], ['`while (condition) { ... }`', 1], ['`do { ... } while (condition);`', 1], ['Semicolon after the condition only in do-while, or one example of use', 1]]]] },
      { g: 'C', stem: '', parts: [['What is a loop? Explain the three parts of a for loop.', [['Repeating statements while a condition is true', 1], ['Start value, condition and change', 1]]], ['Write a C program to find whether a number is prime.', [['Header, main and declarations', 1], ['Reads the number with scanf', 1], ['Loop from 1 to n', 1], ['Tests `n % i == 0` and counts', 1], ['Tests whether the count is 2', 1], ['Prints prime or not prime', 1]], ['code', wrap(R`  int n, i, count = 0;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    if (n % i == 0)
      count++;
  if (count == 2)
    printf("Prime");
  else
    printf("Not prime");`), 'Prime', 'With the number 13.', '13']]] },
      { g: 'B', stem: '', parts: [['Write a C program to print the multiplication table of a number given by the user.', [['Header, main and declarations', 1], ['Reads the number', 1], ['`for (i = 1; i <= 10; i++)`', 1], ['Works out `n * i`', 1], ['Prints each line with `\\n`', 1]], ['code', wrap(R`  int n, i;
  scanf("%d", &n);
  for (i = 1; i <= 10; i++)
    printf("%d x %d = %d\n", n, i, n * i);`), '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30', 'With the number 3.', '3']]] },
      { g: 'B', stem: '', parts: [['Write a C program to find the factorial of a number given by the user.', [['Header, main and declarations with `fact = 1`', 1], ['Reads the number with scanf', 1], ['Loop from 1 to n', 1], ['`fact = fact * i` inside the loop', 1], ['Prints the factorial', 1]], ['code', wrap(R`  int n, i, fact = 1;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    fact = fact * i;
  printf("Factorial = %d", fact);`), 'Factorial = 120', 'With the number 5.', '5']]] },
      { g: 'B', stem: '', parts: [['Write a C program to print this pattern:<br>1<br>1 2<br>1 2 3<br>1 2 3 4', [['`#include <stdio.h>`, main and `int i, j;`', 1], ['A nested loop: the first loop runs once for each of the 4 rows', 1], ['The second loop runs from 1 to the row number i', 1], ['`printf("%d ", j)` prints each number', 1], ['`printf("\\n")` starts a new line after each row', 1]], ['code', wrap(R`  int i, j;
  for (i = 1; i <= 4; i++) {
    for (j = 1; j <= i; j++)
      printf("%d ", j);
    printf("\n");
  }`), '1 \n1 2 \n1 2 3 \n1 2 3 4 ', 'No input is needed.', '']]] },
      { g: 'B', stem: '', parts: [['Write a C program to print the first n terms of the Fibonacci series.', [['int n, i, c and a = 1, b = 1', 1], ['Read n', 1], ['Loop from 1 to n', 1], ['Print a, then c = a + b', 1], ['Then a = b and b = c', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between break and continue with an example.', [['break ends the loop or switch', 1], ['continue skips to the next turn', 1], ['break is used in loops and switch, continue only in loops', 1], ['Example code with if and break or continue', 1], ['Output of the example', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between switch and if-else-if. Write a program with switch to print the name of a day from its number.', [['switch tests equality only; if can test any condition', 1], ['switch works with int and char; if with all types', 1], ['Reads the number and writes `switch (d)`', 1], ['Cases with `break` after each', 1], ['`default` for a wrong number', 1]], ['code', wrap(R`  int d;
  scanf("%d", &d);
  switch (d)
  {
    case 1: printf("Sunday"); break;
    case 2: printf("Monday"); break;
    case 3: printf("Tuesday"); break;
    case 4: printf("Wednesday"); break;
    case 5: printf("Thursday"); break;
    case 6: printf("Friday"); break;
    case 7: printf("Saturday"); break;
    default: printf("Wrong number");
  }`), 'Tuesday', 'With the number 3.', '3']]] },
      { g: 'C', stem: '', parts: [['What is a control structure? Explain if, if-else and if-else-if with syntax.', [['It decides which statement runs next', 1], ['`if (condition) statement;` runs only when true', 1], ['`if … else …` runs one of two', 1], ['`else if` chooses one of many, tested from the top', 1]]], ['Write a C program to read three numbers and print the largest.', [['Header, main, declares and reads three numbers', 1], ['Tests a with b and c joined by &&', 1], ['Tests b with c in else if', 1], ['Prints the largest in each way', 1]], ['code', wrap(R`  int a, b, c;
  scanf("%d %d %d", &a, &b, &c);
  if (a >= b && a >= c)
    printf("%d", a);
  else if (b >= c)
    printf("%d", b);
  else
    printf("%d", c);`), '31', 'With the numbers 12, 31, 25.', '12 31 25']]] },
      { g: 'B', stem: '', parts: [['Write a C program to test whether a number is an Armstrong number (three digits).', [['Header, main, declarations with `s = 0`', 1], ['Reads n and keeps a copy', 1], ['Loop takes the last digit with `% 10`', 1], ['Adds its cube and removes the digit with `/ 10`', 1], ['Compares the sum with n and prints the message', 1]], ['code', wrap(R`  int n, t, d, s = 0;
  scanf("%d", &n);
  t = n;
  while (t > 0)
  {
    d = t % 10;
    s = s + d * d * d;
    t = t / 10;
  }
  if (s == n)
    printf("Armstrong");
  else
    printf("Not Armstrong");`), 'Armstrong', 'With the number 371: 27 + 343 + 1.', '371']]] },
      { g: 'B', stem: '', parts: [['Write a C program to find the reverse of a number and tell whether it is a palindrome.', [['Header, main, declarations with `rev = 0`', 1], ['Reads n and keeps a copy', 1], ['`rev = rev * 10 + t % 10;` in a loop', 1], ['`t = t / 10;` until t is 0', 1], ['Compares rev with n and prints the message', 1]], ['code', wrap(R`  int n, t, rev = 0;
  scanf("%d", &n);
  t = n;
  while (t > 0)
  {
    rev = rev * 10 + t % 10;
    t = t / 10;
  }
  printf("Reverse = %d\n", rev);
  if (rev == n)
    printf("Palindrome");
  else
    printf("Not palindrome");`), 'Reverse = 431\nNot palindrome', 'With the number 134.', '134']]] },
      { g: 'B', stem: '', parts: [['An electricity office takes Rs 80 for up to 20 units, Rs 7.25 for each unit from 21 to 100, and Rs 9.50 for each unit above 100. Write a C program to find the bill.', [['Header, main, float variables, reads the units', 1], ['units <= 20: bill = 80', 1], ['else if units <= 100: 80 + (units - 20) * 7.25', 1], ['else: 80 + 80 * 7.25 + (units - 100) * 9.50', 1], ['Prints the bill with two decimals', 1]], ['code', wrap(R`  float u, bill;
  scanf("%f", &u);
  if (u <= 20)
    bill = 80;
  else if (u <= 100)
    bill = 80 + (u - 20) * 7.25;
  else
    bill = 80 + 80 * 7.25 + (u - 100) * 9.50;
  printf("Bill = Rs %.2f", bill);`), 'Bill = Rs 850.00', 'With 120 units: 80 + 580 + 190.', '120']]] },
      { g: 'B', stem: '', parts: [['What is a nested loop? Write a program to print a triangle of stars with 5 rows.', [['A loop inside another loop', 1], ['For each turn of the outer loop the inner loop runs completely', 1], ['Outer loop from 1 to 5 for the rows', 1], ['Inner loop from 1 to i prints the stars', 1], ['New line after the inner loop', 1]], ['code', wrap(R`  int i, j;
  for (i = 1; i <= 5; i++)
  {
    for (j = 1; j <= i; j++)
      printf("*");
    printf("\n");
  }`), '*\n**\n***\n****\n*****', 'No input is needed.', '']]] }],
    doubts: [
      ['When do I use for and when while?', 'for ra while kaile use garne loop', 'Do you know the number of turns?', ['Known number: for.', 'Unknown, such as until n becomes 0: while.', 'At least once, such as a menu: do-while.'], 'All three can do the same work. Choose the one that makes the idea clear.', ['Table of 7: which loop?', 'for.'], 'for'],
      ['My program never stops. Why?', 'loop rukdaina infinite loop kina', 'What changes the condition?', ['Is the loop variable changed inside the loop?', 'Does it move toward the end?', 'Is there a ; after while ( )?'], 'The condition never becomes false. Usually `i++` was forgotten, or a semicolon after `while ( )` made an empty loop.', ['What is wrong in `while (i < 5); i++;`?', 'The semicolon after the bracket.'], 'while'],
      ['How do I write a star pattern?', 'star pattern kasari banaune nested loop', 'How many stars are in row i?', ['Outer loop: rows.', 'Inner loop: as many turns as stars in this row.', 'After the inner loop print \\n.'], 'Find the rule for row i first. If row i has i stars, the inner loop goes from 1 to i.', ['Row i has n - i + 1 stars. What shape is it?', 'A triangle upside down: the longest row is on top.'], 'nested'],
      ['What happens when break is missing in switch?', 'switch ma break nalekhe ke huncha', 'Where does the program go after the case?', ['It jumps to the right case.', 'It then goes on to the next lines.', 'The next cases run without a test.'], 'All cases after the matching one also run until a break or the end. This is called fall-through.', ['Does the last case need break?', 'No, but it is a good habit.'], 'switch'],
      ['Why does my series give 1.000 for every n?', 'series ko jawaf sadhai 1 aayo', 'Look at 1 / i.', ['1 and i are integers.', '1 / 2 is 0 in integer division.', 'Write 1.0 / i.'], 'Use 1.0 / i so that the division is done in real numbers.', ['What is 1 / 4 in C?', '0.'], 'series'],
      ['Why do we keep a copy t of n in palindrome and Armstrong programs?', 'palindrome armstrong ma t = n kina copy rakhne', 'What is the value of n after the loop?', ['The loop divides the number until it is 0.', 'At the end we must compare with the first number.', 'If n itself was divided, it is now 0.'], 'The loop destroys the number. So let t be destroyed and keep n safe for the test `rev == n`.', ['If you divide n itself, what will `rev == n` compare?', 'rev with 0.'], 'numbers'],
      ['Which Fibonacci series is right: from 0 or from 1?', 'fibonacci 0 bata ki 1 bata suru', 'What does the question print?', ['Many books begin 0, 1, 1, 2, 3.', 'Others begin 1, 1, 2, 3, 5.', 'The rule is the same: add the last two.'], 'Both are used. Copy the start that the question shows. For 0, 1, 1, 2 set a = 0 and b = 1.', ['What comes after 5, 8?', '13.'], 'series']],
    lab: { h: 'Watch a nested loop draw', p: 'Which loop makes the rows, and which makes the stars?', v: [['k', 'Pattern (triangle, square, falling, numbers)', 0, 3, 1, 0, ''], ['n', 'Rows', 1, 7, 1, 4, '']],
      out: v => { const x = COMP.stars(v); return [['Inner loop', '`' + x.inner + '`'], ['Prints in all', x.total]]; }, say: v => COMP.stars(v).say },
    acts: [
      { t: 'run', h: 'Even or odd', p: 'Read a number. Print <b>Even</b> or <b>Odd</b>.', code: wrap(R`  int n;
  scanf("%d", &n);
  if (n % 2 == ___)
    printf("Even");
  /* what if it is not? */
`), sol: wrap(R`  int n;
  scanf("%d", &n);
  if (n % 2 == 0)
    printf("Even");
  else
    printf("Odd");`), cases: [['8', 'Even'], ['7', 'Odd'], ['0', 'Even']] },
      { t: 'run', h: 'Sum from 1 to n', p: 'Use a loop. For 5 the answer is 15.', code: wrap(R`  int n, i, sum = 0;
  scanf("%d", &n);
  /* write the loop here */

  printf("%d", sum);`), sol: wrap(R`  int n, i, sum = 0;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    sum = sum + i;
  printf("%d", sum);`), must: [[/\b(for|while)\b/, 'Use a loop for this one.']], cases: [['5', '15'], ['1', '1'], ['100', '5050']] },
      { t: 'run', h: 'Triangle of stars', p: 'Print n rows. Row 1 has one star, row 2 has two, without spaces.', code: wrap(R`  int n, i, j;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
  {
    printf("*");
    printf("\n");
  }`), sol: wrap(R`  int n, i, j;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
  {
    for (j = 1; j <= i; j++)
      printf("*");
    printf("\n");
  }`), cases: [['4', '*\n**\n***\n****'], ['2', '*\n**']] },
      { t: 'trace', h: 'Reverse a number', p: 'Follow 472 until it stands on its head.', code: ['n = 472; rev = 0;', 'while (n != 0)', '{', '  r = n % 10;', '  rev = rev * 10 + r;', '  n = n / 10;', '}', 'printf("%d", rev);'], steps: [[1, { n: 472, rev: 0 }, '', 'Start values.'], [2, { n: 472, rev: 0 }, '', '472 is not 0, so go in.'], [4, { n: 472, rev: 0, r: 2 }, '', 'The last digit is 2.'], [5, { n: 472, rev: 2, r: 2 }, '', '0 × 10 + 2 = 2.'], [6, { n: 47, rev: 2, r: 2 }, '', 'The last digit is removed.'], [2, { n: 47, rev: 2, r: 2 }, '', '47 is not 0. Go in again.'], [4, { n: 47, rev: 2, r: 7 }, '', 'The last digit is 7.'], [5, { n: 47, rev: 27, r: 7 }, '', '2 × 10 + 7 = 27.'], [6, { n: 4, rev: 27, r: 7 }, '', 'Only 4 is left.'], [2, { n: 4, rev: 27, r: 7 }, '', '4 is not 0.'], [4, { n: 4, rev: 27, r: 4 }, '', 'The last digit is 4.'], [5, { n: 4, rev: 274, r: 4 }, '', '27 × 10 + 4 = 274.'], [6, { n: 0, rev: 274, r: 4 }, '', '4 / 10 is 0 in whole numbers.'], [2, { n: 0, rev: 274, r: 4 }, '', 'Now n is 0. The loop ends.'], [8, { n: 0, rev: 274, r: 4 }, '274', 'The number is reversed.']] },
      { t: 'drill', h: 'Count the turns', p: 'How many times does the body run?', make: r => { const a = r(0, 5), b = r(6, 20), s = r(1, 3), e = r(0, 1), k = r(0, 2); if (k === 2) { const x = r(5, 12), y = r(1, 4); return { q: `\`i = ${x}; do { i++; } while (i < ${y});\``, a: 1, w: `The test comes after the body. ${x + 1} < ${y} is false, so it runs once.` }; } let n = 0, l = []; for (let i = a; e ? i <= b : i < b; i += s) { n++; l.push(i); } return { q: `\`for (i = ${a}; i ${e ? '<=' : '<'} ${b}; i ${s === 1 ? '++' : `= i + ${s}`})\``.replace('i ++', 'i++'), a: n, w: `i = ${l.length > 8 ? l.slice(0, 3).join(', ') + ', ..., ' + l[l.length - 1] : l.join(', ')}. That is ${n} turns.` }; } }]
  });

  U({
    sub, id: 'c-arrays', title: 'C: arrays and strings', art: '🗂️', code: 'CDC contents 5.2, arrays and strings',
    out: 'Write C programs with one and two dimensional arrays, matrix addition and subtraction, and string functions.',
    why: 'In the CDC model paper, a program to read and print a 4 × 3 matrix carries 8 marks.',
    one: ['An array is a street of houses with one name. The first house is number 0.', 'One dimension: one loop. Two dimensions: two loops, rows outside and columns inside.'],
    frames: [[{ k: 0, s: 3 }, 'Walk along the array'], [{ k: 0, s: 6 }, 'The largest is found'], [{ k: 1, s: 6 }, 'Add every element']],
    s: [
      { id: 'one-d', h: 'One dimensional arrays', d: 'Marks of 50 students without 50 names.', k: [['Array', 'A set of values of the same type under one name, in places next to each other in memory.'], ['Element', 'One value of an array.'], ['Index (subscript)', 'The number of an element. It starts from 0.']], b: [
        ['p', 'With normal variables, the marks of 50 students need 50 names and 50 lines of `scanf`. An <b>array</b> needs one name and one loop.'],
        ['fig', D(330, 110, 'Array a of five boxes holding 12, 7, 45, 3, 20 with index 0 to 4', [...[12, 7, 45, 3, 20].flatMap((x, i) => [['r', 20 + i * 58, 34, 58, 36, i === 2 ? 'mistake' : 'key', 1], ['t', 49 + i * 58, 58, String(x), i === 2 ? 'mistake' : 'key'], ['t', 49 + i * 58, 90, `a[${i}]`, 'ink']]), ['t', 20, 22, 'int a[5];', 'ink', 'start']]), 'Five elements, with index 0 to 4. There is no `a[5]`.'],
        ['p', '<b>Why does it start from 0?</b> The index is the distance from the beginning. a[i] stands at: start + i × size of one element. If the array begins at address 1000 and an int has 4 bytes, a[3] is at 1000 + 3 × 4 = 1012.'],
        ['h', 'Declare, give values, use'],
        ['table', ['Statement', 'Meaning'], [['`int a[5];`', 'five places, values unknown'], ['`int a[5] = {12, 7, 45, 3, 20};`', 'five places with values'], ['`int a[5] = {1, 2, 3};`', 'the rest is filled with 0'], ['`int b[] = {4, 5};`', 'the size becomes 2 by itself'], ['`a[2] = 50;`', 'changes the <b>third</b> element'], ['`x = a[0] + a[4];`', 'uses the first and the last']]],
        ['h', 'Read, print, add'],
        ['code', wrap(R`  int m[5], i, sum = 0;
  for (i = 0; i < 5; i++)
    scanf("%d", &m[i]);
  for (i = 0; i < 5; i++)
    sum = sum + m[i];
  printf("In reverse: ");
  for (i = 4; i >= 0; i--)
    printf("%d ", m[i]);
  printf("\nSum = %d, average = %.2f", sum, sum / 5.0);`), 'In reverse: 50 40 30 20 10 \nSum = 150, average = 30.00', 'Almost every array program has these parts: a loop to read, a loop to work, a loop to print. The user typed 10 20 30 40 50.', '10 20 30 40 50'],
        ['h', 'Kinds of array'],
        ['table', ['Kind', 'Index', 'Like', 'Example'], [['One dimensional', 'one', 'a list', '`int a[5];`'], ['Two dimensional', 'two', 'a table', '`int m[4][3];`'], ['Multi\u00ADdimensional', 'three or more', 'a book of tables', '`int b[2][4][3];`']]],
        ['list', ['<b>Good points:</b> one name for many values, short programs with loops, any element is reached at once.', '<b>Limits:</b> only one type, the size is fixed, putting a new value in the middle means moving the others.']],
        ['mistake', 'One step too far', '`for (i = 0; i <= 5; i++)` touches a[5], which does not exist. C gives no warning. For size n write `i < n`.'],
        ['check', 0], ['check', 1], ['check', 9], ['check', 14], ['check', 15], ['check', 21]] },
      { id: 'search-sort', h: 'Largest, search and sort', d: 'Three jobs that every exam likes.', k: [['Linear search', 'Checking the elements one after another until the wanted one is found.'], ['Sorting', 'Putting values in ascending (rising) or descending (falling) order.'], ['Bubble sort', 'A sort that compares neighbours and swaps them when they are in the wrong order.']], b: [
        ['h', 'Largest and smallest'],
        ['code', wrap(R`  int a[5], i, max;
  for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
  max = a[0];
  for (i = 1; i < 5; i++)
    if (a[i] > max)
      max = a[i];
  printf("Largest = %d", max);`), 'Largest = 45', 'The user typed 12 7 45 3 20.', '12 7 45 3 20'],
        ['p', 'Think of a wrestling champion. The first one is champion until a stronger one comes. For the <b>smallest</b> change > to <.'],
        ['mistake', 'max = 0 at the start', 'If all numbers are negative, 0 would win, although it is not in the list. Start with `max = a[0]`.'],
        ['h', 'Count with a condition'],
        ['code', wrap(R`  int age[200], i, young = 0, old = 0;
  for (i = 0; i < 10; i++)
    scanf("%d", &age[i]);
  for (i = 0; i < 10; i++)
    if (age[i] <= 20)
      young++;
    else if (age[i] < 100)
      old++;
  printf("20 or less: %d\n", young);
  printf("21 to 99: %d", old);`), '20 or less: 4\n21 to 99: 5', 'The array has 200 places; ten are used. The age 101 belongs to neither group. The user typed 12 45 20 33 18 101 60 21 5 27.', '12 45 20 33 18 101 60 21 5 27'],
        ['h', 'Search'],
        ['code', wrap(R`  int a[5] = {12, 45, 7, 30, 9}, x, i, pos = -1;
  scanf("%d", &x);
  for (i = 0; i < 5; i++)
    if (a[i] == x)
    {
      pos = i;
      break;
    }
  if (pos >= 0)
    printf("%d found at position %d", x, pos + 1);
  else
    printf("%d not found", x);`), '30 found at position 4', '<b>Linear search</b>: check each element in turn until the number is found or the array ends. The user typed 30.', '30'],
        ['p', '`pos = -1` means “not found yet”, because -1 can never be an index. Without this flag, students often print “not found” once for every element.'],
        ['h', 'Sort'],
        ['code', wrap(R`  int a[5], i, j, t;
  for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
  for (i = 0; i < 4; i++)
    for (j = 0; j < 4 - i; j++)
      if (a[j] > a[j + 1])
      {
        t = a[j];
        a[j] = a[j + 1];
        a[j + 1] = t;
      }
  for (i = 0; i < 5; i++)
    printf("%d ", a[i]);`), '1 3 4 5 8', '<b>Bubble sort</b>: compare neighbours and swap them if they are in the wrong order; after each pass the largest one left has bubbled to the end. The user typed 5 3 8 1 4.', '5 3 8 1 4'],
        ['worked', 'Bubble sort by hand', 'Sort 5 3 8 1 4 in ascending order.', [['Pass 1: 3 5 1 4 8', 'Swaps: 5 with 3, 8 with 1, 8 with 4. The largest is at the end.'], ['Pass 2: 3 1 4 5 8', '5 passes 1 and 4.'], ['Pass 3: 1 3 4 5 8', '3 and 1 change places.'], ['Pass 4: no change', 'n − 1 = 4 passes are enough for 5 numbers.'], ['Comparisons: 4 + 3 + 2 + 1 = 10', 'In general n(n − 1)/2.']]],
        ['key', 'Swapping needs a third box', '`t = a; a = b; b = t;` With only `a = b; b = a;` the old value of a is lost.'],
        ['p', 'For <b>descending</b> order change `>` to `<` in the test. The next program does several jobs with one array.'],
        ['code', wrap(R`  int age[200], n = 5, i, j, t, big, small, count = 0;
  for (i = 0; i < n; i++)
    scanf("%d", &age[i]);
  big = small = age[0];
  for (i = 0; i < n; i++)
  {
    if (age[i] > big) big = age[i];
    if (age[i] < small) small = age[i];
    if (age[i] > 20 && age[i] < 100) count++;
  }
  printf("max %d min %d count %d\n", big, small, count);
  for (i = 0; i < n - 1; i++)
    for (j = i + 1; j < n; j++)
      if (age[j] > age[i])
      {
        t = age[i];
        age[i] = age[j];
        age[j] = t;
      }
  for (i = 0; i < n; i++)
    printf("%d ", age[i]);`), 'max 61 min 15 count 3\n61 45 30 18 15 ', 'An array of size 200 of which five places are used: maximum, minimum, ages between 20 and 100, then descending order (swap when the later one is larger). The user typed 45 15 61 30 18.', '45 15 61 30 18'],
        ['check', 7], ['check', 12], ['check', 16]] },
      { id: 'two-d', h: 'Two dimensional arrays', d: 'Rows and columns, like the seats of a cinema.', k: [['Two dimensional array', 'An array with rows and columns. It needs two index numbers, as in `a[i][j]`.'], ['Matrix', 'Numbers arranged in rows and columns.'], ['Order of a matrix', 'Number of rows × number of columns.']], b: [
        ['fig', D(330, 176, 'A table of four rows and three columns with the names of the elements a[0][0] to a[3][2]', [...[0, 1, 2, 3].flatMap(i => [0, 1, 2].flatMap(j => [['r', 80 + j * 74, 34 + i * 32, 74, 32, i === 2 && j === 1 ? 'mistake' : 'key', 1], ['t', 117 + j * 74, 55 + i * 32, 'a[' + i + '][' + j + ']', i === 2 && j === 1 ? 'mistake' : 'key']])), ...[0, 1, 2].map(j => ['t', 117 + j * 74, 24, 'col ' + j, 'dim']), ...[0, 1, 2, 3].map(i => ['t', 46, 55 + i * 32, 'row ' + i, 'dim'])]), '`int a[4][3];` The red box a[2][1] is in the third row and the second column.'],
        ['table', ['Statement', 'Meaning'], [['`int a[4][3];`', '4 rows, 3 columns, 12 elements'], ['`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};`', 'each inner bracket is one row'], ['`int a[][3] = {{1, 2, 3}, {4, 5, 6}};`', 'rows may be left out, columns may not'], ['`a[1][2]`', 'here 6: second row, third column']]],
        ['h', 'Read and print'],
        ['code', wrap(R`  int a[4][3], i, j;
  for (i = 0; i < 4; i++)
    for (j = 0; j < 3; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 4; i++)
  {
    for (j = 0; j < 3; j++)
      printf("%d\t", a[i][j]);
    printf("\n");
  }`), '1\t2\t3\t\n4\t5\t6\t\n7\t8\t9\t\n10\t11\t12\t', 'A 4 × 3 matrix: 4 rows and 3 columns. The user typed 1 to 12. `\\t` keeps the columns straight.', '1 2 3 4 5 6 7 8 9 10 11 12'],
        ['p', 'You read a page line by line: the line changes slowly, the letters quickly. So <b>rows</b> are the outer loop and <b>columns</b> the inner loop. Memory holds the elements in the same way, row after row.'],
        ['mistake', 'New line at the wrong place', 'Put `printf("\\n");` after the inner loop and inside the outer loop. Otherwise all numbers stand in one line or in one column.'],
        ['key', 'Elements and memory', 'A 4 × 3 array has 4 × 3 = 12 elements. With 4 bytes for each int it needs 48 bytes.'],
        ['h', 'Addition and subtraction'],
        ['code', wrap(R`  int a[2][2] = {{1, 2}, {3, 4}}, b[2][2] = {{5, 6}, {7, 8}};
  int i, j;
  for (i = 0; i < 2; i++)
  {
    for (j = 0; j < 2; j++)
      printf("%d ", a[i][j] + b[i][j]);
    printf("\n");
  }`), '6 8 \n10 12 ', 'Matrix addition. For subtraction write - in place of +.'],
        ['p', 'If the result is needed later, keep it: `c[i][j] = a[i][j] + b[i][j];`. In an exam answer the numbers are usually read with `scanf`; the exam question on the sum of two 3 × 3 matrices shows a full program of that kind.'],
        ['h', 'Transpose'],
        ['code', wrap(R`  int a[3][4], i, j;
  for (i = 0; i < 3; i++)
    for (j = 0; j < 4; j++)
      scanf("%d", &a[i][j]);
  for (j = 0; j < 4; j++)
  {
    for (i = 0; i < 3; i++)
      printf("%d ", a[i][j]);
    printf("\n");
  }`), '1 5 9 \n2 6 10 \n3 7 11 \n4 8 12 ', '<b>Transpose</b> of a 3 × 4 matrix: rows become columns, so print a[i][j] with j in the outer loop. The user typed 1 to 12.', '1 2 3 4 5 6 7 8 9 10 11 12'],
        ['h', 'Diagonals'],
        ['code', wrap(R`  int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
  int i, main_d = 0, other = 0;
  for (i = 0; i < 3; i++)
  {
    main_d = main_d + a[i][i];
    other = other + a[i][2 - i];
  }
  printf("%d %d", main_d, other);`), '15 15', 'Sum of the two diagonals of a 3 × 3 matrix: the main diagonal is a[i][i], the other is a[i][n-1-i].'],
        ['worked', 'Trace the diagonals', 'The matrix has the rows 1 2 3, 4 5 6 and 7 8 9.', [['Main: a[0][0], a[1][1], a[2][2]', 'Row and column number are equal: i == j.'], ['1 + 5 + 9 = 15', 'From the top left to the bottom right.'], ['Other: a[0][2], a[1][1], a[2][0]', 'Here i + j = 2, which is n − 1.'], ['3 + 5 + 7 = 15', 'Only a square matrix has diagonals.']]],
        ['h', 'Sum of each row'],
        ['code', wrap(R`  int a[2][3] = {{70, 60, 80}, {50, 90, 40}};
  int i, j, sum;
  for (i = 0; i < 2; i++)
  {
    sum = 0;
    for (j = 0; j < 3; j++)
      sum = sum + a[i][j];
    printf("Student %d: total %d\n", i + 1, sum);
  }`), 'Student 1: total 210\nStudent 2: total 180', 'sum = 0 stands inside the outer loop: each student begins from zero.'],
        ['check', 2], ['check', 3], ['check', 8], ['check', 11], ['check', 17]] },
      { id: 'strings', h: 'Strings and string functions', d: 'An array of characters with an invisible full stop.', k: [['String', 'An array of characters that ends with the null character `\\0`.'], ['Null character', 'The character `\\0` that marks the end of a string.']], b: [
        ['fig', D(330, 90, 'The word NEPAL in an array of six places, the last one is the null character', [...'NEPAL'.split('').concat('\\0').flatMap((c, i) => [['r', 20 + i * 48, 18, 48, 34, i === 5 ? 'mistake' : 'example', 1], ['t', 44 + i * 48, 41, c, i === 5 ? 'mistake' : 'example'], ['t', 44 + i * 48, 72, String(i), 'ink']])]), 'NEPAL has 5 letters but needs 6 places: `char s[6] = "NEPAL";`'],
        ['p', 'C has no special type for text. It uses a `char` array and puts `\\0` after the last letter, so that printf and strlen know where to stop. The size must be at least <b>letters + 1</b>.'],
        ['table', ['Point', "Character `'A'`", 'String `"A"`'], [['Quotes', 'single', 'double'], ['Memory', '1 byte', '2 bytes: A and \\0'], ['Specifier', '`%c`', '`%s`'], ['Variable', '`char c;`', '`char s[2];`']]],
        ['h', 'Reading and printing'],
        ['table', ['Statement', 'Reads or prints'], [['`scanf("%s", s);`', 'one word; it stops at a space; no &'], ['`gets(s);`', 'a whole line with spaces'], ['`fgets(s, 40, stdin);`', 'a line, at most 39 characters; it also keeps the new line'], ['`printf("%s", s);`', 'the text'], ['`puts(s);`', 'the text and a new line']]],
        ['p', '`gets` does not check the size: a long line writes outside the array. For this reason the C standard of 2011 removed it. NEB answers still use it; on a new compiler use `fgets`.'],
        ['h', 'Functions of string.h'],
        ['table', ['Function', 'Work', 'Example'], [['`strlen(s)`', 'number of characters, without \\0', '"NEPAL" gives 5'], ['`strcpy(a, b)`', 'copies b into a', 'a becomes b'], ['`strcat(a, b)`', 'joins b at the end of a', '"sun", "day" gives "sunday"'], ['`strcmp(a, b)`', 'compares: 0 if equal', 'less than 0 if a comes first'], ['`strrev(s)`', 'turns it around', '"LAPEN"'], ['`strlwr(s)`', 'small letters', '"nepal"'], ['`strupr(s)`', 'capital letters', '"NEPAL"']]],
        ['code', wrap(R`  char a[40] = "Sun", b[20] = "day", c[40];
  printf("%d\n", (int)strlen(a));
  strcpy(c, a);
  printf("%s\n", c);
  strcat(c, b);
  printf("%s\n", c);
  if (strcmp(a, b) == 0)
    printf("same");
  else
    printf("different");`, '#include <string.h>\n'), '3\nSun\nSunday\ndifferent', 'Four functions in one program. c must have room for both words and \\0: 3 + 3 + 1 = 7.'],
        ['worked', 'How does strcmp decide?', 'Compare "cat" and "car".', [['c and c, a and a are equal', 'It goes from left to right.'], ['t is 116, r is 114', 'The first difference decides.'], ['116 > 114: the answer is positive', '"cat" comes after "car", as in a dictionary.'], ['Only the sign counts', 'Some compilers give 2, others give 1.']]],
        ['h', 'Palindrome'],
        ['code', R`#include <stdio.h>
#include <string.h>
int main()
{
  char s[20], t[20];
  scanf("%s", s);
  strcpy(t, s);
  strrev(t);
  if (strcmp(s, t) == 0)
    printf("%s is a palindrome", s);
  else
    printf("%s is not a palindrome", s);
  return 0;
}`, 'madam is a palindrome', 'A palindrome reads the same from both ends. The user typed madam.', 'madam'],
        ['p', '`strrev`, `strlwr` and `strupr` are in Turbo C and Windows compilers. They are not in standard C on Linux.'],
        ['mistake', 'Comparing with ==', '`if (a == b)` compares the places of two strings, not their letters. Use `strcmp(a, b) == 0`. To copy, use `strcpy`, not `=`.'], ['check', 4], ['check', 5], ['check', 6], ['check', 13], ['check', 18], ['check', 19], ['check', 20]] },
      { id: 'string-prog', h: 'String programs', d: 'Counting, joining and comparing with loops and string.h.', k: [['ASCII value', 'The number that stands for a character: A is 65, a is 97, 0 is 48.']], b: [
        ['h', 'Length without strlen'],
        ['code', wrap(R`  char s[50];
  int i = 0;
  gets(s);
  while (s[i] != '\0')
    i++;
  printf("Length = %d", i);`), 'Length = 9', 'Walk until the null character. i then holds the number of steps. A space would also count as one character. The user typed Kathmandu.', 'Kathmandu'],
        ['h', 'Vowels, consonants, digits'],
        ['code', wrap(R`  char s[50];
  int i, v = 0, c = 0, d = 0;
  gets(s);
  for (i = 0; s[i] != '\0'; i++)
  {
    char x = s[i];
    if (x >= '0' && x <= '9')
      d++;
    else if (x == 'a' || x == 'e' || x == 'i' || x == 'o' || x == 'u' ||
             x == 'A' || x == 'E' || x == 'I' || x == 'O' || x == 'U')
      v++;
    else if ((x >= 'a' && x <= 'z') || (x >= 'A' && x <= 'Z'))
      c++;
  }
  printf("length %d vowels %d consonants %d digits %d", i, v, c, d);`), 'length 7 vowels 2 consonants 3 digits 2', 'Length without `strlen`: count until the null character. `gets` reads a line with spaces (old Turbo C habit; new compilers use `fgets`). The user typed Nepal25.', 'Nepal25'],
        ['p', "`x >= '0' && x <= '9'` works because the digits have codes 48 to 57 in order. The letters are in order too, so the same method finds them. A space or a comma belongs to no group."],
        ['h', 'Palindrome without strrev'],
        ['code', wrap(R`  char s[30];
  int i = 0, j, same = 1;
  scanf("%s", s);
  j = strlen(s) - 1;
  while (i < j)
  {
    if (s[i] != s[j])
      same = 0;
    i++;
    j--;
  }
  if (same == 1)
    printf("%s is a palindrome", s);
  else
    printf("%s is not a palindrome", s);`, '#include <string.h>\n'), 'nepal is not a palindrome', 'Two fingers: one from the front, one from the back. The last letter has index length − 1. The user typed nepal.', 'nepal'],
        ['h', 'Capital letters without strupr'],
        ['code', wrap(R`  char s[30];
  int i;
  scanf("%s", s);
  for (i = 0; s[i] != '\0'; i++)
    if (s[i] >= 'a' && s[i] <= 'z')
      s[i] = s[i] - 32;
  printf("%s", s);`), 'NEPAL25', 'A small letter is 32 more than its capital. Digits are left as they are. The user typed Nepal25.', 'Nepal25'],
        ['h', 'Join and compare'],
        ['code', wrap(R`  char a[40] = "Good ", b[] = "Morning";
  strcat(a, b);
  printf("%s %d\n", a, (int)strlen(a));
  if (strcmp("apple", "ball") < 0)
    printf("ball is greater");`, '#include <string.h>\n'), 'Good Morning 12\nball is greater', '`strcat` joins; `strcmp` gives a negative value when the first string comes first in ASCII order.'],
        ['h', 'Several strings'],
        ['code', wrap(R`  char names[5][20];
  int i;
  for (i = 0; i < 5; i++)
    scanf("%s", names[i]);
  for (i = 0; i < 5; i++)
    printf("%s ", names[i]);`), 'Ram Sita Hari Gita Maya ', 'Five strings are stored in a two dimensional char array: each row is one string. The user typed Ram Sita Hari Gita Maya.', 'Ram Sita Hari Gita Maya'],
        ['h', 'Change case and reverse'],
        ['code', wrap(R`  char s[20];
  scanf("%s", s);
  strupr(s);
  printf("%s ", s);
  strlwr(s);
  printf("%s ", s);
  strrev(s);
  printf("%s", s);`, '#include <string.h>\n'), 'NEPAL nepal lapen', '`strupr`, `strlwr` and `strrev` (in Turbo C and Windows compilers). The user typed Nepal.', 'Nepal'],
        ['mistake', 'No room for the join', '`char a[5] = "Good"; strcat(a, "Morning");` writes outside the array. The first string must have room for both.'],
        ['check', 10]] }],
    quiz: [
      ['For `int a[10];` the last element is', ['`a[9]`', 'Counting starts from 0.'], ['`a[10]`', 'This is outside the array.'], ['`a[11]`', 'This is outside the array.'], ['`a[1]`', 'This is the second element.']],
      ['All elements of an array must have', ['the same data type', 'This is the meaning of an array.'], ['the same value', 'The values may be different.'], ['different names', 'They share one name.'], ['a value above zero', 'Any value of the type is allowed.']],
      ['How many elements has `int m[4][3];`?', ['12', '4 rows × 3 columns.'], ['7', 'Multiply, do not add.'], ['43', 'These are two separate numbers.'], ['20', 'It is not (4 + 1) × (3 + 1).']],
      ['Two matrices can be added when they have', ['the same number of rows and of columns', 'Each element needs a partner.'], ['the same number of rows only', 'The columns must be equal too.'], ['different orders', 'Then some elements have no partner.'], ['only positive numbers', 'Any numbers are fine.']],
      ['`strlen("Nepal")` gives', ['5', 'The null character is not counted.'], ['6', 'This is the memory it needs.'], ['4', 'Count all letters.'], ['0', 'This is for an empty string.']],
      ['Which function joins two strings?', ['`strcat`', 'cat is short for concatenate.'], ['`strcpy`', 'It copies.'], ['`strcmp`', 'It compares.'], ['`strlen`', 'It counts.']],
      ['`strcmp(a, b)` gives 0. This means that', ['the strings are the same', 'There is no difference.'], ['the strings are different', 'Then it is not 0.'], ['a is empty', 'It tells about equality only.'], ['there is an error', '0 is a normal answer.']],
      ["To sort n numbers, bubble sort needs at most", ["n − 1 passes", "After each pass one more largest number is in its final place, so n − 1 passes are enough."], ["n passes", "After n − 1 passes the last number is already in place."], ["1 pass", "One pass only moves the largest number to the end."], ["n^2 passes", "n^2 is about the number of comparisons, not passes."]],
      ['The transpose of a 3 × 4 matrix has order', ['4 × 3', 'Rows and columns change places.'], ['3 × 4', 'That is the original order.'], ['3 × 3', 'No elements are lost.'], ['4 × 4', 'There are only 12 elements.']],
      ['int a[5] = {1, 2}; The value of a[4] is', ['0', 'The places not given are filled with 0.'], ['2', 'Values are not repeated.'], ['1', 'Only a[0] is 1.'], ['unknown', 'When a list is given, the rest becomes 0.']],
      ['Which function joins two strings?', ['strcat', 'It adds the second to the end of the first.'], ['strcpy', 'It copies.'], ['strcmp', 'It compares.'], ['strlen', 'It counts.']],
      ['The sum of a[i][i] over all i of a square matrix gives', ['the sum of the main diagonal', 'Row and column numbers are equal there.'], ['the sum of all elements', 'That needs two loops.'], ['the sum of the first row', 'That is a[0][j].'], ['the sum of the first column', 'That is a[i][0].']],
      ['The index of the last element of int a[10] is', ['9', 'Counting starts at 0.'], ['10', 'That is outside the array.'], ['1', 'That is the second element.'], ['11', 'That is outside the array.']],
      ['strcmp("ab", "ab") returns', ['0', 'Equal strings give 0.'], ['1', 'A positive value means the first is greater.'], ['-1', 'A negative value means the first is smaller.'], ['2', 'It does not return the length.']],
      ['`float w[20];` needs how many bytes, with 4 bytes for each float?', ['80', '20 × 4.'], ['20', 'This is the number of elements.'], ['24', 'Multiply, do not add.'], ['5', 'This is 20 ÷ 4.']],
      ['Which declaration is wrong?', ['`int a[];`', 'There is neither a size nor a list of values.'], ['`int a[4];`', 'This is right: four places.'], ['`int a[] = {4, 7};`', 'This is right: the size becomes 2.'], ['`int a[3] = {1};`', 'This is right: the rest becomes 0.']],
      ['In linear search, how many comparisons are needed at most for 50 elements?', ['50', 'The number may be the last one, or not there.'], ['25', 'This is the average when it is there.'], ['1', 'This happens only if it is the first.'], ['49', 'The last element must also be tested.']],
      ['`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};` What is `a[1][0]`?', ['4', 'Row 1 is the second row, column 0 the first column.'], ['2', 'This is a[0][1].'], ['1', 'This is a[0][0].'], ['5', 'This is a[1][1].']],
      ['Which statement copies the text of b into the char array a?', ['`strcpy(a, b);`', 'The first name receives, the second gives.'], ['`a = b;`', 'An array cannot be given a value like this.'], ['`strcpy(b, a);`', 'This copies in the other direction.'], ['`strcat(a, b);`', 'This joins b after the old text of a.']],
      ['`strlen("Class 11")` is', ['8', 'The space is also a character.'], ['7', 'The space was not counted.'], ['9', 'The null character is not counted.'], ['2', 'This is the number of words.']],
      ['What does `strcmp("Ram", "ram")` tell?', ['"Ram" comes first', 'R is 82 and r is 114, so the answer is negative.'], ['they are equal', 'Capital and small letters have different codes.'], ['"ram" comes first', 'Small letters have larger codes.'], ['the length is 3', 'strcmp does not measure length.']],
      ['To print an array of 5 elements in reverse order, the loop is', ['`for (i = 4; i >= 0; i--)`', 'It begins at the last index and ends at 0.'], ['`for (i = 5; i > 0; i--)`', 'a[5] does not exist and a[0] is missed.'], ['`for (i = 0; i < 5; i++)`', 'This is the normal order.'], ['`for (i = 4; i > 0; i--)`', 'a[0] is missed.']]
    ],
    cards: [['First index of an array?', '0'], ['Character at the end of a string?', '`\\0`'], ['Function to copy a string?', '`strcpy`'], ['Header for string functions?', '`string.h`'], ['How many loops for a matrix?', 'Two, one inside the other'],
      ['ASCII of A, a, 0', '65, 97, 48'], ['Main diagonal element', 'a[i][i]'],
      ['Declare an array of 10 marks with decimals?', '`float marks[10];`'], ['Number of comparisons in one pass of bubble sort for 5 numbers (first pass)?', '4'], ['Transpose: which index goes in the outer loop?', 'The column j'], ['Condition for the other diagonal of a 3 × 3 matrix?', 'i + j = 2'], ['Difference between strcpy and strcat?', 'strcpy replaces the old text; strcat adds after it'], ['Why is gets dangerous?', 'It does not check the size, so a long line writes outside the array']],
    exam: [
      { g: 'C', stem: '', parts: [['Write a program to input the elements of a 4 × 3 matrix and print its elements properly using an array.', [['Header file and `main()`', 1], ['Declares `int a[4][3], i, j;`', 1], ['Outer loop for 4 rows', 1], ['Inner loop for 3 columns', 1], ['Reads with `scanf("%d", &a[i][j]);`', 1], ['Second pair of loops for printing', 1], ['Prints with `printf("%d\\t", a[i][j]);`', 1], ['New line after each row', 1]], ['code', wrap(R`  int a[4][3], i, j;
  printf("Enter 12 numbers:\n");
  for (i = 0; i < 4; i++)
    for (j = 0; j < 3; j++)
      scanf("%d", &a[i][j]);
  printf("The matrix is:\n");
  for (i = 0; i < 4; i++)
  {
    for (j = 0; j < 3; j++)
      printf("%d\t", a[i][j]);
    printf("\n");
  }`), 'Enter 12 numbers:\nThe matrix is:\n5\t1\t2\t\n3\t8\t4\t\n6\t0\t7\t\n9\t2\t1\t', null, '5 1 2 3 8 4 6 0 7 9 2 1']]] },
      { g: 'B', stem: '', parts: [['What is an array? Write a C program to find the sum of n numbers with an array.', [['Values of the same type under one name', 1], ['Declares the array and reads n', 1], ['Loop reads `a[i]`', 1], ['Adds `sum = sum + a[i];`', 1], ['Prints the sum', 1]], ['code', wrap(R`  int a[50], n, i, sum = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++)
  {
    scanf("%d", &a[i]);
    sum = sum + a[i];
  }
  printf("Sum = %d", sum);`), 'Sum = 60', 'With n = 3 and 10, 20, 30.', '3 10 20 30']]] },
      { g: 'B', stem: '', parts: [['What is a string? Explain any four string functions with examples.', [['Array of characters that ends with `\\0`', 1], ['`strlen` gives the length', 1], ['`strcpy` copies', 1], ['`strcat` joins', 1], ['`strcmp`, `strrev`, `strlwr` or `strupr`, with an example', 1]]]] },
      { g: 'C', stem: '', parts: [['Write a C program to read n numbers into an array and sort them in ascending order.', [['`#include <stdio.h>`, main and the array declaration `int a[50]`', 1], ['Reads n, then each element with a loop', 1], ['Two loops compare each element `a[i]` with every later element `a[j]`', 1], ['Swaps the two with a third box t when they are in the wrong order', 1], ['Prints the elements, now in order', 1]], ['code', wrap(R`  int a[50], n, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++)
    scanf("%d", &a[i]);
  for (i = 0; i < n - 1; i++)
    for (j = i + 1; j < n; j++)
      if (a[i] > a[j]) {
        t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
  for (i = 0; i < n; i++)
    printf("%d ", a[i]);`), '1 2 3 4 5', 'With n = 5 and the numbers 4 1 3 5 2.', '5\n4\n1\n3\n5\n2']], ['Write a C program to find the largest of n numbers stored in an array.', [['Takes the first element as the largest', 1], ['Loop compares every element with it and keeps the bigger', 1], ['Prints the largest', 1]], ['code', wrap(R`  int a[50], n, i, big;
  scanf("%d", &n);
  for (i = 0; i < n; i++)
    scanf("%d", &a[i]);
  big = a[0];
  for (i = 1; i < n; i++)
    if (a[i] > big)
      big = a[i];
  printf("Largest = %d", big);`), 'Largest = 9', 'With n = 4 and the numbers 7 9 2 5.', '4\n7\n9\n2\n5']]] },
      { g: 'B', stem: '', parts: [['Write a C program to read a 3 × 4 matrix and print its transpose.', [['Declare int a[3][4]', 1], ['Nested loops to read', 1], ['Outer loop over columns', 1], ['Inner loop over rows printing a[i][j]', 1], ['New line after each row of the transpose', 1]]]] },
      { g: 'B', stem: '', parts: [['Write a C program to find the length of a string without using strlen().', [['Declare a char array', 1], ['Read the string', 1], ['Loop while s[i] is not the null character', 1], ['Increase the counter', 1], ['Print the length', 1]]]] },
      { g: 'C', stem: '', parts: [['Write a C program to read two 3 × 3 matrices and print their sum.', [['Header, main and `int a[3][3], b[3][3], i, j;`', 1], ['Nested loops read the first matrix', 1], ['Nested loops read the second matrix', 1], ['Outer loop for rows and inner loop for columns in printing', 1], ['Prints `a[i][j] + b[i][j]`', 1], ['New line after each row', 1]], ['code', wrap(R`  int a[3][3], b[3][3], i, j;
  for (i = 0; i < 3; i++)
    for (j = 0; j < 3; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 3; i++)
    for (j = 0; j < 3; j++)
      scanf("%d", &b[i][j]);
  for (i = 0; i < 3; i++)
  {
    for (j = 0; j < 3; j++)
      printf("%d\t", a[i][j] + b[i][j]);
    printf("\n");
  }`), '10\t10\t10\t\n10\t10\t10\t\n10\t10\t10\t', 'With 1 to 9 and then 9 to 1.', '1 2 3 4 5 6 7 8 9 9 8 7 6 5 4 3 2 1']], ['When can two matrices be added? What must change for subtraction?', [['Both must have the same number of rows and columns', 1], ['Write - in place of + in the print statement', 1]]]] },
      { g: 'B', stem: '', parts: [['Write a C program to find the sum of the main diagonal elements of a 3 × 3 matrix.', [['Header, main and `int a[3][3]`', 1], ['`sum = 0` before the loops', 1], ['Nested loops read the matrix', 1], ['Adds `a[i][i]`, or tests i == j', 1], ['Prints the sum', 1]], ['code', wrap(R`  int a[3][3], i, j, sum = 0;
  for (i = 0; i < 3; i++)
    for (j = 0; j < 3; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 3; i++)
    sum = sum + a[i][i];
  printf("Sum = %d", sum);`), 'Sum = 15', 'With the numbers 1 to 9: 1 + 5 + 9.', '1 2 3 4 5 6 7 8 9']]] },
      { g: 'B', stem: '', parts: [['Write a C program to read a word and test whether it is a palindrome.', [['Includes `string.h`, declares two char arrays', 1], ['Reads the word with scanf', 1], ['Copies it with strcpy and reverses the copy with strrev', 1], ['Compares with `strcmp(s, t) == 0`', 1], ['Prints the right message in both cases', 1]], ['code', wrap(R`  char s[30], t[30];
  scanf("%s", s);
  strcpy(t, s);
  strrev(t);
  if (strcmp(s, t) == 0)
    printf("Palindrome");
  else
    printf("Not palindrome");`, '#include <string.h>\n'), 'Palindrome', 'With the word level.', 'level']]] },
      { g: 'B', stem: '', parts: [['Write a C program to search a number in an array of ten numbers.', [['Header, main and `int a[10]`', 1], ['Loop reads the ten numbers, then reads the number to search', 1], ['Loop compares each element with it', 1], ['Remembers the position, or leaves with break', 1], ['Prints found with position, or not found', 1]], ['code', wrap(R`  int a[10], i, x, pos = 0;
  for (i = 0; i < 10; i++)
    scanf("%d", &a[i]);
  scanf("%d", &x);
  for (i = 0; i < 10; i++)
    if (a[i] == x)
    {
      pos = i + 1;
      break;
    }
  if (pos > 0)
    printf("Found at position %d", pos);
  else
    printf("Not found");`), 'Found at position 4', 'The number to search is 8.', '3 9 5 8 1 7 2 6 4 0 8']]] },
      { g: 'B', stem: '', parts: [['Differentiate between a one dimensional and a two dimensional array with declaration, use and example.', [['One dimensional: a list, one index', 1], ['Two dimensional: rows and columns, two indexes', 1], ['`int a[5];` and `int m[4][3];`', 1], ['One loop; two loops, one inside the other', 1], ['Example: marks of a student; marks of students in subjects, or a matrix', 1]]]] }],
    doubts: [
      ['Why does an array start from 0?', 'array 0 bata kina suru huncha index', 'How far is the first element from the start?', ['The index is the distance from the beginning.', 'The first element is 0 steps away.', 'a[i] is at start + i × size.'], 'The index tells how many places to move from the first element. For the first one you do not move.', ['With 4 bytes for each int, how far is a[3] from a[0]?', '12 bytes.'], 'one-d'],
      ['Why is there no & for a string in scanf?', 'scanf string ma & kina chahidaina', 'What does the name of an array mean?', ['scanf needs an address.', 'The name of an array is already the address of its first element.', 'So no & is needed.'], 'For `char s[20];` the name `s` already gives the address. Write `scanf("%s", s);`.', ['And for one element a[2] of an int array?', 'It needs &: `&a[2]`.'], 'strings'],
      ['scanf reads only my first name. Why?', 'scanf le first name matra padhcha space gets', 'What does scanf do at a space?', ['%s stops at a space.', 'gets(s) reads the whole line.', 'In new compilers use fgets.'], '`%s` ends at the first space. For a full name use `gets(s);`, which is accepted in NEB answers.', ['Which function prints a string and then a new line?', '`puts`.'], 'strings'],
      ['Which loop is for rows and which for columns?', 'matrix ma kun loop row kun column', 'Which changes slowly when you read a page?', ['You read row 1 completely, then row 2.', 'The row changes slowly: outer loop.', 'The column changes fast: inner loop.'], 'Outer loop i for rows, inner loop j for columns, and `a[i][j]` in the middle.', ['For a 2 × 5 matrix, what is the limit of j?', 'j < 5.'], 'two-d'],
      ['Why does a string need one extra place?', 'string ma ek thau badhi kina', 'What marks the end of a string?', ['C keeps no length.', 'It puts the null character at the end.', 'So NEPAL needs 6 places.'], 'The null character \\0 takes one place.', ['How many places does "Ram" need?', '4.'], 'strings'],
      ['What happens if I use a[5] in an array of five?', 'array bahira index out of bounds a[5] ke huncha', 'Who checks the index in C?', ['The places are a[0] to a[4].', 'a[5] is the memory after the array.', 'C does not check. You read or destroy other data.'], 'There may be no message at all, only a strange value or a crash. The runner on this site stops and tells you; Turbo C does not. Use `i < 5`, never `i <= 5`.', ['Which is the last index of `int a[50]`?', '49.'], 'one-d'],
      ['Do I read n first, or fix the size?', 'array ko size n kasari dine scanf', 'Can the size be known before the program runs?', ['In old C the size must be a constant.', 'So declare enough: int a[100];', 'Then read n and use only n places.'], 'Declare the array larger than you need, read n, and let the loop run while i < n.', ['A class has 45 students. Which size is safe?', 'Any size of 45 or more, such as 50 or 100.'], 'one-d']],
    lab: { h: 'Walk along an array', p: 'The array is 12, 7, 45, 3, 20. When does max change?', v: [['k', 'Task (largest, sum)', 0, 1, 1, 0, ''], ['s', 'Step', 1, 6, 1, 1, '']],
      out: v => { const x = COMP.scan(v); return [['i', x.i == null ? 'loop ended' : x.i], [v.k ? 'sum' : 'max', x.val]]; }, say: v => COMP.scan(v).say },
    acts: [
      { t: 'run', h: 'Average of five marks', p: 'Read five whole numbers into an array and print the average with two decimals.', code: wrap(R`  int a[5], i, sum = 0;
  for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
  /* add them, then print with %.2f */
`), sol: wrap(R`  int a[5], i, sum = 0;
  for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
  for (i = 0; i < 5; i++)
    sum = sum + a[i];
  printf("%.2f", sum / 5.0);`), cases: [['70 65 80 55 90', '72.00'], ['1 2 3 4 6', '3.20']], why: 'Dividing by 5.0 keeps the part after the point.' },
      { t: 'run', h: 'Matrix subtraction', p: 'Read two 2 × 2 matrices. Print A - B with a space after each number and a new line after each row.', code: wrap(R`  int a[2][2], b[2][2], i, j;
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &b[i][j]);
  /* print the difference */
`), sol: wrap(R`  int a[2][2], b[2][2], i, j;
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &b[i][j]);
  for (i = 0; i < 2; i++)
  {
    for (j = 0; j < 2; j++)
      printf("%d ", a[i][j] - b[i][j]);
    printf("\n");
  }`), cases: [['9 8 7 6 1 2 3 4', '8 6 \n4 2 '], ['5 5 5 5 5 5 5 5', '0 0 \n0 0 ']] },
      { t: 'run', h: 'Count the vowels', p: 'Read one word in small letters. Print how many of its letters are a, e, i, o or u.', code: R`#include <stdio.h>
#include <string.h>
int main()
{
  char s[40];
  int i, count = 0;
  scanf("%s", s);
  for (i = 0; i < strlen(s); i++)
    if (s[i] == 'a')
      count++;
  printf("%d", count);
  return 0;
}`, sol: R`#include <stdio.h>
#include <string.h>
int main()
{
  char s[40];
  int i, count = 0;
  scanf("%s", s);
  for (i = 0; i < strlen(s); i++)
    if (s[i] == 'a' || s[i] == 'e' || s[i] == 'i' || s[i] == 'o' || s[i] == 'u')
      count++;
  printf("%d", count);
  return 0;
}`, cases: [['education', '5'], ['nepal', '2'], ['rhythm', '0']] },
      { t: 'match', h: 'Match the string function', p: 'With a = "sun" and b = "day".', pairs: [['`strlen(a)`', '3'], ['`strcat(a, b)`', 'sunday'], ['`strrev(b)`', 'yad'], ['`strupr(a)`', 'SUN'], ['`strcmp(a, a)`', '0']] }]
  });
})();
