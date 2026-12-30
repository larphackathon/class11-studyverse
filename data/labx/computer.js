/* Full practical write-ups for Computer Science: aim, apparatus, procedure, sample readings, calculation, result, errors and more viva. */
LABX('computer', {
  'Verify logic gates on a simulator': {
    aim: 'To verify the truth tables of the AND, OR, NOT, NAND, NOR, XOR and XNOR gates on a logic simulator.',
    app: ['A computer', 'A logic gate simulator, such as Logisim or an online simulator', 'Input switches, output lamps and connecting wires from the simulator'],
    steps: ['Open the simulator and start a new circuit.', 'Place two input switches, one AND gate and one output lamp.', 'Join each switch to an input of the gate, and join the output to the lamp.', 'Set the switches to 00 and write 1 if the lamp glows and 0 if it does not.', 'Repeat for the input pairs 01, 10 and 11.', 'Replace the gate with OR, NAND, NOR, XOR and XNOR in turn and repeat.', 'For the NOT gate use one switch only and try 0 and 1.', 'Compare each column with the theoretical truth table and save the circuit.'],
    table: [['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], [['0', '0', '0', '0', '1', '1', '0', '1'], ['0', '1', '0', '1', '1', '0', '1', '0'], ['1', '0', '0', '1', '1', '0', '1', '0'], ['1', '1', '1', '1', '0', '0', '0', '1']]],
    calc: ['NOT gate: input 0 gives output 1, and input 1 gives output 0.', 'Boolean expressions of the gates:', ['list', ['AND: Y = A.B', 'OR: Y = A + B', 'NOT: Y = A′', 'NAND: Y = (A.B)′', 'NOR: Y = (A + B)′', 'XOR: Y = A′.B + A.B′', 'XNOR: Y = A.B + A′.B′']]],
    result: 'The outputs of all seven gates on the simulator agreed with their truth tables.',
    err: ['A wire that looks joined is not really connected to the pin.', 'The wrong gate is picked because the symbols look alike, such as OR and XOR.', 'The output is written before the switch has been changed.'],
    viva: [['What is a logic gate?', 'An electronic circuit that gives one output from one or more inputs according to a fixed logical rule.'], ['Name the basic gates.', 'AND, OR and NOT.'], ['How many rows has the truth table of a gate with 3 inputs?', '2^3 = 8 rows.'], ['How is a NOT gate made from a NAND gate?', 'Join both inputs of the NAND gate together.'], ['State one De Morgan theorem.', '(A + B)′ = A′.B′']]
  },
  'Manage files and settings in Windows': {
    aim: 'To manage files and folders and to change the common settings of the Windows operating system.',
    app: ['A computer with Windows 10 or Windows 11', 'An administrator account, with permission from the teacher', 'A connected or default printer entry (a PDF printer is enough)'],
    steps: ['Open File Explorer with Windows key + E.', 'Make a folder named Practical and, inside it, two folders named Source and Backup.', 'Make a text file note.txt in Source, type one line and save it.', 'Copy note.txt to Backup, then rename the copy to note-old.txt.', 'Move note.txt to Backup and search for it with the search box.', 'Delete note-old.txt, open the Recycle Bin and restore it.', 'In Settings, open Accounts and add a local account with a password.', 'Change the date and time, the desktop picture and the default printer in Settings.', 'Search for Disk Cleanup, choose the drive, select the files and run it.'],
    table: [['Task', 'Action', 'Observation'], [['Make a folder', 'Ctrl+Shift+N, type the name', 'A new empty folder appears'], ['Copy a file', 'Ctrl+C, then Ctrl+V', 'The file is in both folders'], ['Move a file', 'Ctrl+X, then Ctrl+V', 'The file is only in the new folder'], ['Rename a file', 'Select it and press F2', 'The name changes, the content does not'], ['Delete a file', 'Press Delete', 'The file goes to the Recycle Bin']]],
    result: 'Files and folders were created, copied, moved, renamed, searched and restored, and the account, date, desktop picture, printer and disk cleanup settings were used successfully.',
    err: ['The file is pasted in the wrong folder.', 'The extension of a file is changed while renaming, so it does not open properly.', 'Some settings stay locked because the account is not an administrator account.'],
    viva: [['What is an operating system?', 'System software that manages the hardware and software of a computer and gives an interface to the user.'], ['What does Shift+Delete do?', 'It deletes the item without sending it to the Recycle Bin.'], ['What is the extension of a file?', 'The part of the name after the dot, which shows the type of the file, such as .txt.'], ['What is the use of Disk Cleanup?', 'It removes temporary and unwanted files to free space on the disk.'], ['Why is a password set on an account?', 'To stop other people from using the files and settings of that account.']]
  },
  'Basic Linux commands': {
    aim: 'To practise the basic commands of the Linux operating system for folders, files, date and users.',
    app: ['A computer with Linux (such as Ubuntu), or a Linux terminal inside Windows or online', 'A terminal window'],
    steps: ['Open the terminal with Ctrl+Alt+T.', 'Type `pwd` and note the folder you are in.', 'Type `mkdir notes` and then `cd notes`.', 'Type `touch a.txt` and check with `ls -l`.', 'Copy with `cp a.txt b.txt`, rename with `mv b.txt c.txt` and check with `ls`.', 'Remove the file with `rm c.txt` and check again with `ls`.', 'Run `date`, `who` and `cal` and write their output.'],
    table: [['Command', 'Output or effect'], [['`pwd`', '`/home/student`'], ['`mkdir notes`, then `cd notes`', 'A folder notes is made and opened'], ['`touch a.txt`', 'An empty file a.txt is made'], ['`cp a.txt b.txt`', 'Two files: a.txt and b.txt'], ['`rm c.txt`', 'Only a.txt is left']]],
    calc: ['Sample terminal session (names, dates and sizes differ from computer to computer):', ['code', `$ pwd
$ mkdir notes
$ cd notes
$ touch a.txt
$ ls -l
$ cp a.txt b.txt
$ mv b.txt c.txt
$ ls
$ rm c.txt
$ ls
$ date
$ who
$ cal`, `/home/student
total 0
-rw-rw-r-- 1 student student 0 Dec 22 10:15 a.txt
a.txt  c.txt
a.txt
Tue Dec 22 10:16:05 +0545 2026
student  tty2  2026-12-22 10:02
   December 2026
Su Mo Tu We Th Fr Sa
       1  2  3  4  5
 6  7  8  9 10 11 12
13 14 15 16 17 18 19
20 21 22 23 24 25 26
27 28 29 30 31`, 'The outputs are listed in the order of the commands that print something.']],
    result: 'The basic Linux commands were run in the terminal and each gave the expected output.',
    err: ['A command is typed with a capital letter or without the space before its option.', 'A command is run in the wrong folder, so the file is not found.', 'The terminal reports an error because a folder with the same name already exists.'],
    viva: [['What is Linux?', 'A free and open source operating system.'], ['What does `cd ..` do?', 'It goes to the parent folder.'], ['What is the difference between `cp` and `mv`?', '`cp` keeps the old file and makes a copy. `mv` moves or renames the file.'], ['What does the option `-l` of `ls` show?', 'A long list with permissions, owner, size, date and name.'], ['Which command removes an empty folder?', '`rmdir`'], ['Which command shows the manual of another command?', '`man`']]
  },
  'Letter and mail merge in a word processor': {
    aim: 'To write an invitation letter and send it to many people with mail merge in a word processor.',
    app: ['A computer', 'A word processor such as Microsoft Word or LibreOffice Writer', 'A printer, or Print to PDF'],
    steps: ['Open a new document, set A4 paper and type the invitation from Sunrise.', 'Add a header, format the title and paragraphs, and save the file as invite.docx.', 'Choose Mailings, Select Recipients, Type a New List (or use a table saved in another file).', 'Enter the columns Name and Address with at least four records and save the list.', 'Place the cursor after "Dear" and insert the fields with Insert Merge Field.', 'Click Preview Results and move through the records to check them.', 'Choose Finish and Merge, then Edit Individual Documents.', 'Save the merged letters and print them or save them as PDF.'],
    table: [['S.N.', 'Name', 'Address', 'First line of the letter'], [['1', 'Asha Sharma', 'Lalitpur', 'Dear Asha Sharma,'], ['2', 'Bikash Rai', 'Bhaktapur', 'Dear Bikash Rai,'], ['3', 'Nima Sherpa', 'Kathmandu', 'Dear Nima Sherpa,'], ['4', 'Puja Karki', 'Kirtipur', 'Dear Puja Karki,']]],
    calc: ['Main document with merge fields:', ['code', `Date: 22 December 2026

«Name»
«Address»

Dear «Name»,

You are invited to the annual function of Sunrise on
Friday, 8 January 2027, at 11 a.m. in the college hall.
We shall be happy to see you.

Yours sincerely,
The Coordinator`]],
    result: 'Four invitation letters, each with its own name and address, were made from one main document and one data source.',
    err: ['A wrong field is inserted, so an address appears in place of a name.', 'A spelling mistake in the data source is repeated in the merged letter.', 'The space or comma around a merge field is missed.'],
    viva: [['What is mail merge?', 'A feature that makes many letters from one main document and a list of data.'], ['What is a merge field?', 'A place holder in the main document that is filled from a column of the data source.'], ['Which key combination saves a document?', 'Ctrl+S.'], ['What is the difference between Save and Save As?', 'Save updates the same file. Save As makes a file with a new name, place or type.'], ['What is page orientation?', 'The direction of the page: portrait (tall) or landscape (wide).']]
  },
  'Mark sheet in a spreadsheet': {
    aim: 'To prepare a mark sheet in a spreadsheet using formulas and to draw a column chart of the totals.',
    app: ['A computer', 'A spreadsheet program such as Microsoft Excel or LibreOffice Calc'],
    steps: ['Type the headings in row 1: Name in A1, five subjects in B1 to F1, then Total, Average, Highest and Result in G1 to J1.', 'Enter the names and marks from row 2.', 'In G2 type `=SUM(B2:F2)` and in H2 type `=AVERAGE(B2:F2)`.', 'In I2 type `=MAX(B2:F2)`.', 'In J2 type `=IF(MIN(B2:F2)>=35,"Pass","Fail")`.', 'Select G2 to J2 and drag the fill handle down to the last student.', 'Select the names and totals (hold Ctrl) and insert a column chart.', 'Give the chart a title and axis titles, and save the file.'],
    table: [['Name', 'Eng', 'Nep', 'Math', 'Phy', 'Comp', 'Total', 'Average', 'Highest', 'Result'], [['Asha', '72', '65', '81', '68', '90', '376', '75.2', '90', 'Pass'], ['Bikash', '55', '60', '32', '48', '70', '265', '53', '70', 'Fail'], ['Nima', '64', '71', '58', '62', '75', '330', '66', '75', 'Pass'], ['Puja', '80', '76', '92', '85', '88', '421', '84.2', '92', 'Pass']]],
    calc: ['Check for row 2 (Asha):', ['steps', ['Total = 72 + 65 + 81 + 68 + 90 = 376', 'Average = {376//5} = 75.2', 'Highest = 90', 'Lowest = 65, which is not less than 35, so the result is Pass']], 'Bikash has 32 in Math, which is below 35, so his result is Fail.'],
    result: 'The mark sheet gave the total, average, highest mark and result of each student correctly, and the totals were shown in a column chart.',
    err: ['A wrong range is selected in a formula.', 'A mark is typed as text, so SUM leaves it out.', 'The chart is made with wrong or extra columns selected.'],
    viva: [['What is a cell address?', 'The column letter and row number of a cell, such as B2.'], ['What is the difference between a workbook and a worksheet?', 'A workbook is the file. A worksheet is one sheet inside it.'], ['What does the function COUNT do?', 'It counts the cells that contain numbers.'], ['What does `#DIV/0!` mean?', 'A formula is dividing by zero or by an empty cell.'], ['What type of reference is $B2?', 'A mixed reference: the column is fixed and the row changes.']]
  },
  'Presentation with animation': {
    aim: 'To make and present a slide show with a chart, a picture, a transition and animation.',
    app: ['A computer', 'A presentation program such as Microsoft PowerPoint or LibreOffice Impress', 'A picture that you are allowed to use', 'A projector, if available'],
    steps: ['Choose one topic and write an outline of 6 to 8 slides.', 'Open a new presentation and choose one design theme.', 'Make the title slide with the topic and your name.', 'Add the content slides with short points.', 'Insert one chart and one picture on suitable slides.', 'Apply one transition to all slides.', 'Add a simple entrance animation, such as Appear or Fade, to the points.', 'Press F5 to run the show, check the timing and save the file.'],
    table: [['Slide', 'Content', 'Effect used'], [['1', 'Title: Saving Water, name of the presenter', 'Fade transition'], ['2', 'Why water matters (3 points)', 'Points appear one by one'], ['3', 'Chart of daily water use at home', 'Chart fades in'], ['4', 'Picture and ways to save water', 'Picture appears, then points'], ['5', 'Summary and thank you', 'Fade transition']]],
    calc: ['The table shows 5 slides as a sample. A full presentation has 6 to 8 slides.'],
    result: 'A slide show with one design, a chart, a picture, a transition and animation was made and presented.',
    err: ['Long sentences make the slide hard to read.', 'The text colour is close to the background colour.', 'A picture is stretched out of shape while resizing.'],
    viva: [['What is a slide?', 'One page of a presentation.'], ['What is a slide layout?', 'The arrangement of title, text and picture boxes on a slide.'], ['Which key stops the slide show?', 'Esc.'], ['What is the use of the slide master?', 'It changes the design of all the slides from one place.'], ['Which view is used to change the order of slides?', 'Slide sorter view.']]
  },
  'C: input, formula, output': {
    aim: 'To write a C program that reads principal, time and rate and prints the simple interest.',
    app: ['A computer', 'A C compiler with an editor, such as Code::Blocks, or the C runner on this site'],
    steps: ['Open the editor and make a new file named interest.c.', 'Include `stdio.h` and write the `main` function.', 'Declare `p`, `t`, `r` and `i` as `float`.', 'Print a message asking for the values.', 'Read the three values with `scanf`.', 'Calculate `i = p * t * r / 100`.', 'Print the interest with `%.2f`.', 'Compile, run with sample values and check the answer by hand.'],
    table: [['Input (P, T, R)', 'Expected output'], [['5000 2 10', '1000.00'], ['12000 3 8', '2880.00'], ['2500 1.5 12', '450.00']]],
    calc: ['Hand check for P = 5000, T = 2, R = 10: I = {5000 × 2 × 10//100} = 1000.', ['code', String.raw`#include <stdio.h>
int main() {
    float p, t, r, i;
    printf("Enter principal, time and rate:\n");
    scanf("%f %f %f", &p, &t, &r);
    i = p * t * r / 100;
    printf("Simple interest = %.2f\n", i);
    return 0;
}`, `Enter principal, time and rate:
Simple interest = 1000.00`, '', '5000 2 10']],
    result: 'The program ran without error and gave the correct simple interest (1000.00 for P = 5000, T = 2, R = 10).',
    err: ['The format specifier does not match the type of the variable.', 'The values are typed in a different order from that in `scanf`.', 'A semicolon or a double quote is missed, so the program does not compile.'],
    viva: [['What is a variable?', 'A named place in memory that stores a value.'], ['What does `%.2f` mean?', 'Print a decimal number with two digits after the point.'], ['What is the use of a compiler?', 'It translates the whole source program into machine code and reports errors.'], ['What does `\\n` do?', 'It moves the output to a new line.'], ['Why is `return 0` written in `main`?', 'It tells the operating system that the program ended successfully.']]
  },
  'C: decisions and loops': {
    aim: 'To write C programs using decisions and loops: largest of three numbers, multiplication table, factorial and sum of digits.',
    app: ['A computer', 'A C compiler with an editor, such as Code::Blocks, or the C runner on this site'],
    steps: ['Write the program for the largest of three numbers using `if`, `else if` and `else`.', 'Compile it and test it with the largest number in the first, second and third place.', 'Write the multiplication table program using a `for` loop from 1 to 10.', 'Write the factorial program, starting the product from 1.', 'Write the sum of digits program using a `while` loop with `% 10` and `/ 10`.', 'Run each program with the sample input and check the output.', 'Save each program in a separate file.'],
    table: [['Program', 'Input', 'Expected output'], [['Largest of three', '12 45 30', 'Largest = 45'], ['Multiplication table', '7', '7 x 1 = 7 up to 7 x 10 = 70'], ['Factorial', '5', '120'], ['Sum of digits', '1234', '10']]],
    calc: ['1. Largest of three numbers', ['code', String.raw`#include <stdio.h>
int main() {
    int a, b, c;
    printf("Enter three numbers:\n");
    scanf("%d %d %d", &a, &b, &c);
    if (a >= b && a >= c)
        printf("Largest = %d\n", a);
    else if (b >= c)
        printf("Largest = %d\n", b);
    else
        printf("Largest = %d\n", c);
    return 0;
}`, `Enter three numbers:
Largest = 45`, '', '12 45 30'], '2. Multiplication table', ['code', String.raw`#include <stdio.h>
int main() {
    int n, i;
    printf("Enter a number:\n");
    scanf("%d", &n);
    for (i = 1; i <= 10; i++)
        printf("%d x %d = %d\n", n, i, n * i);
    return 0;
}`, `Enter a number:
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70`, '', '7'], '3. Factorial', ['code', String.raw`#include <stdio.h>
int main() {
    int n, i;
    long f = 1;
    printf("Enter n:\n");
    scanf("%d", &n);
    for (i = 1; i <= n; i++)
        f = f * i;
    printf("Factorial = %ld\n", f);
    return 0;
}`, `Enter n:
Factorial = 120`, '', '5'], '4. Sum of digits', ['code', String.raw`#include <stdio.h>
int main() {
    int n, sum = 0;
    printf("Enter a number:\n");
    scanf("%d", &n);
    while (n > 0) {
        sum = sum + n % 10;
        n = n / 10;
    }
    printf("Sum of digits = %d\n", sum);
    return 0;
}`, `Enter a number:
Sum of digits = 10`, '', '1234']],
    result: 'All four programs ran correctly: the largest of 12, 45 and 30 is 45, the table of 7 was printed, 5! = 120 and the sum of the digits of 1234 is 10.',
    err: ['`=` is written in place of `==` in a condition.', 'The product in the factorial starts from 0, so the answer is always 0.', 'The factorial of a large number is too big for the variable.'],
    viva: [['What is the difference between `while` and `for`?', '`for` keeps the start, condition and change in one line and suits a known number of turns. `while` has only the condition.'], ['What does `n % 10` give?', 'The last digit of n.'], ['What does `continue` do?', 'It skips the rest of the body and goes to the next turn of the loop.'], ['What is an infinite loop?', 'A loop whose condition never becomes false.'], ['What is the factorial of 0?', '1.']]
  },
  'C: arrays, matrices and strings': {
    aim: 'To write C programs using arrays and strings: largest of n numbers, sum of two matrices and joining of two strings.',
    app: ['A computer', 'A C compiler with an editor, such as Code::Blocks, or the C runner on this site'],
    steps: ['Declare a one-dimensional array and read n numbers with a loop.', 'Take the first element as the largest and compare it with all the others.', 'Declare two 2 × 2 matrices and read them with nested loops.', 'Add the elements at the same place and print the sum matrix.', 'Read two words and join them with `strcat`.', 'Join two words again without `strcat`, by copying characters one at a time and adding `\\0` at the end.', 'Run each program with the sample input and check the output.'],
    table: [['Program', 'Input', 'Expected output'], [['Largest of n numbers', '5, then 14 9 27 3 18', '27'], ['Matrix sum', '1 2 3 4 and 5 6 7 8', 'Rows 6 8 and 10 12'], ['Join with strcat', 'Ram Nepal', 'RamNepal'], ['Join without strcat', 'Sun Flower', 'SunFlower']]],
    calc: ['1. Largest of n numbers', ['code', String.raw`#include <stdio.h>
int main() {
    int a[50], n, i, big;
    printf("How many numbers?\n");
    scanf("%d", &n);
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    big = a[0];
    for (i = 1; i < n; i++)
        if (a[i] > big)
            big = a[i];
    printf("Largest = %d\n", big);
    return 0;
}`, `How many numbers?
Largest = 27`, '', '5 14 9 27 3 18'], '2. Sum of two matrices', ['code', String.raw`#include <stdio.h>
int main() {
    int a[2][2], b[2][2], i, j;
    printf("Enter matrix A and then matrix B:\n");
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++)
            scanf("%d", &a[i][j]);
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++)
            scanf("%d", &b[i][j]);
    printf("Sum:\n");
    for (i = 0; i < 2; i++) {
        for (j = 0; j < 2; j++)
            printf("%d ", a[i][j] + b[i][j]);
        printf("\n");
    }
    return 0;
}`, `Enter matrix A and then matrix B:
Sum:
6 8 
10 12 `, '', '1 2 3 4 5 6 7 8'], '3. Join two strings with strcat', ['code', String.raw`#include <stdio.h>
#include <string.h>
int main() {
    char a[40], b[20];
    printf("Enter two words:\n");
    scanf("%s %s", a, b);
    strcat(a, b);
    printf("Joined: %s\n", a);
    return 0;
}`, `Enter two words:
Joined: RamNepal`, '', 'Ram Nepal'], '4. Join two strings without strcat', ['code', String.raw`#include <stdio.h>
int main() {
    char a[40], b[20];
    int i = 0, j = 0;
    printf("Enter two words:\n");
    scanf("%s %s", a, b);
    while (a[i] != '\0')
        i++;
    while (b[j] != '\0') {
        a[i] = b[j];
        i++;
        j++;
    }
    a[i] = '\0';
    printf("Joined: %s\n", a);
    return 0;
}`, `Enter two words:
Joined: SunFlower`, '', 'Sun Flower']],
    result: 'The programs found the largest number (27), added the two matrices and joined the strings both with and without `strcat`.',
    err: ['The loop runs up to `i <= n` and goes outside the array.', 'The first array is too small to hold the joined string.', 'A word with a space is typed, but `%s` reads only up to the space.'],
    viva: [['What is an array?', 'A group of elements of the same type stored one after another under one name.'], ['How many elements has `int a[3][4]`?', '12.'], ['Which header file has `strlen`?', '`string.h`'], ['What is the difference between `\'A\'` and `"A"`?', '`\'A\'` is one character. `"A"` is a string with A and the null character.'], ['What does `strcpy` do?', 'It copies one string into another.']]
  },
  'Web page with HTML': {
    aim: 'To design a web page for a college with headings, a list, a picture, a link, a table and a contact form using HTML.',
    app: ['A computer', 'A text editor such as Notepad or VS Code', 'A web browser', 'One picture file named college.jpg'],
    steps: ['Make a folder and put the picture college.jpg in it.', 'Open the editor and save a new file as index.html in the same folder.', 'Write the basic structure: `<!DOCTYPE html>`, `<html>`, `<head>` with `<title>`, and `<body>`.', 'Add headings and a short paragraph.', 'Add a list of streams, the picture and a link.', 'Add a table of class hours.', 'Add a contact form with text boxes and a submit button.', 'Save the file, open it in the browser and correct any mistake.'],
    table: [['Tag used', 'What the browser shows'], [['`<title>`', 'The name on the browser tab'], ['`<h1>`, `<h2>`', 'A large heading and a smaller heading'], ['`<ul>`, `<li>`', 'A bulleted list'], ['`<img>`, `<a>`', 'The picture and a clickable link'], ['`<table>`, `<form>`', 'Class hours in rows and columns, and the contact boxes']]],
    calc: ['Complete page (index.html):', ['code', `<!DOCTYPE html>
<html>
<head>
  <title>Sunrise College</title>
</head>
<body>
  <h1>Welcome to Sunrise College</h1>
  <p>We offer Grade 11 and Grade 12 classes.</p>

  <h2>Our streams</h2>
  <ul>
    <li>Science</li>
    <li>Management</li>
    <li>Humanities</li>
  </ul>

  <img src="college.jpg" alt="College building" width="300">
  <p><a href="https://www.neb.gov.np">National Examinations Board</a></p>

  <h2>Class hours</h2>
  <table border="1">
    <tr><th>Shift</th><th>Time</th></tr>
    <tr><td>Morning</td><td>6:30 to 11:00</td></tr>
    <tr><td>Day</td><td>11:15 to 3:45</td></tr>
  </table>

  <h2>Contact us</h2>
  <form>
    Name: <input type="text" name="name"><br>
    Email: <input type="email" name="email"><br>
    Message: <textarea name="message"></textarea><br>
    <input type="submit" value="Send">
  </form>
</body>
</html>`]],
    result: 'A web page with a title, headings, a list, a picture, a link, a table and a contact form was made and shown correctly in the browser.',
    err: ['The file is saved as index.html.txt, so the browser shows the code.', 'The file name of the picture differs in spelling, so only the alt text is shown.', 'The browser shows the old page because the file was not saved before reloading.'],
    viva: [['What is the full form of HTML?', 'HyperText Markup Language.'], ['What is the difference between `<ul>` and `<ol>`?', '`<ul>` makes a bulleted list. `<ol>` makes a numbered list.'], ['What is the use of the `alt` attribute?', 'It gives text to show or read out if the picture cannot be seen.'], ['Which attribute of `<a>` gives the address of the link?', '`href`'], ['Name two tags that need no closing tag.', '`<br>` and `<img>`.']]
  },
  'Style the page with CSS': {
    aim: 'To style a web page with inline, internal and external CSS.',
    app: ['A computer', 'A text editor such as Notepad or VS Code', 'A web browser'],
    steps: ['Make a folder for the page.', 'Write index.html with a heading and two paragraphs.', 'Style one paragraph with the `style` attribute (inline CSS).', 'Add a `<style>` block in the head (internal CSS).', 'Make a file style.css in the same folder with rules for the body and heading.', 'Join it with `<link>` in the head, placed before the `<style>` block.', 'Save both files, open the page and note each effect.', 'Change one colour in style.css and reload the page.'],
    table: [['Type of CSS', 'Where it is written', 'Observation'], [['External', 'File style.css', 'Page background and heading colour change'], ['Internal', '`<style>` in the head', 'All paragraphs become 18px and dark green (except where an inline style overrides it)'], ['Inline', '`style` attribute of one tag', 'Only that paragraph becomes red']]],
    calc: ['File 1: style.css', ['code', `body {
  background-color: #f4f8ff;
  font-family: Arial, sans-serif;
}
h1 {
  color: navy;
  text-align: center;
}`], 'File 2: index.html', ['code', `<!DOCTYPE html>
<html>
<head>
  <title>CSS practice</title>
  <link rel="stylesheet" href="style.css">
  <style>
    p {
      color: darkgreen;
      font-size: 18px;
    }
  </style>
</head>
<body>
  <h1>My College</h1>
  <p>This paragraph uses the internal style.</p>
  <p style="color: red;">This paragraph uses an inline style.</p>
</body>
</html>`]],
    result: 'The page was styled with all three kinds of CSS. The inline style won over the internal style for the red paragraph.',
    err: ['The path or name of style.css in the link tag is wrong.', 'A colon or a property name is wrongly typed, so the browser ignores that line.', 'An old copy of the style file is used by the browser.'],
    viva: [['What is the full form of CSS?', 'Cascading Style Sheets.'], ['What are the parts of a CSS rule?', 'A selector, and declarations of property and value inside braces.'], ['What is the difference between an id selector and a class selector?', 'An id (#name) is for one element. A class (.name) can be used for many elements.'], ['Which property changes the text colour?', '`color`'], ['What is the difference between margin and padding?', 'Margin is the space outside the border. Padding is the space inside it.']]
  },
  'Edit image, sound and video': {
    aim: 'To edit an image, a sound recording and a short video and to compare the sizes of the file formats.',
    app: ['A computer with a microphone', 'An image editor such as Paint or GIMP', 'A sound editor such as Audacity', 'A video editor such as Clipchamp or OpenShot', 'A photo and a short video of your own'],
    steps: ['Copy the photo and open the copy in the image editor.', 'Crop the unwanted part and resize it to 1200 × 900 pixels.', 'Save it as JPEG and also as PNG, and note both sizes.', 'Record one minute of sound in Audacity.', 'Select the silent parts and delete them.', 'Save the sound as WAV and export it as MP3, and note both sizes.', 'Open the video, cut the unwanted part and add a title.', 'Export the video as MP4 and play it to check.'],
    table: [['File', 'Format', 'Size (approximate)'], [['Photo, 1200 × 900', 'JPEG', '250 KB'], ['Photo, 1200 × 900', 'PNG', '1.8 MB'], ['Sound, 50 s after cutting', 'WAV', '8.8 MB'], ['Sound, 50 s after cutting', 'MP3, 128 kbps', '0.8 MB'], ['Video, 30 s', 'MP4', '15 MB']]],
    calc: ['Size of the sound files for 50 s (stereo, 44100 samples each second, 2 bytes each):', ['steps', ['WAV = 44100 × 2 × 2 × 50 = 8820000 bytes, about 8.8 MB', 'MP3 = {128000 × 50//8} = 800000 bytes = 0.8 MB', 'The WAV file is about 11 times as large as the MP3 file']]],
    result: 'The photo, sound and video were edited and saved. JPEG was much smaller than PNG, and MP3 was much smaller than WAV.',
    err: ['A small picture is made larger, so it looks blurred.', 'Noise from the room is recorded with the voice.', 'The same JPEG is saved again and again, so its quality falls.'],
    viva: [['What is a pixel?', 'The smallest dot of a digital picture.'], ['What is resolution?', 'The number of pixels in the width and height of a picture.'], ['What is the difference between lossy and lossless compression?', 'Lossy compression throws away some data. Lossless compression keeps all of it.'], ['Name two video file formats.', 'MP4 and AVI.'], ['What is sampling rate?', 'The number of samples of sound taken in one second.']]
  }
});
