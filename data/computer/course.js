/* Contents, hours and practicals: CDC Secondary Education Curriculum 2076, Computer Science, Grade 11 (Com. 427).
   Marks of the three groups (19, 21, 10) are the added marks of the units in the CDC specification grid 2077: 12 + 7, 8 + 3 + 5 + 5, 4 + 6. */
COURSE({
  id: 'computer', name: 'Computer Science', short: 'Computer', sym: '💻', color: '#74b9ff', full: 50, hours: 2, grid: [19, 21, 10], sheet: 'Key rules and syntax', ask: 'while ra do while ko farak?',
  plan: { A: [1, 3, 5], B: [2, 2, 1], C: [1, 1, 0] }, quick: [3, 4, 3],
  intro: 'All of the CDC contents for the 50-mark theory paper (2 hours). Longer CDC units are split into smaller ones here. Every C program on these pages runs on this site, and you can change it and run it yourself.',
  mockNote: 'Nine questions of 1 mark, five of 5 marks and two of 8 marks, in 2 hours, as in the CDC paper. The marks of each area follow the CDC grid: computers and numbers 19, software, programming and web 21, multimedia and security 10.',
  /* Chapters as in the college homework booklet and the CDC curriculum. The areas below still set the mock-test marks. */
  chapters: [['Computer system', ['comp-intro', 'comp-arch', 'comp-devices']], ['Number system and Boolean algebra', ['number-system', 'boolean']], ['Computer software and operating system', ['software', 'os']], ['Application package', ['office']], ['Programming concepts and logic, and programming in C', ['programming', 'c-basics', 'c-control', 'c-arrays']], ['Web technology I', ['internet', 'html', 'css']], ['Multimedia', ['multimedia']], ['Information security and cyber law', ['security', 'cyber-law']]],
  areas: [
    ['Computers and numbers', [
      ['Introduction to computers', 5, 'comp-intro', 'What a computer is, where it came from, and how big and fast it can be.'],
      ['Architecture and memory', 8, 'comp-arch', 'Inside the box: CPU, buses, RAM, ROM, cache and disks.'],
      ['Input, output and ports', 7, 'comp-devices', 'How data gets in, how results come out, and where the cables go.'],
      ['Number systems', 7, 'number-system', 'Count like a computer: binary, octal, hexadecimal and complements.'],
      ['Boolean logic and gates', 4, 'boolean', 'Seven small switches that can decide anything.']]],
    ['Software, programs and the web', [
      ['Types of software', 3, 'software', 'System, utility, application, web and mobile software, and who owns them.'],
      ['Operating systems', 9, 'os', 'The manager of the computer, with Windows and Linux.'],
      ['Application packages', 5, 'office', 'Word processor, spreadsheet, presentation, and tools for one kind of work.'],
      ['Programming concepts', 2, 'programming', 'Languages, translators, errors, algorithms and flowcharts.'],
      ['C: first programs', 2, 'c-basics', 'Structure, data types, operators, input and output.'],
      ['C: choices and loops', 2, 'c-control', 'if, switch, while, do-while and for.'],
      ['C: arrays and strings', 2, 'c-arrays', 'Many values under one name.'],
      ['Internet and web', 2, 'internet', 'From the address you type to the page you see.'],
      ['HTML', 4, 'html', 'Write a page with tags: text, lists, links, tables and forms.'],
      ['CSS', 2, 'css', 'Colour and style, written in three ways.']]],
    ['Multimedia and security', [
      ['Multimedia', 6, 'multimedia', 'Text, pictures, sound, video and animation as numbers.'],
      ['Information security', 6, 'security', 'Keep data safe from thieves, viruses and accidents.'],
      ['Cyber law and ethics', 4, 'cyber-law', 'Right and wrong online, and what the law in Nepal says.']]]
  ],
  words: {
    computer: ['कम्प्युटर', 'An electronic machine that takes data, processes it by a program, and gives information.'], data: ['तथ्याङ्क (डाटा)', 'Raw facts and figures.'], information: ['सूचना', 'Processed data that has a meaning.'], program: ['प्रोग्राम', 'A set of instructions for a computer.'], instruction: ['निर्देशन', 'One order given to the computer.'], memory: ['मेमोरी (स्मृति)', 'The part that keeps data and instructions.'], storage: ['भण्डारण', 'Keeping data for later use.'], speed: ['गति', 'How quickly work is done.'], hardware: ['हार्डवेयर', 'The parts of a computer that you can touch.'], software: ['सफ्टवेयर', 'The programs that run on a computer.'], device: ['उपकरण', 'A tool or machine made for one job.'], keyboard: ['किबोर्ड', 'The input device with keys.'], screen: ['पर्दा (स्क्रिन)', 'The surface on which the output is shown.'], processor: ['प्रोसेसर', 'The part that carries out instructions.'], signal: ['सङ्केत', 'An electrical or light message.'], network: ['सञ्जाल', 'Computers joined together to share.'],
    binary: ['द्विआधारी', 'The number system with only 0 and 1.'], decimal: ['दशमलव', 'The number system with ten digits.'], digit: ['अङ्क', 'One symbol of a number.'], base: ['आधार', 'How many different digits a number system has.'], remainder: ['शेष', 'What is left after division.'], complement: ['पूरक', 'The number that completes another one.'], gate: ['गेट (द्वार)', 'A circuit that gives one output from its inputs.'], expression: ['एक्सप्रेसन (मान र अपरेटरको समूह)', 'Values and operators written together, such as a + b * 2.'],
    algorithm: ['एल्गोरिदम (कार्यविधि)', 'The steps for solving a problem, in order.'], flowchart: ['प्रवाह चित्र', 'A picture of an algorithm.'], variable: ['चर', 'A named place whose value can change.'], constant: ['अचर', 'A value that does not change.'], condition: ['सर्त', 'A test that is true or false.'], loop: ['लुप (घुमाउरो क्रम)', 'Steps that are repeated.'], array: ['एरे', 'Many values of one type under one name.'], string: ['स्ट्रिङ (अक्षरमाला)', 'A row of characters.'], function: ['फङ्सन', 'A named part of a program that does one job.'], error: ['त्रुटि', 'A mistake in a program.'], output: ['निर्गत (आउटपुट)', 'What comes out of the computer.'], input: ['आगत (इनपुट)', 'What is given to the computer.'],
    security: ['सुरक्षा', 'Protection from harm.'], password: ['पासवर्ड (गोप्य शब्द)', 'A secret word that proves who you are.'], virus: ['भाइरस', 'A harmful program that copies itself into other files.'], crime: ['अपराध', 'An act that the law punishes.'], law: ['कानुन', 'Rules made by the state.'], ethics: ['नैतिकता', 'Ideas about right and wrong behaviour.'], privacy: ['गोपनीयता', 'Control over your own information.'], signature: ['हस्ताक्षर', 'A mark that proves who signed.'], copyright: ['प्रतिलिपि अधिकार', 'The right of an author over a work.'], permission: ['अनुमति', 'Being allowed.'], policy: ['नीति', 'A plan of the government or an organization.'], animation: ['एनिमेसन', 'Pictures shown quickly so that they seem to move.'], sound: ['आवाज', 'What we hear.'], image: ['चित्र', 'A picture.'], user: ['प्रयोगकर्ता', 'The person who uses the computer.'], website: ['वेबसाइट', 'A group of web pages under one address.'],
    /* task 165: words from the newest notes */
    'deadlock': ['गतिरोध (डेडलक)', 'Processes waiting for ever, each holding a resource that another one needs.'],
    'virtual memory': ['आभासी मेमोरी', 'Part of the hard disk used as if it were RAM.'],
    'kernel': ['कर्नेल (अपरेटिङ सिस्टमको मुख्य भाग)', 'The core of an operating system that controls the CPU, memory and devices.'],
    'thrashing': ['थ्रासिङ', 'When a computer spends more time moving pages between RAM and disk than running programs.']
  },
  labNote: 'Practical work is 50 marks of the subject: an external practical exam of 25 and internal assessment of 25. The CDC list gives 80 hours: logic gates 3, Windows or Linux 8, application package 25, C programming 14, web 15, and multimedia 15. These are the tasks most often asked.',
  labHead: ['Plan', 'What you should see'],
  lab: [
    ['Verify logic gates on a simulator', '<p>Place two switches, a gate and a lamp. Try all four input pairs and write the output in a truth table. Repeat for all seven gates.</p>', 'The lamp of an AND gate is on only when both switches are 1. NAND is its exact opposite.', ['Connect every input. A free input gives a false reading.', 'Write the inputs in counting order: 00, 01, 10, 11.'], [['Which gates are called universal, and why?', 'NAND and NOR, because any other gate can be made from them.'], ['When is the output of XOR 1?', 'When the two inputs are different.']]],
    ['Manage files and settings in Windows', '<p>Create folders, copy, move, rename and search files in File Explorer. Make a local account with a password. Change the date, desktop picture and default printer. Run Disk Cleanup.</p>', 'The file keeps its content after a copy or a move. A copy leaves the old one in its place and a move does not.', ['Check the folder name before you delete.', 'Never change settings of a shared computer without permission.'], [['What is the difference between Ctrl+C and Ctrl+X?', 'Ctrl+C copies. Ctrl+X takes the item away from the old place.'], ['Where do deleted files go first?', 'To the Recycle Bin.']]],
    ['Basic Linux commands', '<p>Open the terminal and try `pwd`, `ls -l`, `mkdir notes`, `cd notes`, `touch a.txt`, `cp a.txt b.txt`, `mv b.txt c.txt`, `rm c.txt`, `date`, `who`, `cal`.</p>', '`ls` shows the file after `touch`, two files after `cp`, and one fewer after `rm`.', ['Linux sees a difference between capital and small letters.', '`rm` does not ask and has no recycle bin.'], [['Which command shows the folder you are in?', '`pwd`'], ['Which command makes a new folder?', '`mkdir`']]],
    ['Letter and mail merge in a word processor', '<p>Write an invitation from Sunrise. Make a table of names and addresses, link it by mail merge, insert the fields, preview and finish.</p>', 'One letter becomes many, each with its own name and address.', ['Save the list before you link it.', 'Preview before you print all the letters.'], [['What two files does a mail merge need?', 'A main document and a data source.'], ['What is the use of a header?', 'It repeats the same text at the top of each page.']]],
    ['Mark sheet in a spreadsheet', '<p>Enter marks in B2 to F2. Use `=SUM(B2:F2)`, `=AVERAGE(B2:F2)`, `=MAX(B2:F2)` and `=IF(MIN(B2:F2)>=35,"Pass","Fail")`. Copy the formulas down and make a column chart.</p>', 'The row numbers in the formula change by themselves when you copy down.', ['Begin every formula with =.', 'Use $ for a cell that must stay fixed, such as `$H$1`.'], [['What is B2:F2 called?', 'A range of cells.'], ['What is the difference between B2 and $B$2?', 'B2 changes when the formula is copied. $B$2 stays the same.']]],
    ['Presentation with animation', '<p>Make 6 to 8 slides on one topic. Use one design, few words, a chart and a picture. Add one transition and simple animation, then present it.</p>', 'Each click shows the next point. The talk takes about one minute for a slide.', ['Keep the letters at 24 points or more.', 'Too much animation takes attention away from the message.'], [['Which key starts the slide show?', 'F5.'], ['What is the difference between transition and animation?', 'A transition is between slides. An animation is inside a slide.']]],
    ['C: input, formula, output', '<p>Simple interest: read P, T and R with `scanf`, find `i = p * t * r / 100`, print with `%.2f`.</p>', 'For P = 5000, T = 2, R = 10 the output is 1000.00.', ['Write & before each variable in `scanf`.', 'Use `float` for money and `%f` for it.'], [['What does & mean in scanf?', 'The address of the variable, the place where the value is to be put.'], ['Why is stdio.h included?', 'It has the declarations of printf and scanf.']]],
    ['C: decisions and loops', '<p>Write programs for the largest of three numbers, a multiplication table, the factorial of n, and the sum of the digits of a number.</p>', 'The factorial of 5 is 120. The digits of 1234 add up to 10.', ['Do not put ; after if ( ), for ( ) or while ( ).', 'Change the loop variable, or the loop never stops.'], [['Which loop runs at least once?', 'do-while.'], ['What does break do?', 'It leaves the loop or the switch at once.']]],
    ['C: arrays, matrices and strings', '<p>Find the largest of n numbers, add two matrices, and join two strings with `strcat` and then without it.</p>', 'Each element of the sum is the sum of the elements at the same place.', ['The first index is 0 and the last is size - 1.', 'Two matrices can be added only when they have the same order.'], [['How is the end of a string marked?', 'With the null character \\0.'], ['What does strcmp give for equal strings?', '0.']]],
    ['Web page with HTML', '<p>Write a page for your college with a title, headings, a list, a picture, a link, a table of class hours and a contact form.</p>', 'Save it as `index.html` and open it in a browser. Reload after each change.', ['Close every tag that needs closing.', 'Keep the picture in the same folder, and write its name exactly.'], [['Which tag makes a table row?', '`<tr>`'], ['What is the difference between a tag and an attribute?', 'A tag makes an element. An attribute gives more detail to it, such as `src` in `<img>`.']]],
    ['Style the page with CSS', '<p>Style one page in three ways: `style="..."` in a tag, `<style>` in the head, and a file `style.css` joined with `<link>`.</p>', 'One change in the external file changes every page that uses it.', ['End each rule with ; and close the braces.', 'Link tag: `<link rel="stylesheet" href="style.css">`.'], [['Which way is best for a large site, and why?', 'External CSS, because one file controls all pages.'], ['Which wins, inline or external, for the same property?', 'Inline.']]],
    ['Edit image, sound and video', '<p>Crop and resize a photo and save it as JPEG and PNG. Record one minute of sound, cut the silence, and save it as MP3. Cut a short video and add a title.</p>', 'The JPEG of a photo is smaller than the PNG. MP3 is much smaller than WAV.', ['Keep the original file. Edit a copy.', 'Use only pictures and music that you are allowed to use.'], [['Why is JPEG good for photographs?', 'It makes the file small with little loss that the eye can see.'], ['Which of them can have a clear background?', 'PNG.']]]
  ],
  codes: {
    c: [
      ['Hello', String.raw`#include <stdio.h>
int main()
{
  printf("Namaste, Class 11!\n");
  return 0;
}`],
      ['Simple interest', String.raw`#include <stdio.h>
int main()
{
  float p, t, r, i;
  printf("Enter P, T and R: ");
  scanf("%f %f %f", &p, &t, &r);
  i = p * t * r / 100;
  printf("\nSimple interest = %.2f\n", i);
  return 0;
}`, '5000 2 10'],
      ['Largest of three numbers', String.raw`#include <stdio.h>
int main()
{
  int a, b, c;
  scanf("%d %d %d", &a, &b, &c);
  if (a >= b && a >= c)
    printf("%d is the largest\n", a);
  else if (b >= c)
    printf("%d is the largest\n", b);
  else
    printf("%d is the largest\n", c);
  return 0;
}`, '12 45 30'],
      ['Multiplication table', String.raw`#include <stdio.h>
int main()
{
  int n, i;
  scanf("%d", &n);
  for (i = 1; i <= 10; i++)
    printf("%d x %d = %d\n", n, i, n * i);
  return 0;
}`, '7'],
      ['Factorial', String.raw`#include <stdio.h>
int main()
{
  int n, i, f = 1;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    f = f * i;
  printf("%d! = %d\n", n, f);
  return 0;
}`, '5'],
      ['Reverse of a number and palindrome', String.raw`#include <stdio.h>
int main()
{
  int n, copy, r, rev = 0;
  scanf("%d", &n);
  copy = n;
  while (n != 0)
  {
    r = n % 10;
    rev = rev * 10 + r;
    n = n / 10;
  }
  printf("Reverse = %d\n", rev);
  if (rev == copy)
    printf("%d is a palindrome\n", copy);
  else
    printf("%d is not a palindrome\n", copy);
  return 0;
}`, '1221'],
      ['Prime or composite', String.raw`#include <stdio.h>
int main()
{
  int n, i, count = 0;
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    if (n % i == 0)
      count++;
  if (count == 2)
    printf("%d is prime\n", n);
  else
    printf("%d is not prime\n", n);
  return 0;
}`, '29'],
      ['Fibonacci series', String.raw`#include <stdio.h>
int main()
{
  int a = 0, b = 1, c, i;
  for (i = 1; i <= 10; i++)
  {
    printf("%d ", a);
    c = a + b;
    a = b;
    b = c;
  }
  return 0;
}`],
      ['Triangle of stars', String.raw`#include <stdio.h>
int main()
{
  int i, j;
  for (i = 1; i <= 5; i++)
  {
    for (j = 1; j <= i; j++)
      printf("* ");
    printf("\n");
  }
  return 0;
}`],
      ['Largest in an array', String.raw`#include <stdio.h>
int main()
{
  int a[50], n, i, max;
  scanf("%d", &n);
  for (i = 0; i < n; i++)
    scanf("%d", &a[i]);
  max = a[0];
  for (i = 1; i < n; i++)
    if (a[i] > max)
      max = a[i];
  printf("Largest = %d\n", max);
  return 0;
}`, '5 12 7 45 3 20'],
      ['Sort numbers, small to large', String.raw`#include <stdio.h>
int main()
{
  int a[50], n, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++)
    scanf("%d", &a[i]);
  for (i = 0; i < n - 1; i++)
    for (j = i + 1; j < n; j++)
      if (a[i] > a[j])
      {
        t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
  for (i = 0; i < n; i++)
    printf("%d ", a[i]);
  return 0;
}`, '6 9 4 7 1 8 2'],
      ['Add two matrices', String.raw`#include <stdio.h>
int main()
{
  int a[2][2], b[2][2], s[2][2], i, j;
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &a[i][j]);
  for (i = 0; i < 2; i++)
    for (j = 0; j < 2; j++)
      scanf("%d", &b[i][j]);
  for (i = 0; i < 2; i++)
  {
    for (j = 0; j < 2; j++)
    {
      s[i][j] = a[i][j] + b[i][j];
      printf("%d\t", s[i][j]);
    }
    printf("\n");
  }
  return 0;
}`, '1 2 3 4 5 6 7 8'],
      ['String functions', String.raw`#include <stdio.h>
#include <string.h>
int main()
{
  char a[40], b[40];
  scanf("%s %s", a, b);
  printf("Length of a = %d\n", (int) strlen(a));
  strcat(a, b);
  printf("Joined: %s\n", a);
  strrev(a);
  printf("Reversed: %s\n", a);
  strupr(b);
  printf("Capital: %s\n", b);
  return 0;
}`, 'study well']
    ],
    web: [
      ['First page', `<!DOCTYPE html>
<html>
<head>
  <title>My college</title>
</head>
<body>
  <h1>My college</h1>
  <p>I study in <b>Class 11</b>.</p>
  <ul>
    <li>Physics</li>
    <li>Computer Science</li>
  </ul>
</body>
</html>`],
      ['Table of class hours', `<table border="1">
  <caption>Class hours</caption>
  <tr><th>Day</th><th>10:00</th><th>11:00</th></tr>
  <tr><td>Sunday</td><td>Physics</td><td>English</td></tr>
  <tr><td>Monday</td><td colspan="2">Practical</td></tr>
</table>`],
      ['Form', `<h2>Join the science club</h2>
<form>
  Name: <input type="text" name="name"><br>
  Sex: <input type="radio" name="sex"> Female
       <input type="radio" name="sex"> Male
       <input type="radio" name="sex"> Other<br>
  Subjects: <input type="checkbox"> Physics
            <input type="checkbox"> Chemistry<br>
  Why?<br><textarea rows="3" cols="25"></textarea><br>
  <input type="submit" value="Send">
</form>`],
      ['Page with CSS', `<!DOCTYPE html>
<html>
<head>
<style>
  body { background-color: #eef6ff; font-family: sans-serif; }
  h1   { color: navy; text-align: center; }
  .box { border: 2px solid orange; padding: 10px; }
  #new { color: green; font-weight: bold; }
</style>
</head>
<body>
  <h1>Notice board</h1>
  <p class="box">Practical exam on Sunday.</p>
  <p id="new">Bring your lab file.</p>
</body>
</html>`],
      ['Drawing with SVG', `<h2>Shapes drawn with SVG</h2>
<svg width="260" height="140">
  <rect x="10" y="20" width="90" height="60" fill="orange"/>
  <circle cx="170" cy="50" r="40" fill="teal"/>
  <line x1="10" y1="120" x2="250" y2="120"
        stroke="black" stroke-width="3"/>
</svg>`]
    ]
  }
});
