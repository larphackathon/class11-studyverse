/* Model answers for Computer Science: full-mark answers as they could be written on paper. One list of lines per part.
   null means the part already shows its own model (a program or a diagram). */
Object.assign(window.ANSWERS = window.ANSWERS || {}, {
  'comp-intro-e0': [
    ['A computer is an electronic machine that accepts data as input, processes it according to a set of instructions (program) and gives the result as information (output); it can also store data for later use.', 'Speed: it works very fast, carrying out millions of instructions in a second (measured in MIPS).', 'Accuracy: it gives correct results if the data and program are correct (GIGO: garbage in, garbage out).', 'Storage: it can store a huge amount of data and programs and recall them whenever needed.', 'Versatility: it can do many different kinds of work (calculation, typing, games, design); diligence: it works for hours without tiredness or loss of accuracy.']
  ],
  'comp-intro-e1': [
    ['Main component: second generation used transistors; third generation used integrated circuits (ICs).', 'Size and heat: second-generation computers were larger and produced more heat; third-generation computers were smaller, cooler and more reliable.', 'Language: second generation used assembly language and early high-level languages (FORTRAN, COBOL); third generation used high-level languages more widely, with operating systems.'],
    ['Mobile computing means using computers and data while moving, through portable devices (phones, tablets, laptops) connected to a wireless network.', 'Example: mobile banking, or online maps for navigation.']
  ],
  'comp-intro-e2': [
    ['Space needed = 5000 × 3 = 15 000 MB', 'In GB = {15 000//1024} = 14.65 GB'],
    ['Yes, if the whole pen drive is free, because 14.65 GB is less than 16 GB.', 'Its usable space is less than 16 GB because makers count 1 GB as 1000 MB (10^9 bytes), while the computer counts 1 GB as 1024 MB (2^{30} bytes).', 'Also, the file system uses some space to store its own information.']
  ],
  'comp-arch-e0': [
    ['Computer architecture is the design and working of the main parts of a computer and the way they are connected.', '[Draw: Input unit → CPU (control unit + ALU + registers) → Output unit, with Memory unit connected to the CPU; secondary storage connected to memory.]', 'Show arrows for data flow (solid) and control signals (dotted) from the control unit to every part.', 'Control unit: fetches instructions from memory, decodes them and directs all other parts.', 'ALU (arithmetic logic unit): does arithmetic (+, −, ×, ÷) and logical operations (comparison, AND, OR).', 'Memory: main memory (RAM) holds the program and data being used; secondary storage keeps files permanently.', 'Input unit changes data into binary form for the computer; output unit changes the results back into a form people can use.']
  ],
  'comp-arch-e1': [
    ['Primary memory is the memory that the CPU can access directly; it holds the programs and data currently in use.', 'RAM is volatile (its contents are lost when power goes off); ROM is non-volatile.', 'RAM can be read and written; ROM can mostly only be read.', 'RAM holds the running programs and data; ROM holds the permanent start-up program (BIOS).'],
    ['Cache memory is a small, very fast memory placed between the CPU and RAM, which keeps the data and instructions used most often, so the CPU waits less.', 'Address bus: carries the address of the memory location; it is one-way (from CPU to memory).', 'Data bus: carries the data itself; it is two-way (to and from the CPU).', 'Control bus: carries control signals such as read, write and clock.']
  ],
  'comp-arch-e2': [
    ['Secondary memory is non-volatile storage outside the main memory, used to keep data and programs permanently in large amounts.', 'Magnetic storage: hard disk and magnetic tape store data as magnetized spots; large and cheap (hard disk for files and the OS).', 'Optical storage: CD, DVD and Blu-ray are read and written with a laser; used to distribute software, films and backups.', 'Flash (solid-state) storage: pen drives, memory cards and SSDs store data in chips with no moving parts, so they are fast and strong.', 'External storage such as a portable hard disk or memory stick is used to carry data and to keep backups.']
  ],
  'comp-arch-e3': [
    ['A microprocessor is the whole CPU (control unit, ALU and registers) built on a single chip, for example Intel Core i5.', 'Fetch: the control unit takes the next instruction from memory (from the address in the program counter).', 'Decode: the control unit works out what the instruction means and what is needed.', 'Execute: the ALU or other parts carry out the instruction.', 'Store: the result is written back to a register or to memory.']
  ],
  'comp-devices-e0': [
    ['An input device is a device used to give data and instructions to the computer, for example keyboard and mouse.', 'OMR (optical mark reader): reads marks made with a pencil in fixed places, used to check multiple-choice exam answer sheets.', 'OCR (optical character reader): reads printed or typed characters and changes them into text that can be edited.', 'BCR (bar code reader): reads bar codes on goods, used at shop counters for price and stock.', 'MICR (magnetic ink character reader): reads numbers printed in magnetic ink on bank cheques, for fast and safe processing.']
  ],
  'comp-devices-e1': [
    ['Impact printers print by striking a head against an inked ribbon; non-impact printers print without striking.', 'Impact printers are noisy; non-impact printers are quiet.', 'Impact printers are slower and give lower quality; non-impact printers are faster with higher quality.', 'Impact printers can make carbon copies; non-impact printers cannot.', 'Examples: dot matrix (impact); inkjet and laser printers (non-impact).']
  ],
  'comp-devices-e2': [
    ['An output device gives the result of processing to the user, as soft copy (monitor, speaker) or hard copy (printer, plotter).', 'Dot matrix printer: a print head with pins strikes an inked ribbon against the paper; each character is formed by a pattern of dots.', 'Inkjet printer: tiny drops of ink are sprayed through fine nozzles onto the paper to form characters and pictures.', 'Laser printer: a laser beam draws the page on a charged drum; toner powder sticks to the charged parts, is transferred to the paper and fixed by heat.'],
    ['Parallel port: sends 8 bits at a time; used for old printers.', 'Serial port: sends data one bit at a time; used for old mouse and modems.', 'USB port: connects pen drives, keyboards, mouse and printers; supports plug and play and power supply.', 'HDMI port: carries high-definition picture and sound to a monitor, TV or projector.']
  ],
  'number-system-e0': [
    ['Divide the decimal number by 2 and write the remainder.', 'Divide the quotient again by 2, and repeat until the quotient becomes 0.', 'Read the remainders from bottom to top: that is the binary number.', '37 ÷ 2 = 18 r 1; 18 ÷ 2 = 9 r 0; 9 ÷ 2 = 4 r 1; 4 ÷ 2 = 2 r 0; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1', '(37)_{10} = (100101)_{2}']
  ],
  'number-system-e1': [
    ['(2C5)_{16} = 2 × 16^2 + 12 × 16^1 + 5 × 16^0 = 512 + 192 + 5', '= (709)_{10}'],
    ['To octal, group 3 bits from the right: 1 101 011 → 001 101 011 = 1 5 3, so (153)_{8}', 'To hexadecimal, group 4 bits from the right: 110 1011 → 0110 1011 = 6 B, so (6B)_{16}', 'Groups are made from the right, and the leftmost group is filled with zeros.']
  ],
  'number-system-e2': [
    ['Make both numbers 5 bits. 1’s complement of 01101 = 10010.', '2’s complement = 10010 + 1 = 10011.', 'Add: 11010 + 10011 = 1 01101.', 'There is a carry out of the 5th bit, so drop it; the answer is positive.', 'Answer = (01101)_{2} = (1101)_{2}. Check: 26 − 13 = 13 ✓']
  ],
  'number-system-e3': [
    ['A number system is a way of writing numbers using a fixed set of digits (symbols) and a base.', 'Binary: base 2, digits 0, 1. Octal: base 8, digits 0 to 7.', 'Decimal: base 10, digits 0 to 9. Hexadecimal: base 16, digits 0 to 9 and A to F.'],
    ['Electronic circuits have two clear, reliable states, on and off (high and low voltage), which are easy to represent with 1 and 0.'],
    ['1’s complement of the subtrahend 1110 = 0001.', 'Add: 1001 + 0001 = 1010, with no end-around carry.', 'No carry means the answer is negative: take the 1’s complement of 1010 = 0101.', 'Answer = −(101)_{2} = −5. Check: 9 − 14 = −5 ✓']
  ],
  'boolean-e0': [null],
  'boolean-e1': [
    ['Distributive law: A.(B + C) = A.B + A.C', 'Truth table with all eight combinations of A, B, C (000 to 111).', 'B + C = 0,1,1,1,0,1,1,1 and A.(B + C) = 0,0,0,0,0,1,1,1', 'A.B = 0,0,0,0,0,0,1,1; A.C = 0,0,0,0,0,1,0,1; A.B + A.C = 0,0,0,0,0,1,1,1', 'The columns A.(B + C) and A.B + A.C are the same in every row, so the law is verified.']
  ],
  'boolean-e2': [
    ['A universal gate is a gate from which every other gate (NOT, AND, OR and others) can be built.', 'NAND and NOR are universal gates.', 'NOT from NAND: join both inputs of a NAND gate together: (A.A)′ = A′.', 'AND from NAND: pass A and B through a NAND gate, then pass its output through a second NAND used as NOT.', '((A.B)′)′ = A.B [Draw both circuits.]']
  ],
  'boolean-e3': [
    ['Boolean algebra is the algebra of logic that uses only two values, 0 (false) and 1 (true), with the operations AND, OR and NOT.', 'A truth table is a table that shows the output of a logic expression for every possible combination of inputs.'],
    ['For A, B = 00, 01, 10, 11: A′ = 1, 1, 0, 0 and A′.B = 0, 1, 0, 0.', 'F = A + A′.B = 0, 1, 1, 1.', 'This is the same as the column of A + B, so F = A + B.']
  ],
  'software-e0': [
    ['Software is a set of programs that tells the hardware what to do.', 'System software: controls the hardware and runs other programs, for example the operating system (Windows).', 'Utility software: maintains and protects the computer, for example antivirus or a disk cleaner.', 'Application software: does a particular job for the user, for example MS Word or a payroll program.', 'Web-based or mobile applications: run in a browser or on a phone, for example Gmail or a banking app.']
  ],
  'software-e1': [
    ['Open source software is software whose source code is open: anyone can see, change and share it, for example Linux.', 'Open source code is open; proprietary code is kept secret.', 'Open source is mostly free; proprietary software usually must be bought (licence).', 'Users may change open source software; changes to proprietary software are not allowed.', 'Examples: Linux, LibreOffice (open source); Windows, MS Office (proprietary).']
  ],
  'software-e2': [
    ['A mobile operating system is an operating system designed for phones and tablets, with touch screens, wireless networks and apps.', 'Maker: Android is developed by Google and used by many companies; iOS is made by Apple.', 'Source: Android is mostly open source; iOS is closed (proprietary).', 'App store: Android uses the Google Play Store; iOS uses the App Store.', 'Devices: Android runs on phones of many companies (Samsung, Xiaomi …); iOS runs only on Apple’s iPhone and iPad.']
  ],
  'os-e0': [
    ['An operating system is system software that manages the hardware and software of a computer and provides an interface between the user and the computer.', 'Process management: it creates and ends processes and shares CPU time among them.', 'Memory management: it gives memory to programs when they need it and frees it when they finish.', 'File management: it creates, names, stores and organizes files in folders and controls access rights.', 'Device management: it controls input and output devices through drivers (and security: passwords and protection from misuse).']
  ],
  'os-e1': [
    ['Multiprogramming keeps several programs in memory at the same time; multiprocessing uses two or more processors.', 'Multiprogramming uses one CPU; multiprocessing has two or more CPUs.', 'In multiprogramming the CPU switches to another program when one waits for input or output; in multiprocessing programs truly run at the same time.'],
    ['A GUI (graphical user interface) lets the user work through windows, icons, menus and a pointer instead of typed commands.', 'Advantages: it is easy to learn and use, with no commands to remember; several programs can be used at once in windows.']
  ],
  'os-e2': [
    ['FCFS order: P1 (0–8), P2 (8–12), P3 (12–14), P4 (14–20) [draw as a Gantt chart].', 'Waiting times: P1 = 0, P2 = 8, P3 = 12, P4 = 14 ms.', 'Average waiting time = {0 + 8 + 12 + 14//4} = {34//4} = 8.5 ms'],
    ['SJF order (shortest first): P3 (0–2), P2 (2–6), P4 (6–12), P1 (12–20).', 'Waiting times: P3 = 0, P2 = 2, P4 = 6, P1 = 12 ms.', 'Average waiting time = {0 + 2 + 6 + 12//4} = {20//4} = 5 ms'],
    ['SJF is better here, because its average waiting time (5 ms) is less than FCFS (8.5 ms).', 'Its problems: a long job may wait for a very long time (starvation), and the length of each job must be known in advance.']
  ],
  'office-e0': [
    ['An office package is a group of related programs used for common office work, for example MS Office or LibreOffice.', 'Word processor (MS Word): typing, editing and formatting letters, reports and notices.', 'Spreadsheet (MS Excel): calculations with formulas, keeping records and making charts.', 'Presentation (MS PowerPoint): making slides with text, pictures and animation for a talk.', 'Database (MS Access): storing records and finding, sorting and reporting them.']
  ],
  'office-e1': [
    ['Total: `=SUM(B2:F2)`', 'Average: `=AVERAGE(B2:F2)`', 'Highest mark: `=MAX(B2:F2)`'],
    ['A student passes only if the lowest mark is at least 35, so test `MIN(B2:F2)>=35`.', '`=IF(MIN(B2:F2)>=35,"Pass","Fail")`']
  ],
  'programming-e0': [
    ['A compiler translates the whole program at once; an interpreter translates and runs it line by line.', 'A compiler shows all the errors together after compiling; an interpreter stops at the first error.', 'A compiled program runs faster; an interpreted program runs slower.', 'A compiler makes an executable (object) file; an interpreter does not.', 'Examples: C and C++ use compilers; Python and BASIC use interpreters.']
  ],
  'programming-e1': [
    ['An algorithm is a finite set of clear steps, written in order, to solve a problem.', 'Algorithm: Step 1: Start. Step 2: Read two numbers A and B. Step 3: If A > B, go to Step 4, else go to Step 5.', 'Step 4: Print "A is larger" and go to Step 6. Step 5: Print "B is larger". Step 6: Stop.', '[Draw flowchart: oval Start → parallelogram Read A, B → diamond "Is A > B?"]', 'Yes → parallelogram Print A; No → parallelogram Print B; both join to oval Stop. Label the Yes and No arrows.']
  ],
  'programming-e2': [
    ['A programming error (bug) is a mistake in a program that stops it from running or makes it give a wrong result.', 'Syntax error: breaks the grammar rules of the language, for example a missing semicolon: `printf("Hi")`', 'Semantic (logical) error: the program runs but gives a wrong answer, for example `area = l + b;` instead of `l * b`.', 'Runtime error: appears while the program is running, for example division by zero or opening a missing file.', 'Finding and removing errors is called debugging.']
  ],
  'c-basics-e0': [null],
  'c-basics-e1': [
    ['An operator is a symbol that tells the computer to do a particular operation on data (operands).', 'Arithmetic operators: +, −, *, /, % for calculation, for example `a + b`.', 'Relational operators: >, <, >=, <=, ==, != for comparison, for example `a > b`.', 'Logical operators: && (AND), || (OR), ! (NOT) to join conditions, for example `a > 0 && b > 0`.', 'Assignment operators: =, +=, −= …, for example `x += 3` (or unary ++, −−, or conditional `c = a > b ? a : b;`).']
  ],
  'c-basics-e2': [
    ['A data type tells what kind of value a variable can hold and how much memory it needs.', '`char`: one character, 1 byte, format specifier `%c`.', '`int`: whole numbers, 2 or 4 bytes, specifier `%d`.', '`float`: real numbers with decimals, 4 bytes, specifier `%f`.', '`double`: real numbers with more precision, 8 bytes, specifier `%lf`.']
  ],
  'c-control-e0': [
    ['`while` tests the condition first (entry-controlled); `do-while` tests the condition at the end (exit-controlled).', 'A `while` loop may run zero times if the condition is false at first; a `do-while` loop runs at least once.', 'Syntax of while: `while (condition) { statements; }`', 'Syntax of do-while: `do { statements; } while (condition);`', 'Only do-while ends with a semicolon after the condition; it is useful for menus that must be shown at least once.']
  ],
  'c-control-e1': [
    ['A loop repeats a set of statements as long as a condition is true.', 'The three parts of a for loop are initialization (start value, `i = 1`), condition (`i <= 10`) and update (change, `i++`): `for (i = 1; i <= 10; i++)`'],
    null
  ],
  'c-control-e2': [null],
  'c-arrays-e0': [null],
  'c-arrays-e1': [null],
  'c-arrays-e2': [
    ['A string is an array of characters that ends with the null character `\\0`, for example `char name[20] = "Ram";`', '`strlen(s)` gives the number of characters: `strlen("Nepal")` is 5.', '`strcpy(a, b)` copies string b into a: after `strcpy(a, "Hi")`, a is "Hi".', '`strcat(a, b)` joins b at the end of a: "Ram" and "Kumar" give "RamKumar".', '`strcmp(a, b)` compares two strings and gives 0 if they are the same (or `strrev`, `strlwr`, `strupr`, with an example).']
  ],
  'internet-e0': [
    ['The internet is a worldwide network of networks; the World Wide Web is a collection of linked web pages stored on servers.', 'The internet is the hardware and the protocols (TCP/IP); the WWW is a service that runs on the internet, using HTTP and browsers.'],
    ['A search engine is a website that finds web pages on the internet from the keywords we type, for example Google or Bing.', 'A web browser is a program that opens and shows web pages, for example Chrome or Firefox.', 'We need a browser to open a search engine: the browser shows pages, while the search engine finds them.']
  ],
  'internet-e1': [
    ['Domain name: an easy-to-remember name of a website that stands for its IP address, for example nepal.gov.np.', 'Web hosting: renting space on a web server connected to the internet, where the website’s files are stored.', 'Step 1: choose and register a domain name with a registrar.', 'Step 2: buy hosting and upload the website files (by FTP or the control panel).', 'Step 3: connect the domain to the hosting (DNS), then open the site in a browser and test all pages.']
  ],
  'html-e0': [null],
  'html-e1': [
    ['A tag is a keyword written inside angle brackets `< >` that marks an HTML element, for example `<p>`.', 'An attribute gives extra information about an element and is written inside the opening tag as name="value".', 'Example: in `<img src="a.jpg">`, `img` is the tag and `src="a.jpg"` is an attribute.'],
    ['Link: `<a href="result.html">Result</a>`', 'Picture: `<img src="logo.png" alt="Logo">`']
  ],
  'html-e2': [
    ['HTML (HyperText Markup Language) is the language used to create web pages; it uses tags to mark headings, paragraphs, links and pictures.', 'Basic structure: `<html> <head> <title>My page</title> </head> <body> Content here </body> </html>`'],
    null
  ],
  'css-e0': [
    ['CSS (Cascading Style Sheets) sets the look of web pages: colours, fonts, sizes and layout.', 'Inline CSS: written in the style attribute of one tag, for example `<p style="color:red;">`.', 'Embedded (internal) CSS: written inside `<style>` in the head of one page, for example `<style> h1 { color: blue; } </style>`.', 'External CSS: written in a separate .css file and joined with `<link rel="stylesheet" href="style.css">`.', 'Use: inline for one element, embedded for one page, external for many pages of a site.']
  ],
  'css-e1': [
    null,
    ['One change in the CSS changes the look of all the elements (or pages) that use it, which saves time and keeps the design the same everywhere.']
  ],
  'multimedia-e0': [
    ['Multimedia is the combined use of text, graphics, audio, video and animation to present information.', 'Text: written words for names, titles and explanations.', 'Graphics: still pictures such as photos, drawings and charts (JPEG, PNG).', 'Audio: sound such as speech, music and effects (MP3, WAV).', 'Video and animation: real moving pictures (MP4) and drawn moving pictures (GIF, Flash) that show processes.']
  ],
  'multimedia-e1': [
    ['In education: video lessons, moving models and simulations make difficult ideas easy to understand.', 'Learners can repeat lessons at their own speed and interact with quizzes and games.', 'In medicine: doctors are trained for operations with 3D models and simulations.', 'Scans (CT, MRI, ultrasound) produce images for diagnosis, and telemedicine allows online treatment.'],
    ['Multimedia files are large and need much storage and fast internet (or: making multimedia is costly and needs special equipment).']
  ],
  'security-e0': [
    ['Cybercrime is a crime in which a computer or network is used as a tool or is the target, for example hacking, online fraud and cyberbullying.', 'Use strong passwords and two-factor authentication, and never share them.', 'Keep the antivirus, operating system and firewall up to date.', 'Do not open unknown links or attachments, and never give OTPs or PINs to anyone.', 'Keep backups, spread awareness, and report cybercrime to the Cyber Bureau of Nepal Police.']
  ],
  'security-e1': [
    ['Malicious software (malware) is software made to harm a computer, steal data or disturb its work.', 'Virus: attaches itself to files or programs and copies itself when they run.', 'Worm: copies itself and spreads through a network by itself, without attaching to files.', 'Trojan horse: looks like useful software but secretly does harm, such as opening a back door.', 'Spyware: secretly collects information about the user (passwords, browsing) and sends it to others.']
  ],
  'security-e2': [
    ['Information security means protecting information from unauthorized access, change, loss and misuse.', 'Confidentiality: only permitted people can read the information.', 'Integrity: the information stays correct and is not changed without permission.', 'Availability: the information and systems are ready to use when needed.', 'Examples: password-protected exam marks (confidentiality); a bank balance that cannot be altered (integrity); online banking that works at all hours (availability).']
  ],
  'cyber-law-e0': [
    ['A digital signature is an electronic code attached to a document that proves who sent it and that it has not been changed.', 'A hash (a short fingerprint) of the document is made.', 'The hash is encrypted (locked) with the sender’s private key; this is the signature.', 'The receiver decrypts it with the sender’s public key and compares it with a fresh hash of the document; if they match, the document is genuine.', 'Use: safe online contracts, tax filing and banking; the sender cannot deny sending it (non-repudiation).']
  ],
  'cyber-law-e1': [
    ['Cyber law is the law that deals with computers, the internet, electronic documents and crimes done with them.', 'In Nepal the main cyber law is the Electronic Transactions Act, 2063 (2008).', 'It gives legal value to electronic records and digital signatures, and provides for certifying authorities.', 'It makes hacking, damaging computer systems, stealing source code and publishing illegal material online punishable.', 'For example, unauthorized access to a computer can be punished with a fine of up to Rs 2 lakh, up to 3 years of prison, or both.']
  ],
  'cyber-law-e2': [
    ['Computer ethics are the moral rules that guide the right use of computers.', 'Do not use a computer to harm others, and do not look into other people’s files.', 'Do not copy software or other people’s work without permission (piracy, plagiarism).', 'Do not spread false information or use a computer to steal.'],
    ['Intellectual property means creations of the mind, such as books, music, inventions, designs and software, which are protected by law through copyright, patents and trademarks.']
  ],

  'c-control-e3': [null],
  'c-control-e4': [null],
  'c-arrays-e3': [null, null],
  'html-e3': [null]
});
