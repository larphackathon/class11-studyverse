/* Computer Science 3: web technology, multimedia, security and cyber law (CDC units 6 to 8). The right quiz option is written first.
   Penalties are from the English text of the Electronic Transactions Act 2063, sections 44 to 48, 52. */
(function () {
  const sub = 'computer';
  const has = q => d => !!d.querySelector(q), txt = (d, q) => ((d.querySelector(q) || {}).textContent || '').trim();

  U({
    sub, id: 'internet', title: 'Internet and web', art: '🌐', code: 'CDC contents 6, web basics, domain and hosting',
    out: 'Explain web development, browsers, search engines, internet and web technologies, CMS, domain names and web hosting.',
    why: 'Web technology has 5 marks. Differences such as internet and web, or browser and search engine, are common 1-mark traps.',
    one: ['The internet is the roads. The web is one kind of traffic on them.', 'You type a name. DNS finds the number. The server sends the page. The browser draws it.'],
    frames: [[{ s: 2, m: 10, p: 2 }, 'DNS changes the name to an IP address'], [{ s: 4, m: 10, p: 2 }, 'The server sends the page in packets'], [{ s: 5, m: 10, p: 2 }, 'The browser draws the page']],
    s: [
      { id: 'net', h: 'The internet and the World Wide Web', d: 'Two words that people mix up every day.', k: [['Internet', 'A worldwide network of networks that join computers with common rules (TCP/IP).'], ['World Wide Web', 'Web pages joined by links, which we reach through the internet.'], ['ISP', 'Internet service provider: a company that connects you to the internet.']], b: [
        ['p', 'When you send a message, watch a video or look at your result online, your phone uses the internet. The <b>internet</b> is the roads: cables, radio links, routers and computers. The <b>web</b> is one kind of traffic on these roads: pages that you open in a browser. Email, video calls and online games also use the internet, but they are not the web.'],
        ['table', ['Point', 'Internet', 'World Wide Web'], [['What it is', 'a network of networks', 'a collection of linked pages and files'], ['Made of', 'computers, cables, routers and rules', 'web pages, links, web servers'], ['Main protocol', 'TCP/IP', 'HTTP and HTTPS'], ['Began', 'from ARPANET, 1969', 'proposed in 1989'], ['Does it need the other?', 'no', 'yes: it works on the internet'], ['Examples of use', 'email, calls, games, files and the web', 'websites such as news, shops, results']]],
        ['h', 'A short history'],
        ['table', ['Year', 'What happened'], [['1969', 'ARPANET, a network of the United States defence department, joined its first computers'], ['1972', 'Email came into use on ARPANET'], ['1983', 'On 1 January ARPANET changed to TCP/IP, the rules still used today'], ['1989', '<b>Tim Berners-Lee</b> proposed the web at CERN in Switzerland; the first browser and server worked by the end of 1990'], ['1991', 'The web was opened to people outside CERN'], ['1993', 'CERN made the web free for everybody, and the browser Mosaic made it popular'], ['1994', 'Berners-Lee started the <b>W3C</b> (World Wide Web Consortium), which makes web standards']]],
        ['h', 'Services of the internet'],
        ['table', ['Service', 'Example'], [['World Wide Web', 'reading news, checking a result'], ['Email', 'Gmail, Outlook'], ['Chat, voice and video call', 'WhatsApp, Zoom'], ['File transfer', 'sending files to a server by FTP'], ['E-commerce and payment', 'online shops, digital wallets, mobile banking'], ['E-learning and e-governance', 'online classes, passport and tax forms'], ['Social media and streaming', 'Facebook, YouTube'], ['Cloud storage', 'Google Drive']]],
        ['table', ['Advantages', 'Disadvantages'], [['Information at any time from any place', 'False information spreads fast'], ['Quick and cheap communication', 'Loss of privacy, fraud and viruses'], ['Business, jobs and learning online', 'Waste of time and addiction'], ['Government services without a queue', 'People without a connection are left behind (digital divide)']]],
        ['p', 'To use the internet you need a device, a connection from an <b>ISP</b> (such as a fibre line or mobile data), a modem or router, and software such as a browser.'],
        ['mistake', '“The web and the internet are the same”', 'The internet is about 20 years older. Without the web the internet still works; without the internet the web does not.'],
        ['check', 0], ['check', 17]] },
      { id: 'pages', h: 'Web pages, websites and web development', d: 'What a site is made of, and who makes it.', k: [['Web page', 'One document of the web, written in HTML, with its own address.'], ['Website', 'A group of linked web pages under one domain name.'], ['Home page', 'The first page of a website; it leads to the other pages.'], ['Web development', 'The work of planning, making, testing and looking after websites.'], ['Static website', 'A website whose pages are fixed files that look the same to everybody.'], ['Dynamic website', 'A website whose pages are made by a program when they are asked for.']], b: [
        ['p', 'A website is like a book. Each page is a <b>web page</b>, the cover with the contents is the <b>home page</b>, and the whole book is the <b>website</b>. The shelf where it stands is the <b>web server</b>.'],
        ['h', 'Static and dynamic websites'],
        ['table', ['Point', 'Static', 'Dynamic'], [['Content', 'the same for everyone', 'changes with user, time or search'], ['Made with', 'HTML, CSS', 'also PHP, Python or Java, and a database'], ['To change it', 'edit the file by hand', 'change the data; the page changes by itself'], ['Speed and cost', 'fast, cheap, easy to host', 'needs a stronger server and more work'], ['Example', 'a page about a college', 'result page, online shop, social media']]],
        ['h', 'Kinds of websites by purpose'],
        ['p', 'Educational (a college), government (an office), news, e-commerce (a shop), social media, entertainment, blog or personal site, and web portal (one door to many services).'],
        ['h', 'Front end and back end'],
        ['table', ['Work', 'Runs where', 'Languages', 'Does'], [['Front end', 'in the browser', 'HTML, CSS, JavaScript', 'everything the visitor sees and clicks'], ['Back end', 'on the server', 'PHP, Python, Java, SQL', 'login, saving data, making pages'], ['Full stack', 'both', 'all of these', 'one person who does both parts']]],
        ['key', 'Work of HTML, CSS and JavaScript', '<b>HTML</b> gives the structure (what is there), <b>CSS</b> the look (how it appears) and <b>JavaScript</b> the behaviour (what it does when you click).'],
        ['h', 'Steps of web development'],
        ['steps', ['<b>Plan:</b> decide the purpose, the users and the pages.', '<b>Design:</b> draw the layout and choose colours and pictures.', '<b>Write:</b> code the pages, or use a CMS.', '<b>Test:</b> try every link and form, in several browsers and on a phone.', '<b>Publish:</b> put the files on a hosting server under a domain name.', '<b>Maintain:</b> correct mistakes, add news, keep backups.']],
        ['tip', 'Web designer or web developer?', 'A designer decides how the site looks. A developer writes the code that makes it work. In a small team one person does both.'],
        ['check', 14]] },
      { id: 'browse', h: 'Web browsers and search engines', d: 'One opens pages, the other finds them.', k: [['Web browser', 'A program that gets web pages and shows them, such as Chrome or Firefox.'], ['Search engine', 'A website that finds pages from the words you type, such as Google or Bing.'], ['Crawler', 'A program of a search engine that visits pages and follows their links.'], ['Index', 'The large stored list in which a search engine keeps what it found on each page.'], ['Cookie', 'A small piece of data that a website stores in your browser.']], b: [
        ['h', 'What a browser does'],
        ['list', ['It asks the web server for the page and receives the files.', 'It reads the HTML and CSS, runs the JavaScript and draws the page.', 'It keeps <b>history</b> (pages visited), <b>bookmarks</b> (pages you saved) and a <b>cache</b> (files kept so that a page opens faster next time).', 'It stores <b>cookies</b>, for example to keep you logged in or to remember a shopping cart.', 'It warns you when a site is not secure.']],
        ['p', '<b>Parts of a browser window:</b> address bar, tabs, buttons for back, forward, reload and home, bookmarks bar, and the page area. The first browser was made by Berners-Lee in 1990 and was called WorldWideWeb. Today people use Chrome, Firefox, Edge, Safari, Opera and Brave.'],
        ['h', 'How a search engine works'],
        ['steps', ['<b>Crawling:</b> programs called crawlers (spiders, bots) visit pages and follow the links on them.', '<b>Indexing:</b> the words, pictures and titles of each page are studied and stored in an index.', '<b>Ranking and showing:</b> you type key words; the engine looks in its index, not in the live web, and shows the most useful pages first.']],
        ['fig', D(440, 130, 'A search engine: crawler visits web pages, the index stores them, and the user gets ranked results.', [['r', 12, 40, 92, 48, 'ink'], ['t', 58, 60, 'web pages'], ['t', 58, 78, 'and links'], ['a', 108, 64, 136, 64, 'key'], ['r', 140, 40, 72, 48, 'key', 1], ['t', 176, 69, 'crawler', 'key'], ['a', 216, 64, 244, 64, 'key'], ['r', 248, 40, 72, 48, 'example', 1], ['t', 284, 69, 'index', 'example'], ['a', 324, 64, 352, 64, 'key'], ['r', 356, 40, 74, 48, 'formula', 1], ['t', 393, 60, 'ranked', 'formula'], ['t', 393, 78, 'results', 'formula'], ['t', 122, 114, '1. crawling', 'key'], ['t', 284, 114, '2. indexing', 'example'], ['t', 393, 114, '3. ranking', 'formula']]), 'The engine prepares its index before you ask.'],
        ['table', ['Point', 'Browser', 'Search engine'], [['What it is', 'a program on your device', 'a website'], ['Work', 'opens and shows pages', 'finds pages'], ['Must it be installed?', 'yes', 'no, it opens in a browser'], ['You give it', 'an address (URL) or a click', 'key words'], ['Examples', 'Chrome, Firefox, Edge, Safari', 'Google, Bing, DuckDuckGo, Yahoo']]],
        ['h', 'Search better'],
        ['table', ['Type', 'You get'], [['`"boolean algebra"`', 'pages with exactly these words together'], ['`apple -phone`', 'pages about apple without the word phone'], ['`syllabus site:moecdc.gov.np`', 'pages from this one site only'], ['`notes filetype:pdf`', 'PDF files']]],
        ['mistake', '“I use Google as my browser”', 'Google Search is a website. Chrome is the browser made by the company Google. You can open Bing in Chrome, or Google in Firefox.'],
        ['check', 1], ['check', 11], ['check', 16]] },
      { id: 'address', h: 'URL, DNS and how a page reaches you', d: 'From the Enter key to the picture on the screen.', k: [['URL', 'Uniform resource locator: the full address of a page or file on the web.'], ['DNS', 'Domain name system: the service that changes a domain name into an IP address.'], ['Packet', 'A small part of the data, sent separately with the addresses of sender and receiver.']], b: [
        ['fig', D(340, 100, 'Parts of a URL: protocol https, domain name, path', [['t', 170, 36, 'https://www.example.edu.np/class11/notes.html', 'ink'], ['l', 18, 46, 60, 46, 'key'], ['t', 40, 66, 'protocol', 'key'], ['l', 70, 46, 206, 46, 'example'], ['t', 138, 66, 'domain name', 'example'], ['l', 212, 46, 322, 46, 'formula'], ['t', 266, 66, 'path and file', 'formula']]), 'One URL, three main parts.'],
        ['table', ['Part', 'In the example', 'Work'], [['Protocol', '`https://`', 'the rules for getting the page'], ['Domain name', '`www.example.edu.np`', 'which server'], ['Path', '`/class11/`', 'which folder'], ['File', '`notes.html`', 'which page'], ['Sometimes also', '`:443`, `?roll=7`, `#unit2`', 'port, data sent to the page, a place inside the page']]],
        ['p', 'An <b>absolute</b> URL is complete, as above. A <b>relative</b> URL is only the last part, such as `notes.html`; the browser completes it from the address of the page you are on.'],
        ['h', 'What happens after you press Enter'],
        ['steps', ['You type an address or tap a link.', '<b>DNS</b> changes the domain name into an IP address. The computer first looks in its own memory of recent names, then asks a DNS server.', 'The browser sends an <b>HTTP request</b> to the web server.', 'The server answers with a code (200 means OK, 404 means not found) and sends HTML, CSS, pictures and scripts in <b>packets</b>.', 'The packets may take different roads. The browser’s computer puts them in order again.', 'The browser draws the page.']],
        ['fig', D(440, 190, 'The browser asks the DNS server for the IP address, then sends an HTTP request to the web server and gets the page.', [['r', 16, 76, 96, 46, 'ink', 1], ['t', 64, 104, 'browser'], ['r', 312, 20, 112, 46, 'example', 1], ['t', 368, 48, 'DNS server', 'example'], ['r', 312, 128, 112, 46, 'key', 1], ['t', 368, 156, 'web server', 'key'], ['a', 114, 80, 306, 34, 'example'], ['a', 306, 54, 116, 98, 'example'], ['a', 116, 108, 306, 142, 'key'], ['a', 306, 162, 114, 122, 'key'], ['t', 186, 40, '1. name?', 'example'], ['t', 246, 90, '2. IP address', 'example'], ['t', 252, 120, '3. request', 'key'], ['t', 170, 162, '4. page', 'key']]), 'First the number, then the page.'],
        ['key', 'Client and server', 'The computer that <b>asks</b> is the client; the computer that <b>answers</b> is the server. The web works on this client-server model.'],
        ['formula', 'Download time', '<div class="eq">time (s) = {file size in megabytes × 8//speed in Mbps}</div><p>MB is megabyte, Mb is megabit, and 1 byte = 8 bits.</p>'],
        ['worked', 'How long does a page take?', 'A page has 3 MB. The speed of the line is 12 Mbps. How long does the download take?', [['3 MB = 3 × 8 = 24 megabits', 'Files are in bytes (B). Speed is in bits (b).'], ['Time = {24//12} = <b>2 s</b>', 'Size ÷ speed. Real time is a little more.']]],
        ['check', 2], ['check', 8]] },
      { id: 'sites', h: 'Domain names, web hosting and publishing', d: 'A shop needs a room and a name board.', k: [['Web server', 'A computer that keeps web pages and sends them when asked.'], ['Domain name', 'The easy name of a website, such as moest.gov.np.'], ['Top-level domain', 'The last part of a domain name, such as .com or .np.'], ['Web hosting', 'Giving space on a web server so that a website can be seen at any time.']], b: [
        ['h', 'Domain name'],
        ['p', 'Computers find each other by numbers (IP addresses). People remember names better, so each website gets a <b>domain name</b>. No two websites in the world have the same one. It is read <b>from right to left</b>.'],
        ['fig', D(440, 150, 'The name www.example.edu.np read from the right: np is the country, edu is education, example is the chosen name, www is the web server.', [['t', 74, 44, 'www', 'dim'], ['t', 110, 44, '.'], ['t', 170, 44, 'example', 'key'], ['t', 232, 44, '.'], ['t', 276, 44, 'edu', 'example'], ['t', 320, 44, '.'], ['t', 364, 44, 'np', 'formula'], ['l', 74, 54, 74, 76, 'dim'], ['l', 170, 54, 170, 76, 'key'], ['l', 276, 54, 276, 76, 'example'], ['l', 364, 54, 364, 76, 'formula'], ['t', 66, 94, 'web server', 'dim'], ['t', 170, 94, 'chosen name', 'key'], ['t', 276, 94, 'education', 'example'], ['t', 376, 94, 'Nepal (TLD)', 'formula'], ['a', 390, 130, 60, 130, 'mistake'], ['t', 225, 120, 'read this way', 'mistake']]), 'The part at the right end is the top-level domain.'],
        ['table', ['Kind of ending', 'Examples', 'For'], [['Generic', '.com', 'business (now used by all)'], ['Generic', '.org, .net', 'organizations, networks'], ['Restricted', '.edu, .gov', 'colleges and government offices, mainly of the USA'], ['Country code', '.np, .in, .uk', 'Nepal, India, United Kingdom'], ['Under .np', '.com.np, .edu.np, .gov.np, .org.np', 'business, education, government, organizations of Nepal']]],
        ['p', 'Other names, such as .com, are rented year by year from a company called a <b>registrar</b>. Names under <b>.np</b> are managed by <b>Mercantile Communications</b> in Kathmandu and are <b>free of cost</b>. You send scanned papers, such as your citizenship certificate or the registration of the company, and the name must match them.'],
        ['h', 'Web hosting'],
        ['p', 'Your site must stand on a computer that is switched on day and night and has a fast connection. A <b>hosting company</b> rents you space on such a server.'],
        ['table', ['Type', 'How it works', 'Good', 'Weak'], [['Shared', 'many sites on one server', 'cheapest, easy', 'a busy neighbour can slow you down'], ['VPS', 'one server cut into private virtual parts', 'more control', 'needs skill'], ['Dedicated', 'a whole server for one customer', 'fastest, full control', 'costly'], ['Cloud', 'many servers work together', 'grows with the number of visitors', 'the bill can rise']]],
        ['p', '<b>Before you choose, ask about:</b> disk space, bandwidth (how much data may be sent in a month), uptime (how much of the time it works, such as 99.9%), support, backup, security and price. Free hosting exists, but it often shows advertisements and has small space.'],
        ['h', 'Publishing a website'],
        ['steps', ['Make the pages and test them on your own computer. Name the first page `index.html`.', '<b>Register</b> a domain name.', '<b>Get hosting</b> space.', '<b>Join them:</b> give the address of the hosting server (its name servers) to the place where the domain was registered.', '<b>Upload</b> the files, often by FTP or with the control panel of the host.', 'Open the address in a browser and test every page. Keep the site up to date.']],
        ['table', ['Point', 'Domain name', 'Web hosting'], [['What it is', 'the address', 'the space'], ['You get it from', 'a registrar (for .np: Mercantile)', 'a hosting company'], ['Without it', 'visitors must type an IP number', 'there is nothing to visit']]],
        ['tip', 'Address and land', 'Hosting is the land where the house stands. The domain name is the address. You can change the land and keep the address.'],
        ['check', 4], ['check', 12], ['check', 13], ['check', 15]] },
      { id: 'cms', h: 'Content management system (CMS)', d: 'Change a website as easily as a Word file.', k: [['CMS', 'Content management system: software for making and changing a website without writing much code.'], ['Theme', 'A ready design that gives a CMS site its look.'], ['Plug-in', 'A small extra program that adds a function to a CMS, such as a contact form.']], b: [
        ['p', 'A school wants to put up a notice every day. Must somebody write HTML each time? No. With a <b>CMS</b> the teacher logs in, types the notice, adds a picture and clicks Publish. The CMS makes the page.'],
        ['h', 'How it works'],
        ['steps', ['You write in an editor on the <b>dashboard</b>, the control page that only members see.', 'The CMS saves the text and pictures in a <b>database</b>.', 'When a visitor comes, it puts the content into the <b>theme</b> and sends a finished page.']],
        ['h', 'Main features'],
        ['list', ['<b>Editor</b> that works like a word processor.', '<b>Themes</b> for the look and <b>plug-ins</b> for extra functions.', '<b>User roles:</b> an administrator controls everything, an editor checks, an author writes.', '<b>Media library</b> for pictures and files.', 'Search, categories, comments, and older copies of each page.']],
        ['table', ['CMS', 'Known for'], [['WordPress', 'the most used CMS in the world; blogs, news, schools'], ['Joomla', 'community and organization sites'], ['Drupal', 'large and complex sites'], ['Shopify, Wix', 'online shops and simple sites, paid monthly'], ['Moodle', 'online courses (a learning management system)']]],
        ['table', ['Advantages', 'Disadvantages'], [['Little or no code is needed', 'Less freedom than writing your own code'], ['Many people can work on one site', 'Must be updated often or it can be attacked'], ['Design and content are separate', 'Many plug-ins make the site slow'], ['Popular ones are free and open source', 'Needs a server with a database']]],
        ['worked', 'CMS or hand-written HTML?', 'Which is better for (i) a news site with ten writers, (ii) a one-page invitation?', [['(i) CMS', 'Many writers and new content every hour.'], ['(ii) HTML and CSS by hand', 'One fixed page needs no database and no updates.']]],
        ['check', 3], ['check', 18]] },
      { id: 'protocols', h: 'Protocols, addresses and web scripting', d: 'The rules of the internet, and where programs of a web page run.', k: [['Protocol', 'A set of rules for communication between devices.'], ['IP address', 'A number that identifies a device on a network, such as 192.168.1.5.'], ['Scripting language', 'A language whose programs are run by another program without being compiled first.'], ['E-commerce', 'Buying and selling on the internet.']], b: [
        ['p', 'Two people can talk only if they use the same language and take turns. Computers need the same kind of agreement. It is called a <b>protocol</b>.'],
        ['table', ['Protocol', 'Full form', 'Used for'], [['TCP/IP', 'Transmission Control Protocol / Internet Protocol', 'the basic rules: TCP cuts data into packets and checks that all arrive, IP carries them to the right address'], ['HTTP', 'HyperText Transfer Protocol', 'web pages'], ['HTTPS', 'HTTP Secure', 'web pages, encrypted'], ['FTP', 'File Transfer Protocol', 'uploading and downloading files'], ['SMTP', 'Simple Mail Transfer Protocol', 'sending email'], ['POP3', 'Post Office Protocol, version 3', 'receiving email; it downloads the mail to one device'], ['IMAP', 'Internet Message Access Protocol', 'receiving email; the mail stays on the server for all your devices'], ['DNS', 'Domain Name System', 'changing names into IP addresses']]],
        ['p', '<b>IP addresses</b> have two versions. IPv4 has four numbers from 0 to 255, such as 192.168.1.5 (32 bits). There are not enough of them, so IPv6 with 128 bits was made, such as 2001:db8::1.'],
        ['table', ['Point', 'HTTP', 'HTTPS'], [['Data on the way', 'plain, can be read', 'encrypted'], ['Usual port', '80', '443'], ['Sign in the browser', '“Not secure”', 'a lock or no warning'], ['Fit for passwords?', 'no', 'yes']]],
        ['h', 'Client-side and server-side scripting (Extra: a Class 12 topic)'],
        ['table', ['Point', 'Client-side scripting', 'Server-side scripting'], [['Runs', 'In the browser', 'On the web server'], ['Languages', 'JavaScript', 'PHP, Python, ASP.NET'], ['Use', 'Check forms, animations, menus', 'Database, login, results'], ['Source', 'Visible to the user', 'Not sent to the user'], ['Load', 'on the user’s device; quick answer', 'on the server; needs a new request']]],
        ['worked', 'Where should it run?', 'A result site asks for a symbol number. Which part checks that the box is not empty, and which part finds the marks?', [['Empty box: client-side (JavaScript)', 'It needs no data from the server, so the answer is quick.'], ['Marks: server-side (such as PHP)', 'The marks are in the database on the server.']]],
        ['h', 'Internet, intranet and extranet (Extra: a Class 12 topic)'],
        ['table', ['Network', 'Who may use it', 'Example'], [['Internet', 'everybody', 'a public news site'], ['Intranet', 'only members of one organization', 'the marks system inside a college'], ['Extranet', 'members and chosen outsiders', 'a page where parents or suppliers log in']]],
        ['check', 5], ['check', 6], ['check', 7], ['check', 9]] }],
    quiz: [
      ['Which sentence is correct?', ['The web runs on the internet', 'The web is one service of the internet.'], ['The internet runs on the web', 'It is the other way round.'], ['Web and internet are the same', 'Email uses the internet without the web.'], ['The web is older than the internet', 'The internet is older.']],
      ['Google Chrome is', ['a web browser', 'It shows web pages.'], ['a search engine', 'Google Search is the search engine.'], ['a web server', 'A server sends pages.'], ['a website', 'It is a program on your device.']],
      ['What does DNS do?', ['Changes a domain name into an IP address', 'It is like a phone book.'], ['Draws the page', 'This is the work of the browser.'], ['Keeps the pages', 'This is the work of the server.'], ['Finds viruses', 'This is the work of antivirus software.']],
      ['WordPress is an example of', ['a CMS', 'Content management system.'], ['a browser', 'A browser shows pages.'], ['a protocol', 'HTTP is a protocol.'], ['a domain name', 'A domain is a name of a site.']],
      ['Space on a server for a website is called', ['web hosting', 'It is usually rented for a year.'], ['a domain name', 'This is the address.'], ['a URL', 'This is the full address of one page.'], ['a browser', 'This is on the user’s device.']],
      ['Which protocol is used to send email?', ['SMTP', 'Simple Mail Transfer Protocol.'], ['FTP', 'It transfers files.'], ['HTTP', 'It serves web pages.'], ['DNS', 'It changes names into numbers.']],
      ['Checking a form in the browser before sending it is done by', ['client-side scripting', 'JavaScript runs on the user’s computer.'], ['server-side scripting', 'That runs after the data reaches the server.'], ['CSS alone', 'CSS only styles.'], ['HTML tables', 'They only arrange data.']],
      ['A private network of a college using web methods is an', ['intranet', 'Only its members can use it.'], ['internet', 'That is open to the world.'], ['extranet', 'That also lets chosen outsiders in.'], ['ISP', 'That is a company that gives connections.']],
      ['The full address of a page on the web is its', ['URL', 'Uniform Resource Locator.'], ['IP address only', 'It identifies a device, not a page.'], ['MAC address', 'It identifies a network card.'], ['browser', 'It is the program that shows pages.']],
      ['HTTPS differs from HTTP because it', ['encrypts the data', 'The S stands for secure.'], ['needs no server', 'A server is still needed.'], ['sends email', 'Email uses SMTP.'], ['works without the internet', 'It needs a network.']],
      ['Which translates a domain name into an IP address?', ['DNS', 'Domain Name System.'], ['FTP', 'It transfers files.'], ['HTML', 'It marks up pages.'], ['ISP', 'It is the company that connects you.']],
      ['Which part of a search engine visits pages and follows their links?', ['the crawler', 'It is a program, also called a spider or bot.'], ['the index', 'The index is the stored list made from the pages.'], ['the browser', 'The browser is on the user’s device.'], ['the domain', 'A domain is a name.']],
      ['In `www.example.edu.np`, the top-level domain is', ['np', 'A domain name is read from the right.'], ['www', 'This is the leftmost part, often the web server.'], ['example', 'This is the name that was registered.'], ['edu', 'In this name it is the second level, for education.']],
      ['Many small websites share one server and its cost in', ['shared hosting', 'It is the cheapest kind.'], ['dedicated hosting', 'Here one customer has the whole server.'], ['a domain', 'A domain is only the name.'], ['client-side scripting', 'This is code that runs in the browser.']],
      ['The HTML, CSS and JavaScript that a visitor sees and uses are the work of the', ['front-end developer', 'The front end runs in the browser.'], ['back-end developer', 'The back end works on the server and database.'], ['domain registrar', 'A registrar records domain names.'], ['internet service provider', 'An ISP gives the connection.']],
      ['Who looks after the .np domain?', ['Mercantile Communications', 'It manages .np names, which are free of cost.'], ['Google', 'Google is a search and technology company.'], ['CERN', 'The web was made there.'], ['W3C', 'It makes web standards such as HTML and CSS.']],
      ['A small piece of data that a website stores in your browser, for example to keep you logged in, is a', ['cookie', 'The browser sends it back at the next visit.'], ['packet', 'A packet is a small part of the data on its way.'], ['protocol', 'A protocol is a set of rules.'], ['plug-in', 'A plug-in adds a feature to a program.']],
      ['When did ARPANET change to TCP/IP?', ['1 January 1983', 'This day is often called the birthday of the internet.'], ['1969', 'In 1969 the first computers of ARPANET were joined.'], ['1989', 'In 1989 the web was proposed.'], ['1995', 'By then the web was already popular.']],
      ['A new look for a WordPress site, without changing its articles, is given by', ['a theme', 'Themes change the design; plug-ins add functions.'], ['a domain name', 'This changes only the address.'], ['a database backup', 'This is a safety copy.'], ['a crawler', 'It works for a search engine.']]],
    cards: [['Who made the World Wide Web?', 'Tim Berners-Lee, 1989'], ['Full form of URL?', 'Uniform resource locator'], ['Full form of HTTP?', 'Hypertext transfer protocol'], ['Full form of DNS?', 'Domain name system'], ['1 byte = ? bits in a download sum', '8'], ['Domain ending for Nepal?', '.np'],
      ['SMTP is used for?', 'Sending email'], ['ISP means?', 'Internet service provider'],
      ['Three stages of a search engine?', 'Crawling, indexing, ranking (showing results)'], ['What is a home page?', 'The first page of a website'], ['Four kinds of web hosting?', 'Shared, VPS, dedicated, cloud'], ['Three examples of a CMS?', 'WordPress, Joomla, Drupal'], ['Front end, back end, full stack?', 'Browser side, server side, both'], ['Network that grew into the internet?', 'ARPANET, 1969'], ['Which port do HTTP and HTTPS use?', '80 and 443']],
    exam: [
      { g: 'B', stem: '', parts: [['Differentiate between the internet and the World Wide Web.', [['Network of networks; collection of linked pages', 1], ['Hardware and rules; a service that uses them', 1]]], ['What is a search engine? How is it different from a web browser?', [['A site that finds pages from key words, such as Google', 1], ['Browser is a program that shows pages', 1], ['A browser is needed to open a search engine; examples given', 1]]]] },
      { g: 'B', stem: '', parts: [['What are a domain name and web hosting? Write the steps to publish a website.', [['Domain name: easy name of a site', 1], ['Hosting: space on a server', 1], ['Register the domain name', 1], ['Get hosting and upload the files', 1], ['Connect, open in a browser and test', 1]]]] },
      { g: 'B', stem: '', parts: [["What is a URL? Explain its parts with an example.", [["Uniform Resource Locator: the full address of a page on the web", 1], ["e.g. https://www.example.com/notes.html: protocol (https), domain name (www.example.com) and path/file (notes.html)", 1]]], ["Differentiate between a static and a dynamic website.", [["Static: pages are fixed files and show the same content to everyone", 1], ["Dynamic: pages are built when requested, often from a database, so content can change", 1]]], ["What is a protocol? Name one used on the web.", [["A set of rules for communication between computers; HTTP (or HTTPS)", 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between client-side and server-side scripting with examples.', [['Client-side runs in the browser; server-side on the web server', 1], ['JavaScript is client-side', 1], ['PHP or Python is server-side', 1], ['Client-side checks forms and animations', 1], ['Server-side works with a database and login', 1]]]] },
      { g: 'B', stem: '', parts: [['Explain how a search engine works.', [['Crawling: programs visit pages and follow links', 1], ['Indexing: what is found is stored in an index', 1], ['Ranking: the best pages for the key words are shown first', 1]]], ['Write two functions of a web browser.', [['Gets pages from the server and draws them', 1], ['Keeps history and bookmarks, or stores cookies and cache', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a content management system? Give two examples.', [['Software for making and changing a website without much code', 1], ['WordPress, Joomla or Drupal', 1]]], ['Write two advantages and one disadvantage of a CMS.', [['Easy: no code is needed', 1], ['Many people can work on one site; themes and plug-ins', 1], ['Must be updated often, or gives less freedom', 1]]]] },
      { g: 'B', stem: '', parts: [['Explain what happens between typing a web address and seeing the page.', [['DNS changes the domain name into an IP address', 1], ['The browser sends an HTTP request to the web server', 1], ['The server sends the files in packets', 1], ['The browser draws the page', 1]]], ['A 10 MB file is downloaded on a 20 Mbps line. Find the least time needed.', [['10 × 8 ÷ 20 = 4 s', 1]]]] },
      { g: 'B', stem: '', parts: [['What is web development? Differentiate between front end and back end.', [['Planning, making, testing and looking after websites', 1], ['Front end runs in the browser: HTML, CSS, JavaScript', 1], ['Back end runs on the server: PHP, Python, database', 1]]], ['Write any two types of web hosting with one point about each.', [['Shared: many sites on one server, cheap', 1], ['Dedicated: a whole server for one customer, or VPS, or cloud', 1]]]] }
    ],
    doubts: [
      ["What is a URL?", "url uniform resource locator web address http https domain path", "It is the full address of a page or file on the web.", ["URL stands for Uniform Resource Locator.", "Example: https://www.example.com/notes/index.html", "https is the protocol, www.example.com is the domain name and /notes/index.html is the path to the file.", "The browser uses DNS to find the server's IP address from the domain name."], "A URL (Uniform Resource Locator) is the complete address of a resource on the web. It has the protocol, the domain name and the path.", ["In https://www.example.org/results/2081, what is the domain name?", "www.example.org"], "address"],
      ['My line is 100 Mbps. Why does a download show 12 MB/s?', '100 mbps internet download slow 12 mb kina', 'Look at the small b and the capital B.', ['Mb is megabit. MB is megabyte.', '1 byte = 8 bits.', '100 ÷ 8 = 12.5.'], 'The speed is given in bits and files are measured in bytes. 100 Mbps ÷ 8 = 12.5 MB in each second at best.', ['How many MB/s can a 40 Mbps line give?', '5.'], 'address'],
      ['Is a website different from a web page?', 'website ra web page farak home page', 'One page or the whole book?', ['Web page: one document.', 'Website: all pages under one address.', 'Home page: the first page.'], 'A web page is one document. A website is a group of pages under one domain name.', ['What is the first page called?', 'The home page.'], 'pages'],
      ['What is the difference between http and https?', 'http ra https farak difference secure s ko matlab lock', 'What does the lock mean?', ['s is for secure.', 'The data is encrypted on the way.', 'Others on the network cannot read it.'], 'With https the data between you and the site is locked (encrypted). Never type a password on a page without it. But the lock does not prove that the site is honest.', ['Can a false site have https?', 'Yes. So check the name too.'], 'protocols'],
      ["What is the difference between a static and a dynamic website?", "static website dynamic website database server side content changes", "A static site shows fixed pages; a dynamic site builds pages when they are asked for.", ["Static: plain HTML files, same for every visitor.", "Dynamic: pages made by a program, often from a database.", "Example: a school notice page (static) and an online result system (dynamic)."], "A static website is made of fixed HTML files that look the same to everyone until someone edits them. A dynamic website creates its pages when requested, usually from a database, so the content can change for each user.", ["Which kind of website uses a database to build pages?", "Dynamic"], "pages"],
      ['Is HTML a programming language?', 'html programming language ho ki hoina', 'Can it make decisions or loops?', ['HTML only marks the content.', 'It has no conditions or loops.', 'JavaScript does the logic.'], 'No. HTML is a mark-up language.', ['Which language adds logic in the browser?', 'JavaScript.'], 'pages'],
      ['How do I get a free .np domain name?', 'np domain free register garne kasari mercantile com.np', 'What proof must you send?', ['Names under .np are managed by Mercantile Communications.', 'Choose a name that matches your own name or your company.', 'Send the form with scanned papers for checking.', 'You still need hosting to show a site.'], 'Apply on the .np registration site with a name that matches your papers. The name is free, but hosting is separate.', ['Is hosting also free with a .np name?', 'No. The domain is only the address.'], 'sites'],
      ['Does Google search the whole live internet when I press Enter?', 'google search kasari kaam garchha crawler index live', 'Could it read billions of pages in half a second?', ['Its crawlers visited the pages earlier.', 'What they found is kept in the index.', 'Your words are looked up in the index.'], 'No. It looks in its own index, which was made before. So a page made a minute ago may not appear yet.', ['Which step comes first: indexing or crawling?', 'Crawling.'], 'browse']
    ],
    lab: { h: 'Follow a page across the internet', p: 'What happens first: the server sends the page, or the name is looked up?', v: [['s', 'Step', 1, 5, 1, 1, ''], ['m', 'Speed of the line', 2, 50, 1, 10, 'Mbps'], ['p', 'Size of the page', 1, 20, 1, 2, 'MB']],
      out: v => { const x = COMP.page(v); return [['Now', x.now], ['Page in bits', v.p * 8, 'Mb'], ['Download time', +x.time.toFixed(2), 's']]; }, say: v => COMP.page(v).say },
    acts: [
      { t: 'order', h: 'From address to page', p: 'What happens after you press Enter?', items: ['DNS finds the IP address', 'Browser sends a request to the server', 'Server finds the page', 'Server sends the files', 'Browser draws the page'] },
      { t: 'match', h: 'Who does what?', p: 'Match the thing with an example.', pairs: [['Browser', 'Firefox'], ['Search engine', 'Bing'], ['CMS', 'WordPress'], ['Domain name', 'nrb.org.np'], ['Protocol', 'HTTPS']] },
      { t: 'drill', h: 'Download time', p: 'Remember: 1 byte = 8 bits.', make: r => { const t = r(1, 12), m = r(1, 10) * 4, p = t * m / 8; return { q: `A file of ${p} MB on a line of ${m} Mbps. Time = ? seconds`, a: t, w: `${p} × 8 = ${t * m} Mb. ${t * m} ÷ ${m} = ${t} s.` }; } }]
  });

  U({
    sub, id: 'html', title: 'HTML', art: '📄', code: 'CDC contents 6, HTML and HTML5',
    out: 'Write web pages with HTML tags for structure, text, lists, links, pictures, tables and forms, and with HTML5 media and graphics tags.',
    why: 'The CDC model paper asks for the correct image tag. Writing code for a list, table or form is a usual 5-mark question, and 15 practical hours are for the web.',
    one: ['HTML tells the browser what each thing is: a heading, a list, a link, a picture.', 'Open, write, close. The closing tag has a slash. Tags close in the opposite order.'],
    frames: [[{ h: 1, l: 0, n: 3 }, 'The biggest heading and a bulleted list'], [{ h: 3, l: 1, n: 3 }, 'A smaller heading and a numbered list'], [{ h: 6, l: 0, n: 5 }, 'h6, the smallest heading, and five items']],
    s: [
      { id: 'skeleton', h: 'The skeleton of a page', d: 'Head for the browser, body for the reader.', k: [['HTML', 'HyperText Markup Language: the language that marks the parts of a web page.'], ['Tag', 'A word in angle brackets that marks the start or end of an element, such as `<p>`.'], ['Element', 'The opening tag, the content and the closing tag together.'], ['Attribute', 'More detail inside the opening tag, as name="value".'], ['Empty tag', 'A tag with no closing tag, such as `<br>`, `<img>` and `<hr>`.']], b: [
        ['p', 'A browser gets only text. How does it know which line is a heading and which word is a link? The writer <b>marks</b> them. <b>Hypertext</b> is text with links; <b>markup</b> means marking the parts. HTML is not a programming language: it has no decisions and no loops.'],
        ['code', `<!DOCTYPE html>
<html>
<head>
  <title>My college</title>
</head>
<body>
  <h1 align="center">Welcome</h1>
  <p>This is my first page.</p>
  <!-- the browser does not show this comment -->
</body>
</html>`, null, 'The basic structure. Learn to write it without looking.'],
        ['table', ['Part', 'Work'], [['`<!DOCTYPE html>`', 'tells the browser that this is HTML5'], ['`<html>`', 'holds the whole page'], ['`<head>`', 'facts about the page, not shown on it'], ['`<title>`', 'the name on the browser tab'], ['`<body>`', 'everything that people see'], ['`<!-- -->`', 'comment for the writer']]],
        ['h', 'Tag, attribute, element'],
        ['fig', D(440, 150, 'The parts of an element: opening tag p with attribute align equal to center, the content Hello, and the closing tag.', [['r', 16, 52, 200, 34, 'key', 1], ['t', 116, 74, '&lt;p align="center"&gt;', 'key'], ['r', 224, 52, 84, 34, 'ink'], ['t', 266, 74, 'Hello'], ['r', 316, 52, 74, 34, 'formula', 1], ['t', 353, 74, '&lt;/p&gt;', 'formula'], ['t', 116, 106, 'opening tag', 'key'], ['t', 266, 106, 'content'], ['t', 353, 106, 'closing tag', 'formula'], ['l', 58, 44, 200, 44, 'example'], ['t', 130, 34, 'attribute: name and value', 'example'], ['l', 16, 118, 390, 118, 'dim'], ['t', 203, 138, 'one element', 'dim']]), 'The attribute stands only in the opening tag.'],
        ['table', ['Point', 'Tag', 'Attribute'], [['Is', 'the name of the element', 'extra detail'], ['Written', 'in < >', 'inside the opening tag'], ['Can stand alone?', 'yes', 'no, it needs a tag'], ['Example', '`<font>`', '`color="red"`']]],
        ['table', ['Point', 'Container (paired) tag', 'Empty (single) tag'], [['Closing tag', 'yes', 'no'], ['Content', 'between the two tags', 'none'], ['Examples', '`<p>`, `<b>`, `<table>`, `<a>`', '`<br>`, `<hr>`, `<img>`, `<input>`']]],
        ['h', 'Making and seeing a page'],
        ['steps', ['Type the code in a text editor such as Notepad or VS Code.', 'Save it as page.html (not page.html.txt).', 'Double-click the file. It opens in the browser.', 'Change the code, save, and press F5 to see the change.']],
        ['h', 'Rules for writing'],
        ['list', ['Every container tag must be closed, with a slash: `</p>`.', 'Tags close in the opposite order: `<b><i>text</i></b>`. This is <b>nesting</b>.', 'Put values in quotation marks.', 'HTML does not care about capital letters in tag names, but small letters are the custom.', 'Many spaces and line ends in the code count as one space.']],
        ['h', 'Objectives, good points and limits'],
        ['list', ['<b>Objectives:</b> to give structure to a document, to join documents with links, to show pictures, sound and tables, and to collect data with forms.', '<b>Good points:</b> easy, free, any text editor is enough, works in every browser and system.', '<b>Limits:</b> alone it makes only static pages; design needs CSS; actions need JavaScript; mistakes give no error message.']],
        ['check', 0], ['check', 1], ['check', 16], ['check', 19]] },
      { id: 'body-tag', h: 'Body attributes and meta tags', d: 'Paint for the room, and a label for the door.', k: [['Metadata', 'Information about the page itself, such as its language, writer or summary.']], b: [
        ['p', 'Your course lists the body tag with text colour, background colour, picture and sound. These are HTML 4 attributes.'],
        ['table', ['Attribute of `<body>`', 'Work', 'Example'], [['`bgcolor`', 'colour behind the page', '`bgcolor="lightyellow"`'], ['`background`', 'picture behind the page; a small one is repeated', '`background="sky.jpg"`'], ['`text`', 'colour of the letters', '`text="navy"`'], ['`link`', 'links not yet visited', '`link="green"`'], ['`vlink`', 'links already visited', '`vlink="red"`'], ['`alink`', 'a link while it is clicked', '`alink="orange"`']]],
        ['code', `<body bgcolor="#FFFFE0" text="navy" link="green">
  <h2>Notice</h2>
  <p>College opens at 6:30.</p>
</body>`, null, 'A colour is a name or a code: # and six hexadecimal digits, two each for red, green and blue.'],
        ['h', 'Background sound'],
        ['p', 'Old Internet Explorer had `<bgsound src="song.mid" loop="infinite">`. It was never standard, and other browsers ignore it. In HTML5 write `<audio src="song.mp3" autoplay loop></audio>`, but most browsers now block sound that starts by itself. For the exam, name `<bgsound>` and add this note.'],
        ['h', 'Meta tags'],
        ['p', 'Meta tags are written in `<head>`. The visitor does not see them, but the browser and the search engine read them.'],
        ['code', `<head>
  <meta charset="UTF-8">
  <meta name="description" content="Notes for Class 11">
  <meta name="keywords" content="HTML, CSS, NEB">
  <meta name="author" content="Class 11 science group">
  <meta name="viewport"
        content="width=device-width, initial-scale=1">
  <title>Class 11 notes</title>
</head>`, null, 'Nothing here appears in the page area.'],
        ['table', ['Meta tag', 'Use'], [['`charset`', 'the set of characters; with UTF-8 Nepali letters show correctly'], ['`description`', 'the short text that a search engine may show under your link'], ['`keywords`', 'subject words; big search engines hardly use them today'], ['`author`', 'who wrote the page'], ['`viewport`', 'makes the page fit a phone screen']]],
        ['p', 'Social media sites read similar tags, such as `<meta property="og:title" content="Class 11 notes">`, to draw the small card with title and picture when you share a link.'],
        ['mistake', 'Head is not header', '`<head>` holds hidden information. `<header>` and `<h1>` are visible and stand in the body.'],
        ['check', 9], ['check', 17]] },
      { id: 'text', h: 'Text tags', d: 'Big, small, bold, up and down.', k: [['Formatting tag', 'A tag that changes how text looks, such as bold, italic or a new line.'], ['Entity', 'A code that shows a special sign, such as `&lt;` for the less-than sign.']], b: [
        ['table', ['Tag', 'Result'], [['`<h1>` to `<h6>`', 'headings, from the largest to the smallest'], ['`<p>`', 'paragraph, with space above and below'], ['`<br>`', 'new line'], ['`<hr>`', 'a line across the page'], ['`<b>`, `<i>`, `<u>`', 'bold, italic, underline'], ['`<em>`, `<mark>`', 'emphasis (italic), marked with yellow'], ['`<sup>`, `<sub>`', 'raised, lowered'], ['`<pre>`', 'keeps spaces and lines as typed'], ['`<blockquote>`', 'a long quotation, moved in'], ['`<address>`', 'contact details, in italic'], ['`<big>`, `<small>`', 'one step larger or smaller']]],
        ['code', `<h2 align="center">Chemistry note</h2>
<p align="justify">Water is <b>H<sub>2</sub>O</b>.<br>
It boils at 100 <sup>o</sup>C at normal pressure.</p>
<hr width="50%" size="3">
<p>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>
<blockquote>Practice makes perfect.</blockquote>
<address>Science block, room 4</address>`, null, 'Shows H₂O, 100 °C, a short thick line and (a + b)² = a² + 2ab + b².'],
        ['h', 'Attributes of headings, paragraphs and lines'],
        ['table', ['Tag', 'Attributes'], [['`<h1>` to `<h6>`, `<p>`', '`align`: left, center, right, justify'], ['`<hr>`', '`width`, `size` (thickness), `align`, `noshade`, and `color` in many browsers'], ['`<font>`', '`size`, `color`, `face`'], ['`<basefont>`', '`size`, `color`, `face` for the whole page']]],
        ['h', 'The font tag'],
        ['code', `<basefont size="3">
<p><font size="5" color="green" face="Arial">Large</font>
<font size="+1">one step larger</font>
<font size="-1">one step smaller</font></p>`, null, 'Sizes go from 1 to 7. Normal is 3.'],
        ['p', '`+1` and `-1` are counted from the base size, which is 3 unless `<basefont>` changes it. So `+1` means size 4. Modern browsers no longer obey `<basefont>`.'],
        ['mistake', 'h1 is the largest', 'Many students write that `<h6>` is the largest. Smaller number, larger heading. For `<font size>` it is the opposite: 7 is the largest.'],
        ['h', 'Special signs'],
        ['table', ['Entity', 'Shows'], [['`&lt;` and `&gt;`', 'less than, greater than'], ['`&amp;`', 'the sign &'], ['`&nbsp;`', 'a space that is not lost'], ['`&copy;`', '©']]],
        ['p', 'Why? If you type a less-than sign, the browser thinks that a tag begins.'],
        ['worked', 'Write the code', 'Show this line: <b>x<sup>2</sup> &lt; 9</b> in bold.', [['Bold needs a pair of tags', '`<b>` … `</b>`'], ['The raised 2 stands inside', '`x<sup>2</sup>`'], ['The sign is an entity', '`&lt;`'], ['`<b>x<sup>2</sup> &lt; 9</b>`', 'sup closes before b.']]],
        ['key', 'Old and new', '`<font>`, `<basefont>`, `<big>`, `<marquee>` (scrolling text) and `align` are HTML 4 or older. They are in your course, so learn them. On a real site CSS does this work.'],
        ['check', 2], ['check', 3]] },
      { id: 'lists-links', h: 'Lists', d: 'Numbers when the order matters, dots when it does not.', k: [['Ordered list', 'A list with numbers or letters, made with `<ol>`.'], ['Unordered list', 'A list with bullets, made with `<ul>`.'], ['Definition list', 'A list of terms with their meanings, made with `<dl>`.']], b: [
        ['table', ['List', 'Tags', 'Attributes'], [['Ordered', '`<ol>`, `<li>`', '`type`: 1, A, a, I, i; `start`; `value` on `<li>`'], ['Unordered', '`<ul>`, `<li>`', '`type`: disc, circle, square'], ['Definition', '`<dl>`, `<dt>`, `<dd>`', 'none in your course']]],
        ['code', `<ol type="A" start="3">
  <li>Physics</li>
  <li>Chemistry</li>
</ol>
<ul type="square">
  <li>Pen</li>
  <li>Copy</li>
</ul>
<dl>
  <dt>CPU</dt>
  <dd>Central processing unit</dd>
</dl>`, null, 'The first list shows C. Physics and D. Chemistry. In the third, dt is the term and dd the description.'],
        ['p', '`start` is always a <b>number</b>, even for letters: `start="3"` with type A begins at C.'],
        ['h', 'A list inside a list'],
        ['code', `<ol>
  <li>Science
    <ul>
      <li>Physics</li>
      <li>Biology</li>
    </ul>
  </li>
  <li>Management</li>
</ol>`, null, 'The inner list stands inside the li of Science, before its closing tag.'],
        ['worked', 'Which numbers appear?', '`<ol type="i" start="4">` has three items; the second one is `<li value="8">`.', [['First item: iv', 'start is 4, small Roman.'], ['Second item: viii', 'value changes the number to 8.'], ['Third item: ix', 'Counting goes on from the new number.']]],
        ['mistake', 'Text directly in ul', 'Every item needs its own `<li>`. Text placed directly in `<ul>` or `<ol>` has no bullet and is wrong HTML.'],
        ['check', 5], ['check', 18]] },
      { id: 'block-inline', h: 'Links, pictures, block and inline', d: 'The H in HTML: text that jumps.', k: [['Hyperlink', 'Text or a picture that opens another page or place when you click it.'], ['Block element', 'An element that starts on a new line and takes the full width, such as a paragraph or heading.'], ['Inline element', 'An element that stays in the line and takes only the space it needs, such as a link or bold text.']], b: [
        ['h', 'Links'],
        ['p', 'The anchor tag `<a>` makes a hyperlink. Its attribute `href` says where to go.'],
        ['code', `<a href="result.html">See the result</a>
<a href="https://moecdc.gov.np" target="_blank">CDC</a>
<a href="#unit3">Go to unit 3 on this page</a>
<a href="notes.html#unit3">Unit 3 in the notes</a>
<a href="mailto:info@example.com">Write to us</a>
<h2 id="unit3">Unit 3</h2>`, null, 'The place to jump to has a name: id="unit3", or in HTML 4 `<a name="unit3">`.'],
        ['table', ['Kind of link', 'What href holds'], [['Internal (same site)', '`result.html`'], ['External (another site)', 'the full address with https://'], ['Bookmark (same page)', '`#unit3`'], ['Place in another page', '`notes.html#unit3`'], ['Email', '`mailto:` and the address'], ['File to download', '`notes.pdf`']]],
        ['table', ['Attribute of `<a>`', 'Work'], [['`href`', 'the address'], ['`target`', '`_blank` opens a new tab; a frame name opens in that frame'], ['`title`', 'small text when the mouse rests on it'], ['`name`', 'marks a place (HTML 4)']]],
        ['h', 'Pictures'],
        ['code', `<img src="images/college.jpg" alt="Our college"
     width="300" height="200" border="1" align="left">
<a href="map.html"><img src="map.png" alt="Map"></a>`, null, 'The second picture is a link, because it stands between the a tags.'],
        ['table', ['Attribute of `<img>`', 'Work'], [['`src`', 'the file to show (required)'], ['`alt`', 'text if the picture cannot be shown; read aloud to blind users'], ['`width`, `height`', 'size in pixels, or per cent'], ['`border`', 'thickness of the line around it (HTML 4)'], ['`align`', 'left, right, top, middle, bottom (HTML 4)'], ['`title`', 'text when the mouse rests on it']]],
        ['tip', 'Keep the shape', 'Give only the width, and the browser finds the height itself. Two wrong numbers make a face fat or thin.'],
        ['worked', 'Find the right path', 'The page is in the folder site. The picture logo.png is in site/images.', [['`<img src="images/logo.png">`', 'Begin from the folder of the page.'], ['If the page moves into site/notes: `../images/logo.png`', 'Two dots mean “one folder up”.'], ['`C:\\site\\images\\logo.png` is wrong', 'This path exists only on your computer, not on the server.']]],
        ['mistake', 'src and href', 'A picture has a <b>s</b>ou<b>rc</b>e: `src`. A link has a <b>h</b>yper<b>ref</b>erence: `href`.'],
        ['h', 'Block and inline elements'],
        ['table', ['Point', 'Block', 'Inline'], [['New line', 'Yes', 'No'], ['Width', 'Full width of the page', 'Only its content'], ['May hold', 'text, inline and most block elements', 'text and other inline elements'], ['Examples', '`<div>`, `<p>`, `<h1>`, `<ul>`, `<table>`', '`<span>`, `<a>`, `<b>`, `<img>`']]],
        ['p', '`<div>` is a plain block box and `<span>` a plain inline box. They have no look of their own; we use them to give a style to a group.'],
        ['check', 4], ['check', 10], ['check', 12], ['check', 14]] },
      { id: 'tables', h: 'Tables', d: 'Build it row by row, never column by column.', k: [['rowspan', 'An attribute that makes one cell cover several rows.'], ['colspan', 'An attribute that makes one cell cover several columns.'], ['cellpadding', 'The space between the text and the border of a cell.'], ['cellspacing', 'The space between two cells.']], b: [
        ['table', ['Tag', 'Meaning'], [['`<table>`', 'the whole table'], ['`<caption>`', 'title of the table'], ['`<tr>`', 'table row'], ['`<th>`', 'heading cell: bold, centred'], ['`<td>`', 'data cell']]],
        ['code', `<table border="1" cellpadding="6">
  <caption>Result</caption>
  <tr>
    <th>Name</th>
    <th colspan="2">Marks</th>
  </tr>
  <tr>
    <td>Asha</td>
    <td>65</td>
    <td>72</td>
  </tr>
  <tr>
    <td>Bikash</td>
    <td>58</td>
    <td>80</td>
  </tr>
</table>`, null, '“Marks” covers two columns, so the first row needs only two cells.'],
        ['h', 'Attributes'],
        ['table', ['Attribute', 'Stands on', 'Work'], [['`border`', 'table', 'thickness of the lines; 0 means none'], ['`cellpadding`', 'table', 'space inside the cells'], ['`cellspacing`', 'table', 'space between the cells'], ['`width`, `height`', 'table, cell', 'size in pixels or per cent'], ['`bgcolor`', 'table, row, cell', 'background colour'], ['`align`', 'table, row, cell', 'left, center, right'], ['`valign`', 'row, cell', 'top, middle, bottom'], ['`colspan`, `rowspan`', 'cell', 'join columns or rows']]],
        ['h', 'Joining cells'],
        ['fig', D(440, 140, 'A routine: Sunday covers two rows, Physics and English stand beside it, and Lunch covers two columns below them.', [['r', 60, 20, 100, 84, 'key', 1], ['t', 110, 66, 'Sunday', 'key'], ['r', 160, 20, 110, 42, 'ink'], ['t', 215, 46, 'Physics'], ['r', 270, 20, 110, 42, 'ink'], ['t', 325, 46, 'English'], ['r', 160, 62, 220, 42, 'example', 1], ['t', 270, 88, 'Lunch', 'example'], ['t', 110, 126, 'rowspan="2"', 'key'], ['t', 270, 126, 'colspan="2"', 'example']]), 'One tall cell and one wide cell.'],
        ['code', `<table border="1">
  <tr>
    <th rowspan="2">Sunday</th>
    <td>Physics</td>
    <td>English</td>
  </tr>
  <tr>
    <td colspan="2">Lunch</td>
  </tr>
</table>`, null, 'The second row has only one cell: Sunday already fills the first place, and Lunch fills the other two.'],
        ['steps', ['Draw the table on paper and count the columns: here 3.', 'Write one `<tr>` for each row.', 'In each row write only the cells that <b>begin</b> there.', 'Check: cells + extra columns + places filled from above = 3 in every row.']],
        ['mistake', 'Text between cells', 'All text must stand inside `<td>` or `<th>`. Text written directly in `<tr>` jumps out above the table.'],
        ['check', 6], ['check', 15], ['check', 20]] },
      { id: 'frames', h: 'Frames (old HTML)', d: 'One window, several pages.', k: [['Frameset', 'The old HTML tag that divides the browser window into parts.'], ['Frame', 'One part of the window, which shows its own page.']], b: [
        ['p', 'Before CSS, a menu that stayed in its place was made with frames. The tag `<frameset>` is written <b>in place of</b> `<body>`.'],
        ['code', `<html>
<head><title>Frames</title></head>
<frameset rows="20%,80%">
  <frame src="top.html" noresize>
  <frameset cols="30%,70%">
    <frame src="menu.html" name="menu">
    <frame src="main.html" name="main">
  </frameset>
</frameset>
</html>`, null, 'A top row of 20%. The bottom row is cut again into a menu and the main page.'],
        ['fig', D(440, 170, 'The window is divided into a top frame of 20 percent, and below it a menu frame of 30 percent and a main frame of 70 percent.', [['r', 90, 16, 260, 136, 'ink'], ['r', 90, 16, 260, 30, 'key', 1], ['t', 220, 36, 'top.html (20%)', 'key'], ['r', 90, 46, 78, 106, 'example', 1], ['t', 129, 96, 'menu', 'example'], ['t', 129, 116, '30%', 'example'], ['r', 168, 46, 182, 106, 'formula'], ['t', 259, 96, 'main', 'formula'], ['t', 259, 116, '70%', 'formula']]), 'What the code above draws.'],
        ['table', ['Attribute', 'Tag', 'Work'], [['`rows`, `cols`', '`<frameset>`', 'sizes in per cent, pixels, or * for the rest'], ['`src`', '`<frame>`', 'the page to show'], ['`name`', '`<frame>`', 'a name, so that links can open there'], ['`noresize`', '`<frame>`', 'the user cannot move the edge'], ['`scrolling`', '`<frame>`', 'yes, no or auto'], ['`frameborder`', '`<frame>`', '1 or 0']]],
        ['p', 'In menu.html, the link `<a href="unit2.html" target="main">` opens the page in the frame called main.'],
        ['h', 'Four equal parts'],
        ['code', `<frameset rows="50%,50%" cols="50%,50%">
  <frame src="a.html">
  <frame src="b.html">
  <frame src="c.html">
  <frame src="d.html">
</frameset>`, null, 'Two rows and two columns. The pages fill it from left to right, then the next row.'],
        ['p', '<b>Problems of frames:</b> one address for many pages, difficult to bookmark and print, bad on phones and for blind users. HTML5 removed them. To put one page inside another today, use `<iframe src="map.html" width="300" height="200"></iframe>` in the body.'],
        ['mistake', 'body and frameset together', 'In a frame page there is no `<body>`. If you write it before the frameset, the frames are not shown.'],
        ['check', 21]] },
      { id: 'forms', h: 'Forms', d: 'How a page asks you something.', k: [['Form', 'A part of a page that takes input from the user and sends it to the server.'], ['Form control', 'One part of a form that takes input, such as a text box or a button.']], b: [
        ['p', 'Login, search, booking a ticket: each is a form. The tag `<form>` holds the controls. When the user presses the submit button, the browser sends <b>name and value</b> of each control to the server.'],
        ['code', `<form action="save.php" method="post">
  Name: <input type="text" name="name"><br>
  Password: <input type="password" name="pw"><br>
  Stream:
  <input type="radio" name="stream" value="sc"> Science
  <input type="radio" name="stream" value="mg"> Management<br>
  Subjects:
  <input type="checkbox" name="c1"> Computer
  <input type="checkbox" name="c2"> Biology<br>
  Address:<br>
  <textarea rows="3" cols="30" name="address"></textarea><br>
  <input type="submit" value="Send">
  <input type="reset" value="Clear">
</form>`, null, 'A complete form with all the controls of your course.'],
        ['table', ['Control', 'Use'], [['`type="text"`', 'one line of text'], ['`type="password"`', 'letters are hidden'], ['`type="radio"`', 'choose <b>one</b>. All buttons need the same `name`'], ['`type="checkbox"`', 'choose <b>any number</b>'], ['`<textarea>`', 'many lines of text'], ['`type="submit"`, `type="reset"`', 'send, clear'], ['`type="button"`', 'a plain button for a script']]],
        ['h', 'Attributes of the form tag'],
        ['table', ['Point', '`method="get"`', '`method="post"`'], [['Data is', 'added to the address', 'sent inside the request'], ['Seen in the address bar?', 'yes', 'no'], ['Amount', 'small', 'large, also files'], ['Good for', 'searching', 'passwords, registration']]],
        ['p', '`action` is the address of the program that receives the data.'],
        ['h', 'Attributes of input'],
        ['table', ['Attribute', 'Work'], [['`name`', 'the name under which the value is sent'], ['`value`', 'first text of a box, text on a button, or what a chosen radio button sends'], ['`size`', 'width of the box in characters'], ['`maxlength`', 'most characters allowed'], ['`checked`', 'already chosen at the start (radio, checkbox)'], ['`readonly`', 'can be seen but not changed']]],
        ['mistake', 'Two radio buttons chosen together', 'This happens when their names are different. The same name makes them one group.'],
        ['mistake', 'post is not encryption', 'post only keeps the data out of the address bar. Safe sending needs <b>https</b>.'],
        ['check', 7], ['check', 13], ['check', 22]] },
      { id: 'registration', h: 'A registration form with all the controls', d: 'The usual long question: design a registration page.', k: [['Label', 'Text tied to a form control, so that clicking the text selects the control.'], ['Drop-down list', 'A control made with select and option that lets the user pick one item from a list.']], b: [
        ['p', 'Make a list on paper first: which facts do I need, and which control fits each?'],
        ['table', ['Fact', 'Best control', 'Why'], [['Name', 'text box', 'short free text'], ['Gender', 'radio buttons', 'one of a few'], ['Class, district', 'drop-down list', 'one of many'], ['Hobbies', 'checkboxes', 'any number'], ['Address', 'text area', 'several lines'], ['Birthday', 'date', 'no wrong form of writing']]],
        ['code', `<h2>Student registration</h2>
<form action="save.php" method="post">
  <label for="n">Name:</label>
  <input type="text" id="n" name="name" required><br>
  Password: <input type="password" name="pw"><br>
  Email: <input type="email" name="email"
                placeholder="you@example.com"><br>
  Date of birth: <input type="date" name="dob"><br>
  Gender:
  <input type="radio" name="g" value="m"> Male
  <input type="radio" name="g" value="f"> Female
  <input type="radio" name="g" value="o"> Other<br>
  Subjects:
  <input type="checkbox" name="s1"> Physics
  <input type="checkbox" name="s2"> Computer<br>
  Class:
  <select name="class">
    <option>11</option>
    <option>12</option>
  </select><br>
  Photo: <input type="file" name="photo"><br>
  Address:<br>
  <textarea name="address" rows="3" cols="30"></textarea><br>
  <input type="submit" value="Register">
  <input type="reset" value="Clear">
</form>`, null, 'All the controls of a typical registration page.'],
        ['h', 'New input types in HTML5'],
        ['table', ['Type or attribute', 'Work'], [['`email`, `url`', 'checks the form of the address'], ['`number`, `range`', 'a number, a slider; with `min` and `max`'], ['`date`, `time`', 'a small calendar or clock'], ['`color`, `file`', 'choose a colour, a file'], ['`required`', 'the form is not sent while the box is empty'], ['`placeholder`', 'a grey hint inside the box']]],
        ['p', '`<fieldset>` with `<legend>` draws a box with a title round a group of controls.'],
        ['tip', 'How to earn full marks', 'Write `<form>` with action and method, give every control a `name`, close `<textarea>` and `<select>`, and finish with submit and reset.'],
        ['mistake', 'Placeholder instead of a label', 'The grey hint disappears when you type. Write the name of the box outside it also.'],
        ['check', 11]] },
      { id: 'html5', h: 'HTML5: meaning, sound, video, drawing', d: 'No extra program needed to play a film.', k: [['HTML5', 'The present version of HTML, with tags for sound, video and drawing.'], ['Semantic tag', 'A tag whose name tells the meaning of its content, such as `<nav>`.'], ['Canvas', 'An area on which a script draws pixels.'], ['SVG', 'Scalable vector graphics: shapes written as tags, sharp at every size.']], b: [
        ['table', ['Point', 'HTML 4', 'HTML5'], [['Sound and video', 'an extra program (plug-in)', '`<audio>`, `<video>`'], ['Drawing', 'only pictures from files', '`<canvas>`, `<svg>`'], ['Parts of the page', '`<div>` for everything', '`<header>`, `<nav>`, `<article>` …'], ['Forms', 'text only, no checks', 'email, date, number, `required`'], ['Look of the page', '`<font>`, `bgcolor`, frames', 'removed; CSS does it'], ['First line', 'long DOCTYPE', '`<!DOCTYPE html>`']]],
        ['h', 'Sound and video'],
        ['code', `<audio controls>
  <source src="song.mp3" type="audio/mpeg">
  <source src="song.ogg" type="audio/ogg">
</audio>
<video width="320" poster="lab.jpg" controls>
  <source src="lab.mp4" type="video/mp4">
  <track src="lab.vtt" kind="subtitles" srclang="en">
  Your browser cannot play this video.
</video>
<embed src="notes.pdf" width="300" height="200">`, null, 'The browser plays the first source that it understands. The sentence is shown only by very old browsers.'],
        ['table', ['Tag or attribute', 'Work'], [['`<source>`', 'gives a file and its type; several are allowed'], ['`<track>`', 'gives subtitles from a .vtt file'], ['`<embed>`', 'shows another kind of file, such as a PDF'], ['`controls`', 'shows play, pause and volume'], ['`autoplay`', 'starts by itself; browsers often allow it only without sound'], ['`loop`, `muted`', 'again and again; without sound'], ['`poster`', 'picture before the video starts']]],
        ['mistake', '`autoplay="false"` still starts', 'For attributes like `controls`, `loop` and `autoplay`, being there means yes. To say no, leave the attribute out.'],
        ['h', 'Drawing: canvas and SVG'],
        ['code', `<svg width="120" height="80">
  <circle cx="60" cy="40" r="30" fill="orange"/>
  <rect x="5" y="5" width="20" height="10" fill="navy"/>
</svg>
<canvas id="c" width="200" height="100"></canvas>
<script>
  var p = document.getElementById("c").getContext("2d");
  p.fillStyle = "orange";
  p.fillRect(20, 20, 60, 40);
</script>`, null, 'The SVG shapes are tags: centre (cx, cy) and radius r. The canvas is an empty board until a script draws on it.'],
        ['table', ['Point', 'Canvas', 'SVG'], [['Made of', 'pixels', 'shapes'], ['Drawn by', 'a script', 'tags'], ['When enlarged', 'becomes unclear', 'stays sharp'], ['Good for', 'games, many moving things', 'logos, diagrams']]],
        ['p', 'The moving experiments on this site are drawn on a canvas. Its lesson diagrams are SVG.'],
        ['h', 'Semantic tags'],
        ['fig', D(440, 200, 'A page layout: header at the top, nav below it, main with section and article on the left, aside on the right, footer at the bottom.', [['r', 70, 14, 300, 28, 'key', 1], ['t', 220, 33, 'header', 'key'], ['r', 70, 46, 300, 26, 'example', 1], ['t', 220, 64, 'nav', 'example'], ['r', 70, 76, 210, 80, 'ink'], ['t', 100, 94, 'main'], ['r', 84, 102, 84, 44, 'formula', 1], ['t', 126, 129, 'section', 'formula'], ['r', 180, 102, 88, 44, 'formula', 1], ['t', 224, 129, 'article', 'formula'], ['r', 286, 76, 84, 80, 'ink'], ['t', 328, 121, 'aside'], ['r', 70, 160, 300, 28, 'key', 1], ['t', 220, 179, 'footer', 'key']]), 'The names tell the work of each part.'],
        ['table', ['Semantic tag', 'Meaning'], [['`<header>`', 'top part of a page or section: logo, title'], ['`<nav>`', 'a group of navigation links'], ['`<main>`', 'the main content of the page'], ['`<section>`', 'a part of the content on one theme'], ['`<article>`', 'a complete item that stands alone, such as a news story'], ['`<aside>`', 'side content, such as a box of related links'], ['`<footer>`', 'bottom part: contact, copyright']]],
        ['p', '<b>Uses:</b> a screen reader can jump straight to the main part for a blind user, a search engine sees what is important, and other programmers read the code easily. `<div>` and `<span>` are not semantic: they say nothing about the content.'],
        ['check', 8], ['check', 23]] },
      { id: 'publish', h: 'Publishing a site', d: 'From your folder to the whole world.', k: [['Publishing', 'Putting the files of a site on a web server so that others can open them.']], b: [
        ['p', 'A page in your folder can be opened only on your computer. To show it to others, three things are needed: a <b>domain name</b> (address), <b>web hosting</b> (space on a server) and <b>uploading</b> (copying the files there).'],
        ['steps', ['Make the pages and test all links and pictures on your own computer.', 'Call the first page index.html. The server shows it when only the domain is typed.', 'Choose and register a domain name. A .com.np name is free for people and organizations of Nepal.', 'Take hosting from a company, or use a free service for a small site.', 'Upload the folder with FTP or the file manager of the host.', 'Join the domain to the host by the DNS setting.', 'Open the site on a phone and on another computer, and repair what is broken.']],
        ['table', ['Point', 'Domain name', 'Web hosting'], [['Is', 'the address', 'the house: space on a server'], ['Example', 'mycollege.com.np', '1 GB of space, running all day'], ['Without it', 'people must type the IP address', 'there are no files to show']]],
        ['mistake', 'Works at home, broken online', 'On most servers Logo.PNG and logo.png are two different files. Use small letters and no spaces in all file names.']] }],
    quiz: [
      ['Which tag holds the part of the page that people see?', ['`<body>`', 'The content goes here.'], ['`<head>`', 'It holds facts about the page.'], ['`<title>`', 'It is the name on the tab.'], ['`<html>`', 'It holds head and body.']],
      ['In `<font color="red">`, the word color is', ['an attribute', 'It gives more detail.'], ['a tag', 'The tag is font.'], ['a value', 'The value is red.'], ['a comment', 'Comments are in <!-- -->.']],
      ['Which gives the largest heading?', ['`<h1>`', 'The smaller the number, the larger the heading.'], ['`<h6>`', 'This is the smallest.'], ['`<head>`', 'It is not a heading.'], ['`<big>`', 'It is one step larger text.']],
      ['To write x² on a page you use', ['`x<sup>2</sup>`', 'sup is for superscript.'], ['`x<sub>2</sub>`', 'This gives x₂.'], ['`x<b>2</b>`', 'This gives a bold 2.'], ['`x<br>2`', 'This breaks the line.']],
      ['The correct tag for a picture is', ['`<img src="a.jpg">`', 'src is the source.'], ['`<img href="a.jpg">`', 'href is for links.'], ['`<image source="a.jpg">`', 'There is no such tag.'], ['`<picture="a.jpg">`', 'This is not HTML.']],
      ['`<ol type="I">` numbers the list as', ['I, II, III', 'Capital Roman numbers.'], ['1, 2, 3', 'This is type="1".'], ['A, B, C', 'This is type="A".'], ['i, ii, iii', 'This is type="i".']],
      ['A cell that covers three columns needs', ['`colspan="3"`', 'col is for column.'], ['`rowspan="3"`', 'This covers three rows.'], ['`width="3"`', 'This is 3 pixels.'], ['`border="3"`', 'This is the thickness of the line.']],
      ['A student may choose only one answer. The best control is', ['radio button', 'One of a group.'], ['checkbox', 'This allows many.'], ['textarea', 'This is for long text.'], ['submit button', 'This sends the form.']],
      ['Which HTML5 tag adds subtitles to a video?', ['`<track>`', 'It is written inside the video tag.'], ['`<source>`', 'It gives the file.'], ['`<embed>`', 'It shows other kinds of files.'], ['`<canvas>`', 'It is for drawing.']],
      ["Where are `<meta>` tags written in an HTML page?", ["Inside `<head>`", "Meta tags give information about the page (character set, description) and are not shown on it."], ["Inside `<body>`", "The body holds what the page shows."], ["After `</html>`", "Nothing should come after the closing html tag."], ["Inside `<title>`", "The title holds only plain text."]],
      ['Which of these is a block element?', ['`<p>`', 'A paragraph starts on a new line and takes the width.'], ['`<a>`', 'A link stays in the line.'], ['`<span>`', 'span is the inline container.'], ['`<b>`', 'Bold text stays in the line.']],
      ['Which tag makes a drop-down list?', ['`<select>`', 'Its choices are option elements.'], ['`<list>`', 'There is no such tag.'], ['`<ul>`', 'It makes a bulleted list, not a control.'], ['`<input type="list">`', 'This is not an input type.']],
      ['Which link opens the mail program?', ['`<a href="mailto:a@b.com">`', 'The mailto scheme starts a new message.'], ['`<a href="email:a@b.com">`', 'email: is not a scheme.'], ['`<mail href="a@b.com">`', 'There is no mail tag.'], ['`<a src="a@b.com">`', 'Links use href, not src.']],
      ['Which attribute makes two radio buttons one group?', ['the same name', 'Only one of them can then be chosen.'], ['the same value', 'The value is what is sent.'], ['the same id', 'An id must be unique.'], ['the checked attribute', 'It only selects one at the start.']],
      ['The attribute that shows text when a picture cannot load is', ['alt', 'It is the alternative text.'], ['src', 'It gives the file.'], ['title bar', 'This is not an attribute of img.'], ['href', 'It belongs to links.']],
      ['Which tag is used for a table heading cell?', ['`<th>`', 'It is bold and centred by default.'], ['`<td>`', 'It is a data cell.'], ['`<tr>`', 'It is a row.'], ['`<thead-cell>`', 'There is no such tag.']],
      ['Which set has only empty tags?', ['`<br>`, `<hr>`, `<img>`', 'None of them has content or a closing tag.'], ['`<p>`, `<b>`, `<hr>`', 'p and b are container tags.'], ['`<ul>`, `<li>`, `<br>`', 'ul and li hold content.'], ['`<table>`, `<tr>`, `<img>`', 'table and tr hold content.']],
      ['`<body link="green" vlink="red">` shows a link that was already visited in', ['red', 'vlink is the visited link.'], ['green', 'This is a link not yet visited.'], ['blue', 'This is the usual colour when nothing is set.'], ['black', 'This is the usual colour of text.']],
      ['In `<ol start="5">` with `<li>`, `<li value="9">`, `<li>`, the last item has the number', ['10', 'After value 9 the counting goes on.'], ['7', 'This would be right without value="9".'], ['9', 'This is the second item.'], ['3', 'The list does not begin at 1.']],
      ['Which correctly nested code is right?', ['`<b><i>Exam</i></b>`', 'The tag opened last is closed first.'], ['`<b><i>Exam</b></i>`', 'The tags cross each other.'], ['`<b><i>Exam<b><i>`', 'The closing tags have no slash.'], ['`<b>Exam</i>`', 'The closing tag belongs to another element.']],
      ['A table row has one `<td rowspan="2">`. In the next row you write', ['one cell less', 'The long cell already fills one place there.'], ['one cell more', 'Then the row would stick out.'], ['no row at all', 'The row must still exist.'], ['the same cell again', 'It would push the others to the right.']],
      ['`<frameset cols="25%,75%">` divides the window into', ['two columns', 'cols gives the widths from left to right.'], ['two rows', 'This needs the rows attribute.'], ['four parts', 'Only two sizes are given.'], ['25 columns', 'The number is a width in per cent.']],
      ['Which form method should carry a password?', ['post', 'The data does not appear in the address bar.'], ['get', 'The data appears in the address and the history.'], ['link', 'This is not a form method.'], ['src', 'This is an attribute for files.']],
      ['A page has no `controls` in `<audio src="a.mp3">`. The visitor sees', ['nothing', 'Without controls no player is drawn.'], ['a play button', 'The controls attribute draws it.'], ['the name of the file', 'The browser does not print it.'], ['a picture', 'Audio has no picture.']]
    ],
    cards: [['Full form of HTML?', 'HyperText Markup Language'], ['Tag for a new line?', '`<br>`'], ['Tag for a table row?', '`<tr>`'], ['Attribute of a link?', '`href`'], ['Tag for a term in a definition list?', '`<dt>`'], ['Three types for `<ul>`?', 'disc, circle, square'], ["Where are meta tags written?", "Inside the head of the page."], ["Which tag replaces body in a frameset page?", "The frameset tag (old HTML, not in HTML5)"],
      ['mailto: does what?', 'Opens a new email to the address'], ['Block vs inline', 'Block starts a new line; inline stays in the line'],
      ['Three body attributes for link colours?', 'link (not visited), vlink (visited), alink (being clicked)'], ['How do you show < on a page?', 'Write the entity `&lt;`'], ['`<li value="7">` does what?', 'Gives this item the number 7; the next one is 8'], ['cellpadding and cellspacing?', 'Padding is inside the cell; spacing is between cells'], ['Difference between get and post?', 'get shows the data in the address; post does not'], ['Which attribute shows the player buttons of video?', 'controls']],
    exam: [
      { g: 'B', stem: '', parts: [['Write HTML code for a table of two students with Roll, Name and Marks. Give it the caption “Result”.', [['`<table border="1">` opened and closed', 1], ['`<caption>Result</caption>`', 1], ['Heading row with three `<th>`', 1], ['Two rows with `<tr>`', 1], ['Three `<td>` in each row', 1]], ['code', `<table border="1">
  <caption>Result</caption>
  <tr><th>Roll</th><th>Name</th><th>Marks</th></tr>
  <tr><td>1</td><td>Asha</td><td>72</td></tr>
  <tr><td>2</td><td>Bikash</td><td>65</td></tr>
</table>`, null]]] },
      { g: 'B', stem: '', parts: [['What is a tag? Differentiate between a tag and an attribute.', [['A word in < > that marks an element', 1], ['Attribute gives more detail, inside the opening tag', 1], ['Example: `<img>` and `src="a.jpg"`', 1]]], ['Write the code for a link to result.html and for a picture logo.png.', [['`<a href="result.html">Result</a>`', 1], ['`<img src="logo.png">`', 1]]]] },
      { g: 'C', stem: '', parts: [['What is HTML? Write its basic structure.', [['HyperText Markup Language, used to make web pages', 1], ['html, head with title, and body in correct order', 1]]], ['Write HTML code for a form with a text box, two radio buttons, two checkboxes, a text area and a submit button.', [['`<form>` opened and closed', 1], ['Text box with `type="text"`', 1], ['Two radio buttons with the same name', 1], ['Two checkboxes', 1], ['`<textarea>` with rows and columns', 1], ['Submit button', 1]], ['code', `<form action="save.php" method="post">
  Name: <input type="text" name="name"><br>
  <input type="radio" name="sex"> Female
  <input type="radio" name="sex"> Male<br>
  <input type="checkbox" name="m"> Music
  <input type="checkbox" name="s"> Sport<br>
  <textarea rows="3" cols="30"></textarea><br>
  <input type="submit" value="Send">
</form>`, null]]] },
      { g: 'B', stem: '', parts: [['Write HTML code to show the subjects Physics, Chemistry and Biology as an ordered list, and the fruits Apple, Mango and Banana as an unordered list.', [['An ordered list: `<ol>` with an `<li>` tag for each subject', 2], ['An unordered list: `<ul>` with an `<li>` tag for each fruit', 2], ['Each `<li>`, `<ol>` and `<ul>` has its closing tag', 1]], ['code', `<ol>
  <li>Physics</li>
  <li>Chemistry</li>
  <li>Biology</li>
</ol>
<ul>
  <li>Apple</li>
  <li>Mango</li>
  <li>Banana</li>
</ul>`, null]]] },
      { g: 'C', stem: '', parts: [['Design a registration form that uses a text box, password, radio buttons, checkboxes, a drop-down list, a text area and submit and reset buttons.', [['form element with action and method', 1], ['text box and password box', 1], ['radio buttons with the same name', 1], ['checkboxes', 1], ['select with option', 1], ['textarea with rows and cols', 1], ['submit and reset buttons', 1], ['label text and line breaks', 1]]]] },
      { g: 'B', stem: '', parts: [['What is the `<body>` tag? Explain any four of its attributes with an example.', [['It holds everything that is seen on the page', 1], ['`bgcolor`: colour of the background; `background`: picture behind the page', 1], ['`text`: colour of the letters', 1], ['`link`, `vlink` or `alink`: colour of links', 1], ['One correct example tag', 1]], ['code', `<body bgcolor="lightyellow" text="navy"
      link="green" vlink="red">`, null]]] },
      { g: 'B', stem: '', parts: [['What is a hyperlink? Explain its types with code.', [['Text or picture that opens another page or place when clicked; made with `<a href>`', 1], ['Internal link: another page of the same site', 1], ['External link: full address of another site', 1], ['Bookmark link: a place in the same page with `#` and an id', 1], ['Email link with `mailto:`', 1]], ['code', `<a href="result.html">Result</a>
<a href="https://moecdc.gov.np">CDC</a>
<a href="#top">Go up</a>
<a href="mailto:info@example.com">Write to us</a>`, null]]] },
      { g: 'B', stem: '', parts: [['What are frameset and frame? Write code to divide a window into four equal parts, each with its own page.', [['`<frameset>` divides the window and is written in place of `<body>`', 1], ['`<frame>` gives the page shown in one part, with `src`', 1], ['`rows="50%,50%"` and `cols="50%,50%"`', 1], ['Four `<frame>` tags with four pages', 1], ['`</frameset>` closed, or the note that HTML5 does not support frames', 1]], ['code', `<frameset rows="50%,50%" cols="50%,50%">
  <frame src="a.html">
  <frame src="b.html">
  <frame src="c.html">
  <frame src="d.html">
</frameset>`, null]]] },
      { g: 'B', stem: '', parts: [['How are sound and video put on an HTML5 page? Write the code and explain the attributes.', [['`<audio>` and `<video>` tags', 1], ['`src` or `<source>` gives the file and its type', 1], ['`controls` shows the play buttons', 1], ['`width`, `loop`, `autoplay`, `muted` or `poster` explained', 1], ['`<track>` for subtitles, or a correct code', 1]], ['code', `<audio src="song.mp3" controls></audio>
<video src="lab.mp4" width="320" controls>
  Your browser cannot play this video.
</video>`, null]]] },
      { g: 'B', stem: '', parts: [['Write the HTML code for a class routine in which “Lunch” covers two columns and “Sunday” covers two rows.', [['`<table>` with a border, opened and closed', 1], ['Rows made with `<tr>`', 1], ['`rowspan="2"` on the cell Sunday', 1], ['`colspan="2"` on the cell Lunch', 1], ['Right number of cells in every row', 1]], ['code', `<table border="1">
  <tr>
    <th rowspan="2">Sunday</th>
    <td>Physics</td>
    <td>English</td>
  </tr>
  <tr>
    <td colspan="2">Lunch</td>
  </tr>
</table>`, null]]] },
      { g: 'B', stem: '', parts: [['What are semantic tags? Give four examples and two uses.', [['Tags whose name tells the meaning of the content', 1], ['Two examples, such as `<header>` and `<nav>`', 1], ['Two more, such as `<article>` and `<footer>`', 1], ['Screen readers can guide blind users', 1], ['Search engines understand the page better', 1]]]] }],
    doubts: [
      ["What is the difference between a container tag and an empty tag?", "container tag empty tag paired unpaired closing tag br img hr", "A container tag has an opening and a closing tag; an empty tag has only one.", ["`<p>…</p>`, `<b>…</b>` and `<table>…</table>` are container (paired) tags: the content goes between them.", "`<br>`, `<hr>` and `<img>` are empty (unpaired) tags: they have no content and no closing tag.", "Forgetting the closing tag of a container tag can spoil the rest of the page."], "A container (paired) tag has an opening and a closing tag with content between them, such as `<p>…</p>`. An empty (unpaired) tag stands alone, such as `<br>` or `<img>`.", ["Is `<img>` a container tag or an empty tag?", "An empty tag"], "skeleton"],
      ['My picture is not shown. Why?', 'image dekhidaina html img src photo', 'Is the name exactly right?', ['Is the file in the same folder as the page?', 'Is the ending right: .jpg or .jpeg or .png?', 'On a server, capital and small letters matter.'], 'Almost always the path or the name in `src` is wrong. Put the picture beside the page and copy the name exactly.', ['What is shown in its place if you wrote alt?', 'The alt text.'], 'block-inline'],
      ['What is the difference between cellpadding and cellspacing?', 'cellpadding ra cellspacing farak table', 'Inside the cell, or between cells?', ['Padding: space between the text and the border.', 'Spacing: space between two cells.'], 'cellpadding is inside a cell. cellspacing is between the cells.', ['Text touches the border. Which one do you increase?', 'cellpadding.'], 'tables'],
      ['Are old tags like font still right in the exam?', 'font tag basefont html4 html5 purano exam ma', 'What does the CDC syllabus list?', ['The CDC syllabus lists FONT and BASEFONT.', 'HTML5 does not use them.', 'CSS does this work now.'], 'For the exam you must know them, because they are in the syllabus. On a real site use CSS.', ['Which CSS property sets the colour of text?', '`color`.'], 'text'],
      ['Why do I get a tick on two radio buttons?', 'radio button duita select bhayo name same', 'What joins them in one group?', ['Buttons in a group must have the same name.', 'Different names make different groups.'], 'Give both the same `name`, such as `name="stream"`.', ['Which control allows many ticks?', 'Checkbox.'], 'forms'],
      ['When do I use get and when post?', 'form ma get ra post kahile', 'Should the data be seen in the address bar?', ['get adds the data to the address.', 'post sends it in the body of the request.', 'Passwords must not be in the address.'], 'Use post for passwords or large data; get for searches.', ['Which shows data in the URL?', 'get.'], 'forms'],
      ['Why does my page show the tags themselves?', 'html page ma tag nai dekhincha browser notepad txt', 'What is the ending of the file?', ['The file may be saved as page.html.txt.', 'In Notepad choose “All files” and type page.html.', 'Open it in a browser, not in Notepad.'], 'The browser treats a .txt file as plain text. Save it with the ending .html and open it again.', ['Which program shows the finished page?', 'A web browser.'], 'skeleton'],
      ['Why do many spaces and new lines disappear in the browser?', 'html ma space enter dekhidaina line break', 'What does the browser do with ten spaces?', ['HTML joins many spaces and line ends into one space.', 'For a new line write `<br>` or a new `<p>`.', 'For exact spaces use `<pre>` or `&nbsp;`.'], 'The layout of your code is not the layout of the page. Only tags make new lines.', ['Which tag keeps the text as typed?', '`<pre>`.'], 'text']],
    lab: { h: 'Write a page and watch the browser draw it', p: 'Change the heading level and the list. What does the browser show for each tag?', v: [['h', 'Heading level (h1 to h6)', 1, 6, 1, 2, ''], ['l', 'List (bullets, numbers)', 0, 1, 1, 0, ''], ['n', 'List items', 1, 5, 1, 2, '']],
      out: v => { const x = COMP.markup(v); return [['Heading tag', '`<h' + v.h + '>`'], ['List tag', x.list], ['Items', String(v.n)], ['Lines of code', String(x.code.length)]]; }, say: v => COMP.markup(v).say },
    acts: [
      { t: 'web', h: 'Your first page', p: 'Type in the box. The page below changes while you type.', code: `<h1></h1>
<p></p>
`, sol: `<h1>Sunrise</h1>
<p>I study in <b>Class 11</b>.</p>
<ul>
  <li>Physics</li>
  <li>English</li>
</ul>`, tests: [['A large heading with some text', d => txt(d, 'h1').length > 1], ['A paragraph with some text', d => txt(d, 'p').length > 1], ['One word or more in bold', d => txt(d, 'b, strong').length > 0], ['A list with bullets and at least two items', d => d.querySelectorAll('ul > li').length >= 2]] },
      { t: 'web', h: 'A table of marks', p: 'Finish the table. Each row has two cells.', code: `<table border="1">
  <tr>
    <th>Name</th>
  </tr>

</table>`, sol: `<table border="1">
  <caption>Marks</caption>
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Asha</td><td>72</td></tr>
  <tr><td>Bikash</td><td>65</td></tr>
</table>`, tests: [['Two heading cells', d => d.querySelectorAll('th').length === 2], ['Two rows with data cells', d => [...d.querySelectorAll('tr')].filter(r => r.querySelectorAll('td').length === 2).length >= 2], ['A caption', d => txt(d, 'caption').length > 1]] },
      { t: 'web', h: 'Join the club: a form', p: 'Add the missing controls.', code: `<form>
  Name: <input type="text" name="name"><br>

</form>`, sol: `<form>
  Name: <input type="text" name="name"><br>
  <input type="radio" name="stream"> Science
  <input type="radio" name="stream"> Management<br>
  <input type="checkbox" name="news"> Send me news<br>
  <textarea rows="3" cols="25"></textarea><br>
  <input type="submit" value="Join">
</form>`, tests: [['Two radio buttons with the same name', d => { const r = [...d.querySelectorAll('input[type=radio]')]; return r.length >= 2 && r.every(x => x.name && x.name === r[0].name); }], ['A checkbox', has('input[type=checkbox]')], ['A text area', has('textarea')], ['A submit button', has('input[type=submit], button')]] },
      { t: 'match', h: 'Tag and work', p: 'Match each tag.', pairs: [['`<br>`', 'New line'], ['`<tr>`', 'Table row'], ['`<sup>`', 'Raised text'], ['`<dd>`', 'Meaning in a definition list'], ['`<pre>`', 'Keeps spaces as typed'], ['`<hr>`', 'Line across the page']] }]
  });

  U({
    sub, id: 'css', title: 'CSS', art: '🎨', code: 'CDC contents 6, cascading style sheets',
    out: 'Explain CSS and write inline, embedded and external styles.',
    why: 'Types of CSS carry 5 marks in the CDC model paper.',
    one: ['HTML is the bones. CSS is the clothes.', 'Inline: in the tag. Embedded: in the head. External: in its own file. The nearest one wins.'],
    frames: [[{ e: 1, m: 0, i: 0, f: 20 }, 'Only the external file: the text is blue'], [{ e: 1, m: 1, i: 0, f: 20 }, 'Embedded beats external: green'], [{ e: 1, m: 1, i: 1, f: 20 }, 'Inline beats both: red']],
    s: [
      { id: 'rule', h: 'What CSS is, and the parts of a rule', d: 'Who, what, how.', k: [['CSS', 'Cascading Style Sheets: the language that sets colour, size and place on web pages.'], ['Style sheet', 'A list of CSS rules.'], ['Selector', 'The part of a rule that says which elements get the style.'], ['Property', 'What is changed, such as color.'], ['Value', 'What the property is set to, such as red.'], ['Declaration', 'One property with its value, ended by a semicolon.']], b: [
        ['p', 'HTML says what each thing <b>is</b>: a heading, a paragraph, a list. CSS says how it <b>looks</b>: its colour, size, font, space and place. A page works without CSS, but it looks plain.'],
        ['p', '<b>Håkon Wium Lie</b> proposed CSS in 1994. CSS level 1 became a standard of the W3C (World Wide Web Consortium) in December 1996 and CSS level 2 in May 1998. The CSS of today, often called CSS3, is written in separate parts (modules), such as colours, fonts and backgrounds.'],
        ['h', 'Parts of a rule'],
        ['fig', D(320, 100, 'A CSS rule: selector h1, property color, value red', [['t', 60, 46, 'h1', 'key'], ['t', 100, 46, '{', 'ink'], ['t', 156, 46, 'color', 'example'], ['t', 190, 46, ':', 'ink'], ['t', 220, 46, 'red', 'mistake'], ['t', 252, 46, '; }', 'ink'], ['l', 46, 54, 74, 54, 'key'], ['t', 58, 74, 'selector', 'key'], ['l', 134, 54, 178, 54, 'example'], ['t', 152, 74, 'property', 'example'], ['l', 206, 54, 234, 54, 'mistake'], ['t', 226, 74, 'value', 'mistake']]), 'Property and value make one declaration. It ends with a semicolon.'],
        ['code', `h1 {
  color: navy;          /* one declaration */
  text-align: center;   /* another one */
}`, null, 'The part between { and } is the declaration block. It may hold many declarations.'],
        ['list', ['Between property and value there is a <b>colon</b>, never an equals sign.', 'After each declaration there is a <b>semicolon</b>.', 'Write the number and its unit together: `20px`, not `20 px`.', 'A comment is written `/* like this */`. The browser ignores it.']],
        ['h', 'Why we use CSS'],
        ['table', ['Advantages', 'Limits'], [['One rule can style many elements, and one file many pages', 'Browsers may show a new property differently, so pages must be tested'], ['The design is separate from the content, so both are easier to change', 'It cannot make decisions with data or save anything: it only styles'], ['Less code than `<font>` and `bgcolor` in every tag, so pages load faster', 'Many rules can clash, and finding the winner takes care'], ['The same page can be laid out for a phone, a laptop or paper', 'If an external file does not load, the page looks plain']]],
        ['mistake', 'HTML attribute or CSS property?', 'In HTML 4 you write `<body bgcolor="yellow">` with = and quotes. In CSS the same thing is `body { background-color: yellow; }`. Do not mix the two ways of writing.'],
        ['check', 0], ['check', 11], ['check', 17]] },
      { id: 'selectors', h: 'Selectors: choosing the elements', d: 'By name, by group, or by one single id.', k: [['Element (type) selector', 'A selector that is a tag name; it chooses every element with that tag.'], ['Class', 'A name given to many elements, so that they share a style. In CSS it begins with a dot.'], ['Id', 'A name for one single element of a page. In CSS it begins with #.'], ['Pseudo-class', 'A word after a colon that chooses an element in a certain state, such as a link under the pointer.']], b: [
        ['p', 'A teacher can call “everybody in Class 11”, “the football team”, or “roll number 7”. CSS has the same three calls: by <b>tag</b>, by <b>class</b> and by <b>id</b>.'],
        ['table', ['Selector', 'Chooses', 'In HTML'], [['`p`', 'all paragraphs', '`<p>`'], ['`.note`', 'every element of the class note', '`<p class="note">`'], ['`#top`', 'the one element with this id', '`<h1 id="top">`'], ['`*`', 'universal: every element', 'any tag'], ['`h1, h2`', 'group: all h1 and all h2', '`<h1>`, `<h2>`'], ['`div p`', 'descendant: each p inside a div', '`<div><p>`'], ['`p.note`', 'only paragraphs of the class note', '`<p class="note">`'], ['`a:hover`', 'pseudo-class: a link under the pointer', '`<a>`']]],
        ['code', `<style>
  p      { color: black; }
  .note  { color: green; }
  #first { color: red; }
</style>

<p id="first">Red: chosen by its id</p>
<p class="note">Green: chosen by its class</p>
<h3 class="note">Green too: the same class</h3>
<p>Black: chosen by its tag</p>`, null, 'The dot and the hash are written only in the CSS, never in the HTML.'],
        ['table', ['Point', 'Class', 'Id'], [['Sign in CSS', 'dot: `.note`', 'hash: `#first`'], ['How many elements', 'as many as you like', 'one in a page'], ['More than one name on an element', 'yes: `class="note big"`', 'no'], ['Used for', 'things that repeat: boxes, buttons', 'one special part, and as the place a link jumps to']]],
        ['h', 'div and span: boxes for styling'],
        ['p', '`<div>` is a block with no look of its own; `<span>` is the same inside a line. You give them a class and then style them.'],
        ['code', `<style>
  .box { border: 1px solid gray; padding: 10px; }
  .hot { color: red; }
</style>
<div class="box">
  Exam on <span class="hot">Sunday</span> at 7 a.m.
</div>`, null, 'The div draws a box round everything. The span colours one word.'],
        ['h', 'Links in four states'],
        ['code', `a:link    { color: blue; }     /* not visited */
a:visited { color: purple; }   /* visited */
a:hover   { color: red; }      /* pointer over it */
a:active  { color: orange; }   /* being clicked */`, null, 'Write them in this order: link, visited, hover, active. These do the work of link, vlink and alink in the old body tag.'],
        ['mistake', 'Space or comma?', '`h1, p` means h1 <b>and</b> p. `div p` means p <b>inside</b> div. One small comma changes which elements are styled.'],
        ['check', 1], ['check', 12], ['check', 13], ['check', 6]] },
      { id: 'three', h: 'Three ways to write CSS', d: 'The same colour, from three places.', k: [['Inline CSS', 'A style written in the style attribute of one tag.'], ['Embedded (internal) CSS', 'Rules written in `<style>` in the head of one page.'], ['External CSS', 'Rules written in a separate .css file that pages link to.']], b: [
        ['p', 'This is the part of the chapter that the CDC model paper asks for 5 marks. Learn for each type: where it is written, one example, one good point and one weak point.'],
        ['fig', D(440, 190, 'Inline CSS styles one tag, embedded CSS styles one page, and external CSS in the file style.css styles three pages.', [['r', 20, 44, 100, 84, 'ink'], ['r', 30, 76, 80, 14, 'mistake', 2], ['l', 30, 62, 105, 62, 'dim'], ['l', 30, 104, 105, 104, 'dim'], ['l', 30, 116, 90, 116, 'dim'], ['t', 70, 30, 'Inline', 'mistake'], ['t', 70, 152, 'one element'], ['r', 160, 44, 100, 84, 'ink'], ['r', 160, 44, 100, 22, 'example', 2], ['l', 170, 80, 250, 80, 'example'], ['l', 170, 96, 250, 96, 'example'], ['l', 170, 112, 236, 112, 'example'], ['t', 210, 30, 'Embedded', 'example'], ['t', 210, 152, 'one page'], ['r', 330, 38, 72, 26, 'key', 1], ['t', 366, 56, 'style.css', 'key'], ['a', 350, 64, 318, 90, 'key'], ['a', 366, 64, 366, 90, 'key'], ['a', 382, 64, 414, 90, 'key'], ['r', 300, 92, 34, 40, 'ink'], ['r', 349, 92, 34, 40, 'ink'], ['r', 398, 92, 34, 40, 'ink'], ['t', 366, 24, 'External', 'key'], ['t', 366, 152, 'many pages'], ['t', 220, 178, 'one change in style.css changes every page that links to it']]), 'How far each kind of CSS reaches.'],
        ['h', '1. Inline CSS'],
        ['code', `<p style="color: red; font-size: 20px;">Only this line is red.</p>
<p>This line is not changed.</p>`, null, 'There is no selector and no { }: the tag itself is the one that gets the style.'],
        ['h', '2. Embedded (internal) CSS'],
        ['code', `<!DOCTYPE html>
<html>
<head>
  <title>Embedded CSS</title>
  <style>
    p  { color: blue; }
    h2 { text-align: center; }
  </style>
</head>
<body>
  <h2>Notice</h2>
  <p>All paragraphs of this page are blue.</p>
</body>
</html>`, null, 'The rules stand in the style tag, inside the head.'],
        ['h', '3. External CSS'],
        ['code', `/* file 1: style.css  (only CSS, no HTML tags) */
p  { color: green; }
h2 { text-align: center; }`, null, 'Type it in Notepad and save it with the ending .css.'],
        ['code', `<!-- file 2: index.html, and the head of every other page -->
<head>
  <title>External CSS</title>
  <link rel="stylesheet" href="style.css">
</head>`, null, 'rel says what the file is; href says where it is. The link tag is an empty tag and goes in the head.'],
        ['table', ['Point', 'Inline', 'Embedded', 'External'], [['Written in', 'the `style` attribute of a tag', '`<style>` in the head', 'a separate .css file'], ['Joined by', 'nothing needed', 'nothing needed', '`<link>` in the head'], ['Works for', 'one element', 'one page', 'many pages'], ['Good points', 'quick for a test or one small change', 'no extra file; the whole page is styled in one place', 'one change restyles the whole site; the browser keeps the file, so later pages load faster'], ['Weak points', 'mixes design with content; must be repeated in every tag', 'must be copied to each page', 'an extra file to load; if the link is wrong, there is no style'], ['Best for', 'one exception', 'a single special page', 'a real website']]],
        ['worked', 'Choose the right type', 'Which type of CSS would you use for (i) a school site of 60 pages, (ii) one invitation page, (iii) one word in red?', [['(i) External', 'A new colour then needs one change, not 60.'], ['(ii) Embedded', 'There is only one page, so one file is enough.'], ['(iii) Inline, for example `<span style="color: red">`', 'Only one element is concerned.']]],
        ['tip', 'All three together', 'One page may use all three. The external file gives the general look, embedded rules change one page, and inline styles change one element. The section on the cascade tells you which one wins.'],
        ['check', 2], ['check', 3], ['check', 4], ['check', 9]] },
      { id: 'look', h: 'Colours, fonts, text and backgrounds', d: 'The properties you will write most often.', k: [['Hexadecimal colour', 'A colour written as # and six hexadecimal digits: two each for red, green and blue.'], ['Generic font family', 'A kind of font, such as serif or sans-serif, used when the named font is not on the device.']], b: [
        ['h', 'Three ways to write a colour'],
        ['table', ['Way', 'Example for red', 'How it works'], [['Name', '`red`', 'words such as red, navy, orange'], ['Hexadecimal', '`#FF0000` (short: `#F00`)', 'two digits each for red, green and blue, from 00 to FF'], ['rgb()', '`rgb(255, 0, 0)`', 'three numbers from 0 to 255']]],
        ['worked', 'From rgb to hexadecimal', 'Write `rgb(255, 165, 0)`, a shade of orange, as a hexadecimal colour.', [['255 = 15 × 16 + 15 = FF', 'Divide by 16, as in the number system chapter.'], ['165 = 10 × 16 + 5 = A5', 'A stands for 10.'], ['0 = 00', 'Always two digits.'], ['Colour = <b>#FFA500</b>', 'Red, green, blue in this order.']]],
        ['h', 'Units of size'],
        ['table', ['Unit', 'Meaning', 'Example'], [['`px`', 'pixel: a fixed size on the screen', '`font-size: 16px`'], ['`%`', 'part of the size of the parent box', '`width: 50%`'], ['`em`', 'times the font size of the element: 2em is double', '`margin: 1em`'], ['`pt`', 'point, used for paper: 72 pt = 1 inch', '`font-size: 12pt`']]],
        ['h', 'Text and font properties'],
        ['table', ['Property', 'Work', 'Usual values'], [['`color`', 'colour of the letters', '`navy`, `#333333`'], ['`font-family`', 'name of the font, with a spare one', '`Arial, sans-serif`'], ['`font-size`', 'size of the letters', '`18px`, `1.2em`'], ['`font-weight`', 'thickness', '`normal`, `bold`'], ['`font-style`', 'slope', '`normal`, `italic`'], ['`text-align`', 'position in the line', '`left`, `right`, `center`, `justify`'], ['`text-decoration`', 'line on the text', '`none`, `underline`, `line-through`'], ['`text-transform`', 'capital or small letters', '`uppercase`, `lowercase`, `capitalize`'], ['`line-height`', 'distance between lines', '`1.5`'], ['`text-indent`', 'space before the first line', '`30px`']]],
        ['h', 'Background and list properties'],
        ['table', ['Property', 'Example'], [['`background-color`', '`background-color: #FFEEAA;`'], ['`background-image`', '`background-image: url(sky.jpg);`'], ['`background-repeat`', '`background-repeat: no-repeat;` (or `repeat-x`, `repeat-y`)'], ['`list-style-type`', '`list-style-type: square;` (or `circle`, `upper-roman`, `none`)']]],
        ['code', `body { background-color: lightyellow; }
h1   { color: #800000; text-transform: uppercase; }
p    { font-family: Georgia, serif; font-size: 18px;
       text-align: justify; line-height: 1.5; }
a    { text-decoration: none; }
ul   { list-style-type: square; }`, null, 'Maroon headings in capitals, justified text, links without a line, square bullets.'],
        ['tip', 'From an HTML 4 tag to CSS', '`<font color="red" size="5" face="Arial">` becomes `color: red; font-size: 24px; font-family: Arial;`. `align="center"` becomes `text-align: center`. `bgcolor` becomes `background-color`.'],
        ['mistake', 'color, not font-color', 'There is no property called `font-color` or `text-color`. The colour of letters is simply `color`. It is spelt the American way, without u, and so is `center`.'],
        ['check', 7], ['check', 19]] },
      { id: 'box', h: 'The box model: border, padding and margin', d: 'The boxes round every element.', k: [['Box model', 'Every element is a box made of content, padding, border and margin, from the inside out.'], ['Padding', 'The space between the content and the border.'], ['Margin', 'The space outside the border, between this element and the next.']], b: [
        ['p', 'Think of a framed photo on a wall. The photo is the <b>content</b>, the white card round it is the <b>padding</b>, the wooden frame is the <b>border</b>, and the empty wall up to the next picture is the <b>margin</b>.'],
        ['fig', D(330, 160, 'CSS box model: margin outside, then border, then padding, and the content in the middle', [['r', 10, 10, 310, 140, 'ink'], ['t', 165, 26, 'margin', 'ink'], ['r', 40, 32, 250, 104, 'mistake'], ['t', 165, 48, 'border', 'mistake'], ['r', 70, 54, 190, 70, 'key'], ['t', 165, 70, 'padding', 'key'], ['r', 100, 78, 130, 38, 'formula', 1], ['t', 165, 102, 'content', 'formula']]), 'Margin is outside the border; padding is inside it.'],
        ['formula', 'Size of a box', '<div class="eq">width from border to border = content + 2 × padding + 2 × border</div><div class="eq">space taken on the page = that width + 2 × margin</div>'],
        ['worked', 'How wide is the box?', 'A box has `width: 200px; padding: 20px; border: 5px solid black; margin: 10px;`. Find its width from border to border and the width it takes on the page.', [['200 + 2 × 20 + 2 × 5', 'The width property is only the content. Add both sides.'], ['= <b>250px</b>', 'From border to border.'], ['250 + 2 × 10 = <b>270px</b>', 'With the margin on the left and the right.']]],
        ['h', 'Border'],
        ['p', 'A border needs a width, a <b>style</b> and a colour: `border: 2px solid red;`. Without a style nothing is drawn. Styles: `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`. One side alone: `border-bottom: 1px dashed gray;`.'],
        ['h', 'One, two or four values'],
        ['table', ['You write', 'It means'], [['`margin: 10px;`', '10px on all four sides'], ['`margin: 10px 20px;`', 'top and bottom 10px; left and right 20px'], ['`margin: 5px 10px 15px 20px;`', 'top 5, right 10, bottom 15, left 20: clockwise from the top'], ['`margin-left: 30px;`', 'the left side only'], ['`margin: 0 auto;`', 'puts a box that has a width in the centre']]],
        ['p', 'Padding is written in the same ways, except that it has no `auto`.'],
        ['mistake', 'Margin or padding', 'Padding is space between the content and the border (it takes the background colour). Margin is space outside the border, between elements, and it is always see-through.'],
        ['check', 5], ['check', 14], ['check', 15], ['check', 10]] },
      { id: 'cascade', h: 'The cascade: which rule wins?', d: 'Three rules, one paragraph, and only one colour.', k: [['Cascade', 'The order that decides which rule wins when several fit.'], ['Specificity', 'The strength of a selector: id is stronger than class, and class is stronger than a tag name.'], ['Inheritance', 'The passing of some properties, such as color and font, from an element to the elements inside it.']], b: [
        ['p', 'A paragraph may be reached by an external rule, an embedded rule and an inline style at the same time. If they set <b>different</b> properties, all of them work together. If they set the <b>same</b> property, one must win.'],
        ['steps', ['An <b>inline</b> style beats rules in `<style>` and in .css files.', 'Otherwise the <b>stronger selector</b> wins: id, then class, then tag name.', 'If the selectors are equally strong, the rule that is read <b>last</b> wins.', 'If no rule fits, the element takes (inherits) the value of its parent, or the browser’s own style.']],
        ['key', 'Which one wins: embedded or external?', 'Neither is stronger by itself. With equal selectors the one read <b>later</b> in the head wins. The `<style>` tag usually stands below `<link>`, so many books simply write the order inline, embedded, external. In the exam give this order and add “if the style tag comes after the link”.'],
        ['worked', 'Follow the colours', 'style.css says `p { color: green; }`. Below the link the page has `<style> p { color: blue; } .hot { color: red; } </style>`. What colour is each line? (i) `<p>`; (ii) `<p class="hot">`; (iii) `<p class="hot" style="color: orange;">`', [['(i) <b>blue</b>', 'Both selectors are p, so the later one, embedded, wins.'], ['(ii) <b>red</b>', 'A class is stronger than a tag name.'], ['(iii) <b>orange</b>', 'Inline beats them all.']]],
        ['h', 'Inheritance'],
        ['p', 'Properties of text pass down: if you write `body { color: navy; font-family: Arial; }`, the paragraphs and lists inside become navy and Arial too. Properties of the box, such as `border`, `margin` and `padding`, do not pass down; otherwise every word would get its own frame.'],
        ['key', 'Extra (beyond the CDC outcomes): !important', 'A declaration ending in `!important`, as in `color: red !important;`, beats even a normal inline style. Good designers seldom use it, because it makes later changes hard.'],
        ['check', 8], ['check', 16]] },
      { id: 'page', h: 'A full page with CSS, and finding mistakes', d: 'Put everything together, as in the exam.', k: [['Style attribute', 'The HTML attribute that holds inline CSS.']], b: [
        ['p', 'A usual practical and exam question is: “Write a page that uses inline, embedded and external CSS.” Here is one full answer in two files.'],
        ['code', `/* style.css */
body { background-color: #F5F5DC; font-family: Arial, sans-serif; }
h1   { color: navy; text-align: center; }`, null, 'File 1: the look of the whole site.'],
        ['code', `<!DOCTYPE html>
<html>
<head>
  <title>Science club</title>
  <link rel="stylesheet" href="style.css">
  <style>
    .card { border: 2px solid teal; padding: 12px; margin: 10px; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid gray; padding: 6px; }
  </style>
</head>
<body>
  <h1>Science club</h1>
  <div class="card">
    <p style="color: red;">Meeting today at 3 p.m.</p>
    <table>
      <tr><th>Day</th><th>Work</th></tr>
      <tr><td>Sunday</td><td>Robot</td></tr>
    </table>
  </div>
</body>
</html>`, null, 'File 2: link for external, style for embedded, and the style attribute for inline.'],
        ['fig', D(420, 230, 'The page in a browser: a navy centred heading, a teal box with a red line and a small table inside.', [['r', 10, 10, 400, 210, 'ink'], ['t', 210, 42, 'Science club', 'key'], ['r', 34, 60, 352, 144, 'formula'], ['t', 52, 90, 'Meeting today at 3 p.m.', 'mistake', 'start'], ['r', 52, 112, 90, 34, 'dim'], ['r', 142, 112, 90, 34, 'dim'], ['r', 52, 146, 90, 34, 'dim'], ['r', 142, 146, 90, 34, 'dim'], ['t', 97, 134, 'Day'], ['t', 187, 134, 'Work'], ['t', 97, 168, 'Sunday'], ['t', 187, 168, 'Robot'], ['t', 312, 134, 'border', 'formula'], ['t', 312, 154, 'and padding', 'formula'], ['t', 312, 174, 'from .card', 'formula']]), 'What the browser shows (drawn by hand).'],
        ['p', '`border-collapse: collapse` joins the two lines between neighbouring cells into one.'],
        ['h', 'Find the mistake'],
        ['table', ['Wrong', 'Right', 'Reason'], [['`h1 { color = red; }`', '`h1 { color: red; }`', 'colon, not equals sign'], ['`p { font-size: 20 px; }`', '`p { font-size: 20px; }`', 'no space before the unit'], ['`.big p { … }` for `<p class="big">`', '`p.big { … }`', 'a space means “inside”'], ['`<link src="style.css">`', '`<link rel="stylesheet" href="style.css">`', 'link needs rel and href'], ['`<style="color: red">`', '`<p style="color: red">`', 'style is an attribute here and needs a tag'], ['`h1 { color: red`', '`h1 { color: red; }`', 'the closing brace is missing, so the next rule is lost']]],
        ['steps', ['<b>In the exam:</b> read which type is asked and write its place first: tag, head or file.', 'Write the selector, then { }.', 'Put property, colon, value, semicolon on each line.', 'For external CSS show <b>both</b> files and the `<link>` tag.']],
        ['check', 18]] }],
    quiz: [
      ['In `h1 { color: red; }`, h1 is the', ['selector', 'It says which element gets the style.'], ['property', 'The property is color.'], ['value', 'The value is red.'], ['class', 'A class begins with a dot.']],
      ['Which selector is for a class named note?', ['`.note`', 'A dot for a class.'], ['`#note`', 'This is for an id.'], ['`note`', 'This looks for a tag called note.'], ['`<note>`', 'Selectors have no angle brackets.']],
      ['A style inside the `style` attribute of a tag is', ['inline CSS', 'It works for this one element.'], ['embedded CSS', 'This is in the head.'], ['external CSS', 'This is in a file.'], ['not allowed', 'It is allowed.']],
      ['A college site has 200 pages. Which CSS is best?', ['External', 'One file changes all pages.'], ['Inline', 'You must change thousands of tags.'], ['Embedded', 'You must change 200 pages.'], ['No CSS', 'Then each page looks plain.']],
      ['Which tag joins an external style sheet?', ['`<link>`', '`<link rel="stylesheet" href="style.css">`'], ['`<style>`', 'This is for embedded CSS.'], ['`<a>`', 'This makes a link to click.'], ['`<css>`', 'There is no such tag.']],
      ['Which is the outermost part of the CSS box model?', ['margin', 'It lies outside the border.'], ['border', 'The border is inside the margin.'], ['padding', 'Padding is inside the border.'], ['content', 'Content is the centre.']],
      ['Which selector styles all elements of a page?', ['*', 'It is the universal selector.'], ['#', '# begins an id selector.'], ['.', 'A dot begins a class selector.'], ['all', 'There is no element called all.']],
      ['Which property removes the underline of a link?', ['text-decoration: none', 'It sets no line.'], ['font-style: none', 'It controls italic.'], ['border: none', 'It controls the border.'], ['list-style: none', 'It controls list bullets.']],
      ['An id selector begins with', ['#', 'For example #top.'], ['.', 'A dot is for a class.'], ['*', 'It is the universal selector.'], ['@', 'It is used for at-rules.']],
      ['CSS written in the style attribute of a tag is', ['inline CSS', 'It affects that element only.'], ['internal CSS', 'That is in a style element in the head.'], ['external CSS', 'That is a separate file.'], ['imported CSS', 'That is brought in from another file.']],
      ['The space between the content and the border is', ['padding', 'It is inside the border.'], ['margin', 'It is outside the border.'], ['outline', 'It is drawn outside the border.'], ['width', 'It is the size of the content.']],
      ['CSS was first proposed in 1994 by', ['Håkon Wium Lie', 'He worked at CERN, where the web was made.'], ['Tim Berners-Lee', 'He made the web and HTML.'], ['Bill Gates', 'He was a founder of Microsoft.'], ['Dennis Ritchie', 'He made the C language.']],
      ['In `h1, p { color: blue; }` the comma means', ['both h1 and p get the style', 'This is a group selector.'], ['only a p inside an h1', 'A space, not a comma, means inside.'], ['h1 first and p on the next page', 'A rule has no order of pages.'], ['an error in the rule', 'A comma between selectors is correct.']],
      ['`div p { color: red; }` colours', ['every p that is inside a div', 'A space makes a descendant selector.'], ['every div and every p', 'That needs a comma: div, p.'], ['only the div', 'The last word is the element that gets the style.'], ['a tag called divp', 'There is no such tag.']],
      ['A box has width 100px, padding 10px and border 5px on every side. How wide is it from border to border?', ['130px', '100 + 2 × 10 + 2 × 5 = 130.'], ['115px', 'Both the left and the right side must be added.'], ['100px', 'The width property is only the content.'], ['110px', 'This counts neither the second padding nor the border.']],
      ['What does `margin: 10px 20px;` mean?', ['10px above and below, 20px left and right', 'Two values: first vertical, then horizontal.'], ['10px left and right, 20px above and below', 'The vertical value comes first.'], ['10px outside and 20px inside', 'Inside space is padding.'], ['10px for the first element and 20px for the next', 'The rule is the same for each element it selects.']],
      ['`#note { color: red; }` and `p { color: blue; }` both fit one paragraph. It becomes', ['red', 'An id is a stronger selector than a tag name.'], ['blue', 'A tag name is the weakest of the two.'], ['purple', 'Rules are not mixed: one wins.'], ['black', 'Black is used only when no rule fits.']],
      ['Which is a comment in a CSS file?', ['`/* note */`', 'It may cover several lines.'], ['`<!-- note -->`', 'This is an HTML comment.'], ['`// note`', 'CSS has no comment of this kind.'], ['`# note`', 'The hash begins an id selector.']],
      ['What is wrong in `<p style="color: red, font-size: 20px">`?', ['A comma is used in place of a semicolon', 'Declarations are separated by semicolons.'], ['The style attribute is not allowed in p', 'Nearly every tag may have it.'], ['Colour names must be in capitals', 'Small letters are normal.'], ['px is not a unit', 'px is the common unit for screens.']],
      ['The code `#FF0000` is the colour', ['red', 'FF is full red; green and blue are 00.'], ['green', 'Full green is #00FF00.'], ['blue', 'Full blue is #0000FF.'], ['white', 'White is #FFFFFF.']]],
    cards: [['Full form of CSS?', 'Cascading Style Sheets'], ['Sign for an id in CSS?', '#'], ['Property for the colour of letters?', '`color`'], ['Where is embedded CSS written?', 'In `<style>` inside the head'], ['Which CSS wins over the others?', 'Inline'],
      ['Box model order (inside out)', 'content, padding, border, margin'],
      ['Who proposed CSS, and when?', 'Håkon Wium Lie, 1994 (CSS1 became a standard in 1996)'], ['Total width of a box?', 'content + 2 × padding + 2 × border (+ 2 × margin for the space it takes)'], ['Order of four values in margin or padding?', 'top, right, bottom, left (clockwise)'], ['Strength of selectors, weak to strong?', 'tag, class, id, inline style'], ['Comment in CSS?', '`/* … */`']],
    exam: [
      { g: 'B', stem: '', parts: [['Define different types of CSS.', [['CSS sets the look of web pages', 1], ['Inline: in the style attribute of a tag, with an example', 1], ['Embedded: in `<style>` in the head, with an example', 1], ['External: in a .css file joined by `<link>`, with an example', 1], ['Use: one element, one page, many pages', 1]]]] },
      { g: 'B', stem: '', parts: [['Write embedded CSS that makes all h1 headings blue and centred, and all paragraphs 18px in size.', [['`<style>` in the head', 1], ['`h1 { color: blue; text-align: center; }`', 2], ['`p { font-size: 18px; }`', 1]], ['code', `<head>
<style>
  h1 { color: blue; text-align: center; }
  p  { font-size: 18px; }
</style>
</head>`, null]], ['Write one advantage of CSS.', [['One change works in many places', 1]]]] },
      { g: 'B', stem: '', parts: [["Differentiate between an id selector and a class selector with an example of each.", [["An id selector (#top) styles one unique element", 1], ["A class selector (.note) can style many elements", 1], ["Example: #top { color: red; } and .note { font-size: 14px; }", 1]]], ["Write inline CSS that makes one paragraph green.", [["`<p style=\"color: green;\">Text</p>`", 1]]], ["What is the use of the margin property?", [["It sets the space outside an element’s border, separating it from other elements", 1]]]] },
      { g: 'B', stem: '', parts: [['Explain the CSS box model with a diagram.', [['Content in the centre', 1], ['Padding between content and border', 1], ['Border round the padding', 1], ['Margin outside the border', 1], ['Labelled diagram', 1]]]] },
      { g: 'B', stem: '', parts: [['What is CSS? Write any two advantages of it.', [['Cascading Style Sheets: the language that sets the look of web pages', 1], ['One rule or file can style many elements or pages', 1], ['The design is separate from the content; less code', 1]]], ['Explain the parts of a CSS rule with an example.', [['Selector: which element; property: what is changed; value: what it is set to', 1], ['Example: `h1 { color: red; }` with the parts named', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between inline, embedded and external CSS.', [['Place: style attribute, `<style>` in the head, separate .css file', 1], ['Reach: one element, one page, many pages', 1], ['Easy to change: hard, easier, easiest', 1]]], ['Which one wins when all three set the colour of the same paragraph? Give the reason.', [['Inline wins', 1], ['It is written in the element itself, so it is stronger than rules with selectors', 1]]]] },
      { g: 'B', stem: 'A box has `width: 300px; padding: 15px; border: 2px solid black; margin: 20px;`.', parts: [['Find the width from border to border and the total width it takes on the page.', [['300 + 2 × 15 + 2 × 2', 1], ['= 334px from border to border', 1], ['334 + 2 × 20 = 374px on the page', 1]]], ['Differentiate between margin and padding.', [['Padding is inside the border and takes the background colour', 1], ['Margin is outside the border, between elements', 1]]]] },
      { g: 'C', stem: '', parts: [['What are selectors in CSS? Explain element, class and id selectors with examples.', [['A selector says which elements get the style', 1], ['Element: `p { … }` for all paragraphs', 1], ['Class: `.note { … }` for many elements with that class', 1], ['Id: `#top { … }` for one element', 1]]], ['Write an HTML page with an external style sheet that gives a light yellow background, a centred blue heading and paragraphs in 18px Arial. Show both files.', [['`<link rel="stylesheet" href="style.css">` in the head', 1], ['body rule with background-color', 1], ['h1 rule with color and text-align', 1], ['p rule with font-size and font-family', 1]], ['code', `/* style.css */
body { background-color: lightyellow; }
h1   { color: blue; text-align: center; }
p    { font-size: 18px; font-family: Arial; }

<!-- index.html -->
<!DOCTYPE html>
<html>
<head>
  <title>My page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Welcome</h1>
  <p>This page uses external CSS.</p>
</body>
</html>`, null]]] }
    ],
    doubts: [
      ['What is the difference between class and id?', 'class ra id farak css', 'How many elements may share it?', ['Class: many elements. Dot in CSS.', 'Id: only one element in a page. # in CSS.'], 'A class is like a uniform: many wear it. An id is like a roll number: only one has it.', ['Which sign is for a class?', 'A dot.'], 'rule'],
      ['My external CSS does nothing. What is wrong?', 'external css kaam gardaina link style', 'Did the browser find the file?', ['Is `rel="stylesheet"` written?', 'Is the file name right and in the same folder?', 'Is a brace or semicolon missing?', 'Did you reload the page?'], 'Check the link tag, the file name, and the braces, in this order.', ['Where does the link tag go?', 'In the head.'], 'three'],
      ['Why is it called cascading?', 'cascading kina bhanincha css', 'What happens when two rules meet?', ['Several rules can fit one element.', 'They fall in order, like water in steps.', 'The nearest or last one wins.'], 'Rules from many places flow together, and a fixed order decides which one is used.', ['Inline says red, external says green. Which colour?', 'Red.'], 'cascade'],
      ['My style is not applied. Why?', 'css le kaam garena', 'Is the selector correct, and which rule is read last?', ['Check the spelling of the selector and the dot or hash.', 'Check that the file is linked.', 'A later or inline rule may override it.'], 'Usually a wrong selector, a missing link, or another rule winning in the cascade.', ['Which wins: inline or external?', 'Inline.'], 'cascade'],
      ['Is embedded CSS always stronger than external CSS?', 'embedded internal external css kun baliyo hunchha order link style', 'Which one does the browser read last?', ['With equal selectors, the rule read last wins.', 'The style tag usually stands after the link tag, so embedded usually wins.', 'If the link is written after the style tag, the external rule wins.'], 'No. They are equally strong. The later one in the head wins, and that is usually the embedded one.', ['The link tag comes after the style tag, and both have a rule for p. Which wins?', 'The external file.'], 'cascade'],
      ['Why is my box wider than the width I wrote?', 'css width padding border box thulo kina', 'What does the width property measure?', ['Width is only the content.', 'Padding and border are added on both sides.', '200 + 2 × 20 + 2 × 5 = 250.'], 'Because padding and border are added to the width. Subtract them if you need an exact total.', ['Width 100px, padding 5px, border 1px. Total from border to border?', '112px.'], 'box']],
    lab: { h: 'Which style wins?', p: 'Switch the three kinds of CSS on and off. Which one decides the colour when all three are there?', v: [['e', 'External file style.css (off, on)', 0, 1, 1, 1, ''], ['m', 'Embedded style in the head (off, on)', 0, 1, 1, 0, ''], ['i', 'Inline style in the tag (off, on)', 0, 1, 1, 0, ''], ['f', 'font-size in style.css', 12, 32, 4, 16, 'px']],
      out: v => { const x = COMP.css(v); return [['Colour comes from', x.from], ['Colour', x.col], ['Font size', x.size], ['Winning rule', x.rule]]; }, say: v => COMP.css(v).say },
    acts: [
      { t: 'web', h: 'Dress the page', p: 'Write rules between the style tags.', code: `<style>
  h1 { }

</style>
<h1>Science day</h1>
<p class="note">Come to the hall at 10.</p>`, sol: `<style>
  h1 { color: navy; text-align: center; }
  .note { border: 2px solid orange; }
  body { background-color: lightyellow; }
</style>
<h1>Science day</h1>
<p class="note">Come to the hall at 10.</p>`, tests: [['The heading has a colour', (d, s, c) => c('h1', 'color')], ['The heading is in the centre', (d, s, c) => c('h1', 'text-align') === 'center'], ['The class note has a border', (d, s, c) => c('.note', 'border-top-style') && c('.note', 'border-top-style') !== 'none'], ['The page has a background colour', (d, s, c) => c('body', 'background-color')]] },
      { t: 'web', h: 'Who wins?', p: 'Make the second paragraph green with inline CSS. Leave the rule for p as it is.', code: `<style>
  p { color: blue; }
</style>
<p>First</p>
<p>Second</p>`, sol: `<style>
  p { color: blue; }
</style>
<p>First</p>
<p style="color: green">Second</p>`, tests: [['The rule for p still says blue', (d, s, c) => c('p', 'color') === 'blue'], ['The second paragraph has its own green', d => { const p = d.querySelectorAll('p')[1]; return p && p.style.color === 'green'; }], ['The first paragraph has no inline style', d => !d.querySelectorAll('p')[0].hasAttribute('style')]], why: 'Inline is nearest to the element, so it wins.' },
      { t: 'sort', h: 'Which type is it?', p: 'Where is the style written?', bins: ['Inline', 'Embedded', 'External'], items: [['`<p style="color:red">`', 0, 'Inside a tag.'], ['`<link rel="stylesheet" href="a.css">`', 2, 'A separate file.'], ['`<style> p { color: red; } </style>`', 1, 'In the head of the page.'], ['One file for the whole site', 2, 'All pages link to it.'], ['Works for one element only', 0, 'The nearest style.'], ['Works for one page only', 1, 'Rules in the head.']] }]
  });

  U({
    sub, id: 'multimedia', title: 'Multimedia', art: '🎬', code: 'CDC contents 7',
    out: 'Explain multimedia, its components (text, graphics, audio, video, animation) and its applications.',
    why: 'Multimedia has 4 marks. In the CDC model paper the best format for photographs carries 1 mark, and the components carry 5 marks.',
    one: ['Five parts: text, graphics, audio, video, animation. Add interaction and it becomes interactive multimedia.', 'Everything becomes numbers: more samples and more bits give better quality and a larger file.'],
    frames: [[{ r: 6, b: 2 }, 'Few samples, few levels: a rough copy'], [{ r: 24, b: 3 }, 'More samples'], [{ r: 40, b: 6 }, 'Many samples and many levels: smooth']],
    s: [
      { id: 'parts', h: 'What multimedia is', d: 'More than one way of telling, in one place.', k: [['Multimedia', 'Text, graphics, audio, video and animation used together by a computer to give information.'], ['Interactive multimedia', 'Multimedia in which the user decides what comes next.'], ['Hypermedia', 'Multimedia whose parts are joined by links, as on the web.'], ['Multimedia system', 'The hardware and software that together make, store and play multimedia.']], b: [
        ['p', 'Read about a volcano, and you know a little. See its picture, hear its sound, watch it move, and you remember it. <b>Multi</b> means many and <b>media</b> means ways of carrying information. Multimedia puts several of them together.'],
        ['h', 'The five components'],
        ['table', ['Part', 'Work', 'File types'], [['Text', 'names, facts, instructions', '.txt, .docx'], ['Graphics', 'photos, drawings, diagrams', '.jpg, .png, .gif, .svg, .bmp'], ['Audio', 'speech, music, effects', '.mp3, .wav, .ogg'], ['Video', 'real moving pictures', '.mp4, .avi, .mkv'], ['Anima\u00ADtion', 'pictures made to move', '.gif, .swf (old Flash)']]],
        ['p', 'Many books add <b>interactivity</b> as a sixth: buttons, menus and touch with which the user controls the rest.'],
        ['fig', D(440, 230, 'Multimedia in the centre with five components around it: text, graphics, audio, video and animation.', [['c', 220, 118, 46, 'key', 1], ['t', 220, 123, 'multimedia', 'key'], ['r', 176, 18, 88, 32, 'ink'], ['t', 220, 39, 'text'], ['l', 220, 50, 220, 72, 'dim'], ['r', 332, 74, 92, 32, 'example'], ['t', 378, 95, 'graphics', 'example'], ['l', 265, 110, 332, 94, 'dim'], ['r', 290, 176, 88, 32, 'formula'], ['t', 334, 197, 'audio', 'formula'], ['l', 250, 153, 290, 180, 'dim'], ['r', 62, 176, 88, 32, 'mistake'], ['t', 106, 197, 'video', 'mistake'], ['l', 190, 153, 150, 180, 'dim'], ['r', 16, 74, 92, 32, 'tip'], ['t', 62, 95, 'animation'], ['l', 175, 110, 108, 94, 'dim']]), 'Draw this figure when a question asks for the components.'],
        ['h', 'Two types: linear and non-linear'],
        ['table', ['Linear multimedia', 'Non-linear multimedia'], [['Plays from start to end in a fixed order', 'The user chooses what to see next through links, menus or buttons'], ['The user cannot change the path, only play, pause or stop', 'Interactive'], ['A film, a slide show that runs by itself', 'A website, a game, an e-learning course'], ['Easy to make; same for everybody', 'Harder to make; each user goes at his or her own speed']]],
        ['h', 'Hardware and software'],
        ['table', ['Work', 'Hardware', 'Software'], [['Text', 'keyboard', 'Word, Writer'], ['Pictures', 'camera, scanner, drawing tablet', 'Photoshop, GIMP (photos); Illustrator, Inkscape (vector)'], ['Sound', 'microphone, sound card, speaker', 'Audacity'], ['Video', 'camera, webcam', 'Filmora, Premiere, OBS Studio'], ['Animation', 'fast processor and graphics card', 'Blender (3D), Adobe Animate (2D)'], ['Everything', 'much RAM, a large disk, a good monitor', 'PowerPoint and other authoring tools']]],
        ['h', 'Good and weak points'],
        ['table', ['Advantages', 'Disadvantages'], [['Easy to understand and remember, because it uses many senses', 'Large files need much space and a fast connection'], ['Holds attention', 'Costs money, time and skill to make'], ['Interactive: the user goes at his or her own speed', 'Needs suitable equipment and electricity'], ['Can be repeated and shared at any time', 'Too many effects hide the message']]],
        ['mistake', 'Any two things are multimedia?', 'A printed book has text and pictures, but in this subject multimedia means that a <b>computer</b> stores and shows the media together.'],
        ['check', 0], ['check', 11]] },
      { id: 'text', h: 'Text: the first component', d: 'Small, exact, and needed everywhere.', k: [['Hypertext', 'Text with links that open other text or pages.'], ['Font', 'A set of letters of one design, such as Arial or Preeti.']], b: [
        ['p', 'Text is made of letters, numbers and signs. It says exactly what a picture cannot: a name, a date, a formula. It also needs very little space: one page of plain text is about 2 KB, while one photo can be 2 MB.'],
        ['table', ['Kind of text', 'Meaning', 'Example'], [['Unformatted (plain)', 'only characters', 'a .txt file'], ['Formatted', 'with font, size, colour, bold', 'a .docx file'], ['Static text', 'only to be read', 'title of a slide'], ['Hypertext', 'can be clicked', 'a link on a web page']]],
        ['h', 'Fonts and Nepali text'],
        ['p', '<b>Serif</b> fonts (Times New Roman) have small strokes at the ends of the letters and are common in print. <b>Sans-serif</b> fonts (Arial) have none and are clear on screens. Nepali text should be typed in <b>Unicode</b>. With an old font such as Preeti the computer stores English letters that only look Nepali, so on a device without that font you see nonsense.'],
        ['list', ['<b>Rules for good text on a slide:</b> few words, large letters, one or two fonts.', 'Strong contrast: dark letters on a light ground, or light on dark.', 'No long paragraphs: use points.', 'Check the spelling.']],
        ['p', '<b>Uses:</b> titles, menus and buttons, labels on diagrams, subtitles for people who cannot hear, and explanation.'],
        ['check', 12]] },
      { id: 'graphics', h: 'Graphics: pictures as numbers', d: 'Come closer, and every photo is a wall of small squares.', k: [['Pixel', 'The smallest dot of a picture on a screen.'], ['Bitmap (raster)', 'A picture made of pixels.'], ['Vector', 'A picture made of shapes that are drawn from formulas.'], ['Resolution', 'The number of pixels in a picture or screen, such as 1920 × 1080.'], ['Colour depth', 'The number of bits used for the colour of one pixel.'], ['Compression', 'Making a file smaller. Lossy compression throws some detail away. Lossless keeps everything.']], b: [
        ['p', 'Graphics are all still pictures: photos, drawings, charts, maps and icons. A computer can keep a picture in two ways: as a table of coloured dots, or as a list of shapes to draw.'],
        ['fig', D(440, 180, 'A circle as a bitmap shows square steps when enlarged; the same circle as a vector stays smooth.', [['r', 60, 40, 20, 20, 'mistake', 1], ['r', 80, 40, 20, 20, 'mistake', 1], ['r', 100, 40, 20, 20, 'mistake', 1], ['r', 40, 60, 20, 20, 'mistake', 1], ['r', 60, 60, 20, 20, 'mistake', 1], ['r', 80, 60, 20, 20, 'mistake', 1], ['r', 100, 60, 20, 20, 'mistake', 1], ['r', 120, 60, 20, 20, 'mistake', 1], ['r', 40, 80, 20, 20, 'mistake', 1], ['r', 60, 80, 20, 20, 'mistake', 1], ['r', 80, 80, 20, 20, 'mistake', 1], ['r', 100, 80, 20, 20, 'mistake', 1], ['r', 120, 80, 20, 20, 'mistake', 1], ['r', 60, 100, 20, 20, 'mistake', 1], ['r', 80, 100, 20, 20, 'mistake', 1], ['r', 100, 100, 20, 20, 'mistake', 1], ['c', 320, 80, 46, 'key', 1], ['t', 90, 148, 'bitmap, enlarged', 'mistake'], ['t', 90, 168, 'blocks appear'], ['t', 320, 148, 'vector, enlarged', 'key'], ['t', 320, 168, 'stays sharp']]), 'The same circle, stored in two ways.'],
        ['table', ['Point', 'Bitmap (raster)', 'Vector'], [['Made of', 'pixels', 'lines, curves and shapes'], ['When enlarged', 'blocks appear', 'stays sharp'], ['File size', 'grows with the number of pixels', 'small for simple drawings'], ['Good for', 'photos', 'logos, letters, maps'], ['Made with', 'camera, scanner, GIMP, Photoshop', 'Inkscape, Illustrator, CorelDRAW'], ['Files', '.jpg, .png, .gif, .bmp', '.svg, .ai']]],
        ['h', 'File formats'],
        ['table', ['Format', 'Best for', 'Point'], [['JPEG', 'photographs', 'small file, lossy, no clear background'], ['PNG', 'logos, screenshots', 'lossless, clear background'], ['GIF', 'small animation', 'only 256 colours'], ['BMP', 'simple storing', 'usually no compression, very large'], ['SVG', 'logos and diagrams on the web', 'vector, written as text'], ['WebP', 'web pages', 'newer; smaller than JPEG and PNG']]],
        ['table', ['Point', 'Lossy compression', 'Lossless compression'], [['Detail', 'some is thrown away for ever', 'all comes back'], ['File', 'much smaller', 'a little smaller'], ['Used for', 'photos, music, video', 'text, programs, logos'], ['Examples', 'JPEG, MP3, MP4', 'PNG, GIF, ZIP']]],
        ['h', 'Colour depth and resolution'],
        ['table', ['Bits per pixel', 'Number of colours'], [['1', '2 (black and white)'], ['8', '2^8 = 256'], ['16', '2^{16} = 65,536'], ['24', '2^{24}, about 16.7 million (true colour)']]],
        ['p', '24 bits means 8 for red, 8 for green and 8 for blue: 256 × 256 × 256, about 16.7 million colours. Screens mix <b>light</b> in red, green and blue (<b>RGB</b>). Printers mix <b>ink</b> in cyan, magenta, yellow and black (<b>CMYK</b>).'],
        ['formula', 'Size of an image without compression', '<div class="eq">bytes = {width × height × bits per pixel//8}</div><p>Divide by 1024 for KB and again for MB.</p>'],
        ['worked', 'Size of a photo', 'A picture has 1024 × 768 pixels and 24 bits for each pixel. How large is it without compression?', [['1024 × 768 = 786432 pixels', 'Width × height.'], ['786432 × 24 ÷ 8 = 2359296 bytes', '8 bits make one byte.'], ['2359296 ÷ 1024 ÷ 1024 = <b>2.25 MB</b>', 'Divide by 1024 twice.']]],
        ['h', 'One image editing software: GIMP'],
        ['p', '<b>GIMP</b> is a free, open source image editor. <b>Photoshop</b> does the same kind of work as paid software. With GIMP you can crop and resize, change brightness, contrast and colour, paint, add text, select one part of a picture, remove a background, and use <b>layers</b> (clear sheets one above another, so that you can change one without harming the others).'],
        ['steps', ['Open the picture: File → Open.', 'Cut the edges with the crop tool.', 'Make it smaller: Image → Scale Image.', 'Correct light and colour in the Colours menu.', 'Add your name with the text tool; it comes as a new layer.', 'Save the work as .xcf to edit later. For use, choose File → Export As and pick JPEG or PNG.']],
        ['check', 2], ['check', 3], ['check', 13], ['check', 17], ['check', 7]] },
      { id: 'audio', h: 'Audio: sound as numbers', d: 'Measure a wave 44,100 times in one second.', k: [['Sampling', 'Measuring the height of a sound wave again and again to turn it into numbers.'], ['Sampling rate', 'How many times in one second the sound wave is measured.'], ['Bit depth', 'The number of bits used for each sample.'], ['Streaming', 'Playing sound or video while it is still arriving.']], b: [
        ['p', 'Audio is any sound: speech, music, or an effect such as a click. It gives feeling and helps people who cannot read the screen. A microphone gives a smooth (analog) wave. The computer measures its height again and again, and writes down numbers. This is <b>sampling</b>.'],
        ['fig', D(440, 170, 'A smooth sound wave with samples taken at equal times. Each sample is a bar whose height becomes a number.', [['l', 30, 80, 420, 80, 'dim'], ['p', 'M30 80C62 20 94 20 126 80C158 140 190 140 222 80C254 20 286 20 318 80C350 140 382 140 414 80', 'key'], ['l', 54, 80, 54, 46, 'mistake'], ['c', 54, 46, 4, 'mistake', 2], ['l', 78, 80, 78, 35, 'mistake'], ['c', 78, 35, 4, 'mistake', 2], ['l', 102, 80, 102, 46, 'mistake'], ['c', 102, 46, 4, 'mistake', 2], ['c', 126, 80, 4, 'mistake', 2], ['l', 150, 80, 150, 114, 'mistake'], ['c', 150, 114, 4, 'mistake', 2], ['l', 174, 80, 174, 125, 'mistake'], ['c', 174, 125, 4, 'mistake', 2], ['l', 198, 80, 198, 114, 'mistake'], ['c', 198, 114, 4, 'mistake', 2], ['c', 222, 80, 4, 'mistake', 2], ['l', 246, 80, 246, 46, 'mistake'], ['c', 246, 46, 4, 'mistake', 2], ['l', 270, 80, 270, 35, 'mistake'], ['c', 270, 35, 4, 'mistake', 2], ['l', 294, 80, 294, 46, 'mistake'], ['c', 294, 46, 4, 'mistake', 2], ['t', 360, 40, 'sound wave', 'key'], ['t', 100, 158, 'red dots: samples', 'mistake'], ['t', 380, 158, 'time →']]), 'More dots in a second and more exact heights give a truer copy.'],
        ['formula', 'Size of sound without compression', '<div class="eq">bytes = {samples in a second × bits × channels × seconds//8}</div>'],
        ['worked', 'One minute of CD music', 'CD quality: 44100 samples, 16 bits, 2 channels. Find the size of 60 s.', [['44100 × 16 × 2 × 60 = 84672000 bits', 'Multiply everything. Stereo has 2 channels, mono has 1.'], ['÷ 8 = 10584000 bytes', 'Bits to bytes.'], ['About <b>10 MB</b>', 'An MP3 of the same minute is about 1 MB.']]],
        ['try', 'Your turn', 'A phone records 8000 samples in a second, 8 bits, 1 channel, for 10 s.', [['Size in bytes', 80000, 'bytes', '8000 × 8 × 1 × 10 ÷ 8']]],
        ['h', 'Audio formats'],
        ['table', ['Format', 'Point'], [['WAV', 'usually not compressed: best quality, large file'], ['MP3', 'lossy, about one tenth of the size; plays everywhere'], ['AAC, OGG', 'lossy, newer than MP3'], ['FLAC', 'lossless compression'], ['MIDI', 'no recorded sound at all: only instructions']]],
        ['table', ['Point', 'Digital audio (WAV, MP3)', 'MIDI'], [['Stores', 'samples of a real sound', 'which note, how long, how loud, which instrument'], ['File size', 'large', 'very small'], ['Can hold speech?', 'yes', 'no'], ['Sounds the same everywhere?', 'yes', 'no, it depends on the device that plays it']]],
        ['p', '<b>Free software:</b> with <b>Audacity</b> you can record, cut, join, remove noise and mix sound.'],
        ['tip', 'Open “Try it”', 'Change the number of samples and levels, and see how the steps come near to the real wave.'],
        ['check', 4], ['check', 6], ['check', 9]] },
      { id: 'video', h: 'Video and animation', d: 'Still pictures, shown so fast that they live.', k: [['Frame', 'One still picture of a video or animation.'], ['Frame rate', 'The number of frames shown in one second (fps).'], ['Video', 'A row of real pictures taken by a camera and shown quickly, usually with sound.'], ['Animation', 'Pictures that are drawn or made by a computer and shown quickly so that they seem to move.'], ['Codec', 'A program that compresses and decompresses audio or video.']], b: [
        ['p', 'Your eye and brain keep a picture for a short moment (<b>persistence of vision</b>). With 24 or more pictures in one second you see smooth movement. Films use 24, television and online video 25 to 60 frames per second.'],
        ['h', 'Video'],
        ['table', ['Point', 'Analog video', 'Digital video'], [['Stored as', 'a changing signal on tape', 'numbers in a file'], ['Copies', 'get worse each time', 'are all the same'], ['Editing', 'hard', 'easy on a computer or phone']]],
        ['worked', 'Why video must be compressed', 'Find the size of one second of video: 1920 × 1080 pixels, 24 bits, 25 frames per second, no sound.', [['One frame = 1920 × 1080 × 24 ÷ 8 = 6220800 bytes', 'Like one photo.'], ['One second = 6220800 × 25 = 155520000 bytes', 'There are 25 frames.'], ['÷ 1024 ÷ 1024 ≈ <b>148 MB</b>', 'One minute would be almost 9 GB.'], ['So a <b>codec</b> is needed', 'It stores mostly what changes from one frame to the next.']]],
        ['p', '<b>Video formats:</b> MP4 (plays nearly everywhere), AVI (old, large), MKV (holds many sound tracks and subtitles), MOV (Apple), WebM (web).'],
        ['h', 'Animation'],
        ['table', ['Kind', 'How it is made', 'Example'], [['Traditional (cel)', 'every frame is drawn by hand', 'old cartoon films'], ['2D computer', 'flat drawings moved by a computer', 'web cartoons, moving titles'], ['3D computer', 'models with depth are built, moved and lit', 'modern cartoon films, games'], ['Stop motion', 'a real object is moved a little and photographed again and again', 'clay or puppet films']]],
        ['p', 'In computer animation the artist makes only the <b>key frames</b>, the main positions. The computer makes the frames between them. This is <b>tweening</b>.'],
        ['table', ['Point', 'Video', 'Animation'], [['Comes from', 'a camera', 'drawings made by people or a computer'], ['Shows', 'real events', 'also things that do not exist or cannot be seen'], ['Example', 'news report', 'cartoon, model of an atom'], ['Good for', 'proof, real people, live events', 'showing how something works inside']]],
        ['h', 'Record a video with OBS Studio'],
        ['p', '<b>OBS Studio</b> is free, open source software for recording and live streaming.'],
        ['steps', ['Open OBS. You see an empty <b>scene</b>.', 'In the Sources box click +. Add <b>Display Capture</b> for the screen and <b>Video Capture Device</b> for the webcam.', 'Speak, and look at the Audio Mixer: the bar of the microphone must move.', 'Set the quality and the folder in Settings → Output.', 'Click <b>Start Recording</b>, do your work, then click <b>Stop Recording</b>.', 'Play the file (MP4 or MKV) and check picture and sound.']],
        ['tip', 'Make a short test first', 'Record ten seconds and play it. A silent one-hour recording cannot be saved.'],
        ['check', 1], ['check', 10], ['check', 8], ['check', 14], ['check', 15], ['check', 16]] },
      { id: 'uses', h: 'Applications of multimedia', d: 'From your class to the operation room.', k: [['Virtual reality', 'A world made by a computer that you enter with a headset.'], ['Augmented reality', 'Computer pictures laid over the real world, seen through a phone or glasses.'], ['Kiosk', 'A public computer with a touch screen that gives information or a service.']], b: [
        ['p', 'For a five-mark question, name five fields and write one or two lines with an <b>example</b> for each.'],
        ['table', ['Field', 'Use'], [['Educa\u00ADtion', 'video lessons, moving models, language learning, online classes, quizzes'], ['Business', 'advertising, presentation, training of staff, product videos, video meetings'], ['Entertain\u00ADment', 'films with special effects, games, music'], ['Medicine', 'training for operations, 3D scans, advice from a distant doctor'], ['Engineer\u00ADing', 'a walk through a building before it is built, models of cars and bridges'], ['Journalism', 'online news with video, sound and live reports'], ['Public places', 'kiosks in museums, banks and airports'], ['Commu\u00ADnication', 'video calls, social media, messages with pictures']]],
        ['h', 'What it adds in each field'],
        ['list', ['<b>Education:</b> a student can stop, repeat and practise. A chemical reaction that is dangerous or very fast can be shown safely.', '<b>Marketing:</b> a short video shows a product in use and is shared by the viewers themselves.', '<b>Journalism:</b> a map, a chart and a one-minute clip explain an event faster than a page of text.', '<b>Entertainment:</b> sound effects and animation make scenes that no camera could take.']],
        ['h', 'Effect on learning'],
        ['p', 'We understand better when words and pictures come <b>together</b>, because we take in information by eye and by ear. Answering and clicking keeps the mind active. But music, moving letters and long text at the same time <b>overload</b> the learner. Use only what helps the message.'],
        ['h', 'Virtual and augmented reality'],
        ['p', 'In <b>virtual reality</b> (VR) a headset hides the real world and shows one made by a computer: a pilot practises without a plane. In <b>augmented reality</b> (AR) you still see the real world, with pictures added: a phone shows how a sofa would look in your room.'],
        ['key', 'One strong example', 'To explain the heart: text gives the names, a diagram shows the chambers, animation shows the valves, sound gives the heartbeat, and video shows a real operation.'],
        ['check', 5]] },
      { id: 'authoring', h: 'Authoring tools and different devices', d: 'Putting the media together and making them work everywhere.', k: [['Multimedia authoring', 'Joining text, pictures, sound, video and animation into one interactive product.'], ['Authoring tool', 'Software used for multimedia authoring.'], ['Storyboard', 'Simple drawings of each screen in order, made before the real work.']], b: [
        ['p', 'You have a photo, a song, a film and some text. <b>Authoring</b> is the work of joining them, adding buttons and deciding what happens when the user clicks.'],
        ['h', 'Kinds of authoring tools'],
        ['table', ['Kind of tool', 'How you work', 'Example'], [['Slide or page based', 'put media on pages, join the pages by links', 'PowerPoint, Google Slides'], ['Time line based', 'place media along a line of time', 'Adobe Animate'], ['E-learning', 'use ready question and lesson forms', 'Adobe Captivate, H5P'], ['Game engine', 'place objects in a scene and give them behaviour', 'Unity']]],
        ['h', 'How they help'],
        ['list', ['You place media by dragging, without much programming.', 'You add buttons, menus and links, so the product is interactive.', 'You set timing and transitions.', 'Ready templates save time and keep the pages alike.', 'You test the product and export it for the web, a phone or a computer.']],
        ['h', 'Steps of making a multimedia product'],
        ['steps', ['<b>Plan:</b> who will use it, and what must they learn?', '<b>Design:</b> draw a storyboard.', '<b>Collect and make</b> the text, pictures, sound and video. Respect copyright.', '<b>Author:</b> join them and add links.', '<b>Test</b> with real users and correct.', '<b>Publish</b> and keep it up to date.']],
        ['h', 'Different devices and networks'],
        ['table', ['Problem', 'Answer'], [['Small screen', 'Responsive layout that changes with the screen size'], ['Slow network', 'Compress; offer lower quality; stream'], ['Different browsers and systems', 'Common formats such as MP4, MP3, PNG'], ['Weak processor or battery', 'Fewer effects, lower frame rate'], ['Touch instead of mouse', 'Large buttons'], ['Users who cannot hear or see', 'Captions and alt text']]],
        ['p', 'Test on a phone, a tablet and a computer before you publish.'],
        ['check', 18]] }],
    quiz: [
      ['Which is NOT a component of multimedia?', ['Compiler', 'It is a translator for programs.'], ['Text', 'It is the first component.'], ['Audio', 'It is a component.'], ['Animation', 'It is a component.']],
      ['A cartoon film is an example of', ['animation', 'Its pictures are drawn.'], ['text', 'It may have text, but it is mainly moving drawings.'], ['a vector logo', 'A logo does not move.'], ['live video', 'Live video comes from a camera.']],
      ['Which format is best for a photograph when a small file is wanted?', ['JPEG', 'Lossy, but the eye hardly sees it.'], ['BMP', 'It is very large.'], ['GIF', 'It has only 256 colours.'], ['PNG', 'It is lossless, so photos are larger.']],
      ['A logo must be printed on a pen and on a large board. Use', ['a vector picture', 'It is sharp at every size.'], ['a small JPEG', 'It shows blocks when enlarged.'], ['a GIF', 'It is also made of pixels.'], ['an MP3', 'This is sound.']],
      ['A higher sampling rate gives', ['better sound and a larger file', 'More numbers for each second.'], ['better sound and a smaller file', 'More numbers need more space.'], ['louder sound', 'Loudness is the height of the wave.'], ['slower music', 'The time stays the same.']],
      ['A screen in a museum that answers your touch is', ['a multimedia kiosk', 'It is interactive multimedia.'], ['a mainframe', 'This is a type of computer.'], ['a search engine', 'This finds web pages.'], ['a compiler', 'This is for programs.']],
      ['Which stores instructions for musical notes rather than recorded sound?', ['MIDI', 'The device plays the notes itself.'], ['WAV', 'WAV stores samples of sound.'], ['MP3', 'MP3 is compressed recorded sound.'], ['JPEG', 'It is a picture format.']],
      ['Colour model used for printing with ink is', ['CMYK', 'Cyan, magenta, yellow and black.'], ['RGB', 'RGB is for light on screens.'], ['HTML', 'It is not a colour model.'], ['MIDI', 'It is about music.']],
      ['A program that compresses and decompresses video is a', ['codec', 'Coder and decoder.'], ['browser', 'It shows web pages.'], ['compiler', 'It translates programs.'], ['firewall', 'It filters traffic.']],
      ['Which file format is mainly used for compressed sound?', ['MP3', 'It is lossy compressed audio.'], ['BMP', 'It is a picture format.'], ['DOCX', 'It is a document.'], ['SVG', 'It is a vector picture.']],
      ['The number of video pictures shown in one second is the', ['frame rate', 'It is measured in frames per second.'], ['sampling rate', 'That is for sound.'], ['resolution', 'That is pixels per picture.'], ['bit depth', 'That is bits per sample or pixel.']],
      ['Multimedia in which the user chooses the path is', ['non-linear', 'Links and menus let the user choose.'], ['linear', 'It plays in a fixed order.'], ['analog only', 'It is about the signal.'], ['static text', 'There is nothing to choose.']],
      ['Text that opens another page when you click it is', ['hypertext', 'It is text with links.'], ['static text', 'Static text only stands on the page.'], ['a codec', 'A codec compresses sound or video.'], ['a bitmap', 'A bitmap is a picture made of pixels.']],
      ['The number of bits used for the colour of one pixel is the', ['colour depth', '8 bits give 256 colours, 24 bits about 16.7 million.'], ['frame rate', 'This is pictures in a second.'], ['sampling rate', 'This is for sound.'], ['resolution', 'This is the number of pixels.']],
      ['In stop-motion animation', ['a real object is moved a little and photographed again and again', 'Clay films are made in this way.'], ['a camera records real life without a stop', 'This is ordinary video.'], ['the computer builds a 3D model', 'This is 3D animation.'], ['only text moves', 'Moving text is a simple effect, not this method.']],
      ['Watching a video while it is still arriving, without saving the whole file first, is called', ['streaming', 'YouTube and live classes work in this way.'], ['authoring', 'This is making a multimedia product.'], ['sampling', 'This is measuring sound.'], ['rendering', 'This is making the final frames of a film.']],
      ['An animator draws the main positions and the computer fills in the frames between them. The main positions are', ['key frames', 'Filling in the rest is called tweening.'], ['pixels', 'Pixels are the dots of a picture.'], ['samples', 'Samples are measurements of sound.'], ['layers', 'Layers lie one above another in an image editor.']],
      ['A picture has 640 × 480 pixels and 8 bits for each pixel. Its size without compression is', ['300 KB', '640 × 480 × 8 ÷ 8 = 307200 bytes; ÷ 1024 = 300.'], ['2400 KB', 'Bits were not changed to bytes.'], ['30 KB', 'This is ten times too small.'], ['900 KB', 'This is for 24 bits for each pixel.']],
      ['Which is an authoring tool for interactive lessons?', ['H5P', 'It makes quizzes, videos with questions and more.'], ['WAV', 'It is a sound file type.'], ['JPEG', 'It is a picture file type.'], ['Firewall', 'It protects a network.']]],
    cards: [['Five components of multimedia?', 'Text, graphics, audio, video, animation'], ['How many colours has GIF?', '256'], ['Sampling rate of a CD?', '44,100 samples in a second'], ['Lossy or lossless: PNG?', 'Lossless'], ['Frames in a second for smooth film?', '24 or more'], ["What is OBS Studio used for?", "Free software for screen and webcam recording and live streaming."],
      ['RGB vs CMYK', 'Screens use light (RGB); printers use ink (CMYK)'],
      ['Linear and non-linear multimedia?', 'Fixed order (a film); the user chooses the path (a game, a website)'], ['Four kinds of animation?', 'Hand-drawn (cel), 2D computer, 3D computer, stop motion'], ['What is tweening?', 'The computer makes the frames between two key frames'], ['What is streaming?', 'Playing sound or video while it is still arriving'], ['Size of a video without compression?', 'width × height × bits per pixel × frames per second × seconds ÷ 8 bytes'], ['What is hypermedia?', 'Multimedia joined by links']],
    exam: [
      { g: 'B', stem: '', parts: [['What is multimedia? Explain its components.', [['Text, graphics, audio, video and animation used together', 1], ['Text: names and explanations', 1], ['Graphics: photos and drawings, such as JPEG', 1], ['Audio: speech and music, such as MP3', 1], ['Video and animation: real or drawn moving pictures', 1]]]] },
      { g: 'B', stem: '', parts: [['Explain the use of multimedia in education and in medicine.', [['Education: video lessons and moving models', 1], ['Learners can repeat and interact', 1], ['Medicine: training for operations with 3D models', 1], ['Scans and online treatment', 1]]], ['Write one disadvantage of multimedia.', [['Large files, or high cost, or need for equipment', 1]]]] },
      { g: 'B', stem: '', parts: [["Find the size, without compression, of a picture of 800 × 600 pixels with 24 bits for each pixel.", [["800 × 600 = 480000 pixels; 480000 × 24 ÷ 8 = 1440000 bytes", 1], ["1440000 ÷ 1024 ÷ 1024 ≈ 1.37 MB", 1]]], ["A 30-second sound is recorded at 22050 samples per second, 8 bits, mono. Find its size without compression. What is the sampling rate?", [["bytes = 22050 × 8 × 1 × 30 ÷ 8", 1], ["= 661500 bytes (about 646 KB)", 1], ["Sampling rate: how many times in one second the sound wave is measured", 1]]]] },
      { g: 'B', stem: '', parts: [['What is multimedia authoring? Explain the role of authoring tools with examples.', [['Joining media into one interactive product', 1], ['Tools place media and add buttons and links', 1], ['Tools set timing and export the product', 1], ['Slide based example: PowerPoint', 1], ['Another example: Adobe Animate or Captivate', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between linear and non-linear multimedia with examples.', [['Linear plays in a fixed order; the user cannot change the path', 1], ['Non-linear is interactive: the user chooses with links and buttons', 1], ['Examples: a film; a game or a website', 1]]], ['Write one advantage and one disadvantage of multimedia.', [['Easy to understand, holds attention', 1], ['Large files, cost, or needs equipment', 1]]]] },
      { g: 'B', stem: '', parts: [['Differentiate between bitmap and vector graphics.', [['Bitmap is made of pixels; vector of shapes', 1], ['Bitmap shows blocks when enlarged; vector stays sharp', 1], ['Uses and files: photos (.jpg); logos (.svg)', 1]]], ['What is compression? Name its two types.', [['Making a file smaller', 1], ['Lossy and lossless', 1]]]] },
      { g: 'B', stem: '', parts: [['How would you record a video on your computer? Write the steps for one particular software.', [['Software named, such as OBS Studio', 1], ['Add sources: display and webcam', 1], ['Check the microphone and choose the settings', 1], ['Start Recording, do the work, Stop Recording', 1], ['Play the saved file to check it', 1]]]] },
      { g: 'B', stem: '', parts: [['What is animation? Explain any three kinds.', [['Pictures drawn or made by a computer, shown quickly so that they seem to move', 1], ['Hand-drawn or 2D: flat drawings', 1], ['3D: models with depth', 1], ['Stop motion: a real object moved and photographed', 1]]], ['Why is a codec needed for video?', [['Video without compression is very large, so the codec compresses it', 1]]]] }
    ],
    doubts: [
      ['Why does a WhatsApp photo become unclear when I enlarge it?', 'photo zoom garda dhamilo kina whatsapp compress', 'How many pixels are left?', ['It is a bitmap.', 'The app makes the photo smaller before it is sent.', 'Enlarging cannot add detail that is not there.'], 'The photo was compressed and has fewer pixels. When you enlarge it, each pixel becomes a visible block.', ['How can you send the full quality?', 'Send it as a document.'], 'graphics'],
      ['JPEG or PNG: which one shall I use?', 'jpeg png farak kun ramro', 'Is it a photo, or letters and lines?', ['Photo: JPEG.', 'Logo, screenshot, clear background: PNG.'], 'JPEG is small but loses a little detail. PNG keeps every pixel and may have a clear background.', ['Which one for a signature on a form?', 'PNG.'], 'graphics'],
      ['What is the difference between video and animation?', 'video ra animation farak', 'Where do the pictures come from?', ['Video: a camera takes real pictures.', 'Animation: each picture is drawn or calculated.'], 'Both show many pictures quickly. Video is taken from life. Animation is made.', ['The moving experiments on this site: which one?', 'Animation.'], 'video'],
      ["What are sampling rate and bit depth?", "sampling rate bit depth sample audio sound digital size 44100", "Sampling rate is how many times a second the sound is measured; bit depth is the bits used for each measurement.", ["CD quality: 44100 samples a second, 16 bits each.", "Higher values give better sound but a bigger file.", "Size in bytes = samples per second × bits × channels × seconds ÷ 8."], "To store sound, the computer measures the wave again and again. The sampling rate is the number of measurements in one second, and the bit depth is the number of bits used for each measurement. Both raise quality and file size.", ["What is the sampling rate of CD audio?", "44100 samples per second"], "audio"],
      ['Why is a video file so much larger than a song?', 'video file kina thulo huncha', 'How many pictures are there in one second?', ['Video has 24 or more pictures each second.', 'Each picture has very many pixels.', 'Sound is added as well.'], 'A video stores many full pictures every second, so it needs compression by a codec.', ['What compresses and decompresses video?', 'A codec.'], 'video'],
      ['Is GIF a picture or an animation?', 'gif image ki animation 256 colours', 'How many frames can one file hold?', ['A GIF file can hold one picture or many frames.', 'With many frames it plays as a short animation without sound.', 'It has at most 256 colours in a frame.'], 'Both. It is a bitmap format, and with several frames it becomes a small animation.', ['Can a GIF have sound?', 'No.'], 'video']
    ],
    lab: { h: 'Turn a sound wave into numbers', p: 'What improves the copy more: more samples or more levels?', v: [['r', 'Samples in this moment', 4, 48, 2, 10, ''], ['b', 'Bits for each sample', 1, 8, 1, 3, 'bits']],
      out: v => { const x = COMP.sound(v); return [['Levels', x.levels], ['Bits for this moment', x.bits], ['Mean error', +x.err.toFixed(1), '%']]; }, say: v => COMP.sound(v).say },
    acts: [
      { t: 'sort', h: 'Choose the component', p: 'What is each file?', bins: ['Graphics', 'Audio', 'Video or animation'], items: [['logo.svg', 0, 'A vector picture.'], ['song.mp3', 1, 'Compressed sound.'], ['lab.mp4', 2, 'A video file.'], ['photo.jpg', 0, 'A photograph.'], ['voice.wav', 1, 'Sound without compression.'], ['cartoon.gif', 2, 'A GIF can hold moving pictures.'], ['screen.png', 0, 'A lossless picture.']] },
      { t: 'drill', h: 'How large is the file?', p: 'Work out the size without compression.', make: r => { if (r(0, 1)) { const w = r(1, 8) * 100, h = r(1, 8) * 100, b = [8, 16, 24][r(0, 2)]; return { q: `Picture: ${w} × ${h} pixels, ${b} bits. Size = ? bytes`, a: w * h * b / 8, w: `${w} × ${h} × ${b} ÷ 8 = ${w * h * b / 8} bytes.` }; } const s = [8000, 16000, 44100][r(0, 2)], b = [8, 16][r(0, 1)], t = r(1, 10), c = r(1, 2); return { q: `Sound: ${s} samples in a second, ${b} bits, ${c === 1 ? '1 channel' : '2 channels'}, ${t} s. Size = ? bytes`, a: s * b * c * t / 8, w: `${s} × ${b} × ${c} × ${t} ÷ 8 = ${s * b * c * t / 8} bytes.` }; } }]
  });

  U({
    sub, id: 'security', title: 'Information security', art: '🔐', code: 'CDC contents 8, security and protection',
    out: 'Explain information security, cybercrime, malicious software, spam, and ways of protection.',
    why: 'Security and law together have 6 marks. The CDC model paper asks for methods of preventing cybercrime (5 marks) and names spyware (1 mark).',
    one: ['Keep data Confidential, Correct and Available. In books: the CIA of security.', 'Most attacks trick the person, not the machine. Stop, look at the address, then decide.'],
    frames: [[{ l: 6, c: 0 }, '6 small letters: broken at once'], [{ l: 8, c: 2 }, '8 letters and digits: some hours'], [{ l: 12, c: 3 }, '12 mixed characters: ages']],
    s: [
      { id: 'cia', h: 'Information security and its three goals', d: 'A secret, a true copy, and an open door for the owner.', k: [['Information security', 'Protecting information from loss, change and use by people without permission.'], ['Confidentiality', 'Only people with permission can read it.'], ['Integrity', 'The data is correct and nobody changed it secretly.'], ['Availability', 'The data is there when a user with permission needs it.'], ['Threat', 'Anything that may harm information, such as a hacker, malware or a fire.'], ['Vulnerability', 'A weakness through which a threat can do harm.'], ['Authentication', 'Proving who you are, for example with a password or fingerprint.']], b: [
        ['p', 'Your marks, your bank balance and your photos are all stored as data. If a thief reads them, if someone changes them, or if they cannot be opened when you need them, you are harmed. These are the three goals of security, called the <b>CIA triad</b>.'],
        ['fig', D(440, 230, 'The CIA triad: a triangle with confidentiality at the top, integrity at the left, availability at the right and information in the middle.', [['l', 220, 50, 100, 180, 'key'], ['l', 220, 50, 340, 180, 'example'], ['l', 100, 180, 340, 180, 'formula'], ['t', 220, 34, 'Confidentiality: only the right people', 'key'], ['t', 96, 202, 'Integrity: correct', 'formula'], ['t', 344, 202, 'Availability: on time', 'example'], ['t', 220, 132, 'information'], ['t', 220, 152, 'data and systems']]), 'If one side breaks, the information is no longer secure.'],
        ['table', ['Goal', 'Broken when', 'Protected by'], [['Confiden\u00ADtiality', 'someone reads your messages', 'password, encryption, access rights'], ['Integrity', 'marks are changed in the system', 'permissions, hash, digital signature, record of changes'], ['Availa\u00ADbility', 'the server is down on result day', 'backup, UPS, spare servers, protection from DDoS']]],
        ['worked', 'Which goal is broken?', '(i) A cut cable stops an ATM. (ii) A clerk changes the balance in an account. (iii) A nurse shows a patient’s report to a neighbour.', [['(i) Availability', 'The money and data are safe but cannot be reached.'], ['(ii) Integrity', 'The data is no longer true.'], ['(iii) Confidentiality', 'A person without permission has read it.']]],
        ['h', 'Threat, vulnerability and risk'],
        ['p', 'A thief in the street is a <b>threat</b>. An open window is a <b>vulnerability</b>. The <b>risk</b> is the chance that this thief uses this window, and how much you would lose. We cannot remove every threat, but we can close the windows.'],
        ['table', ['Kind of threat', 'Examples'], [['People outside', 'hackers, thieves, spies'], ['People inside', 'careless or angry staff'], ['Software', 'virus, worm, ransomware, errors in programs'], ['Hardware', 'disk failure, power cut'], ['Nature', 'fire, flood, earthquake']]],
        ['h', 'Three steps at the door'],
        ['table', ['Step', 'Question', 'Example'], [['Identification', 'Who do you say you are?', 'user name, email'], ['Authentication', 'Can you prove it?', 'password, OTP, fingerprint'], ['Authorization', 'What may you do?', 'a student may see marks, a teacher may enter them']]],
        ['h', 'Why it matters today'],
        ['list', ['<b>For a person:</b> money, private photos, identity and good name.', '<b>For an organization:</b> trust of customers, business secrets, work without a stop, and obeying the law.', '<b>For a country:</b> banks, electricity, health and government records are run by computers.']],
        ['key', 'Nepal, 2015', 'In the earthquake many offices lost their paper files. A copy kept in another place (an off-site backup) is the cheapest insurance.'],
        ['check', 0], ['check', 14], ['check', 15]] },
      { id: 'malware', h: 'Malicious software', d: 'Each one has its own trick.', k: [['Malware', 'Software made to do harm. The word is short for malicious software.'], ['Computer virus', 'A program that joins itself to other files and copies itself when they run.'], ['Worm', 'A program that copies itself through a network without help from a file.'], ['Trojan horse', 'A harmful program that looks useful.'], ['Spyware', 'A program that secretly watches the user and sends the information to someone.'], ['Ransomware', 'A program that locks files and asks for money.'], ['Keylogger', 'Spyware that records every key pressed.']], b: [
        ['p', 'In the exam you are asked to explain several kinds. For each, write its <b>trick</b> (how it gets in or spreads) and its <b>harm</b>.'],
        ['table', ['Malware', 'Trick', 'Harm or sign'], [['Virus', 'hides in a file and runs when the file is opened', 'files damaged, computer slow'], ['Worm', 'spreads by itself in the network', 'network very slow'], ['Trojan horse', 'looks like a game or a tool', 'opens a secret door (backdoor)'], ['Spyware', 'watches quietly', 'accounts are stolen'], ['Keylogger', 'records the keys', 'passwords are stolen'], ['Adware', 'shows advertisements', 'windows open by themselves'], ['Ransom\u00ADware', 'locks (encrypts) your files', 'a message asks for money'], ['Rootkit', 'hides deep in the system', 'other malware cannot be seen'], ['Logic bomb', 'waits for a date or event', 'deletes data on that day'], ['Bot', 'gives control to an attacker', 'your computer sends spam or joins an attack']]],
        ['table', ['Point', 'Virus', 'Worm', 'Trojan horse'], [['Needs a host file?', 'yes', 'no', 'no, it is itself a program'], ['Copies itself?', 'yes', 'yes', 'no'], ['Spreads by', 'a person opening the file', 'itself, through the network', 'a person who installs it'], ['Speed', 'slower', 'very fast', 'depends on people']]],
        ['h', 'How it gets in'],
        ['list', ['Attachments and links in email and chat.', 'Free games, cracked software and apps from outside the app store. In Nepal police have warned of false loan and trading apps sent as .apk or .exe files.', 'Infected USB drives.', 'Weak points in programs that were not updated.']],
        ['h', 'Signs of infection'],
        ['p', 'The device is slow or hot, programs open or close by themselves, strange windows appear, files disappear or have new names, data use rises, the antivirus is switched off, or friends get messages you did not send.'],
        ['h', 'Prevention and cure'],
        ['steps', ['Install an antivirus program and keep it and the system up to date.', 'Install programs only from the official store or website.', 'Scan USB drives and attachments before opening.', 'Do not use cracked software.', 'Keep a backup that is not connected to the computer.', '<b>If infected:</b> disconnect from the network, run a full scan, remove what is found, change passwords from a clean device, and bring files back from the backup.']],
        ['key', 'How antivirus software finds a virus', 'It compares files with a list of known malware (<b>signatures</b>) and it watches for strange behaviour. A new virus is not on an old list, so the list must be updated.'],
        ['mistake', 'Paying ransom', 'Payment does not promise that the files come back. A clean backup does.'],
        ['mistake', '“Every harmful program is a virus”', 'Virus is only one kind. The common name for all of them is <b>malware</b>.'],
        ['check', 1], ['check', 2], ['check', 16], ['check', 10]] },
      { id: 'spam', h: 'Spam', d: 'The rubbish in your inbox.', k: [['Spam', 'Unwanted messages sent to very many people.']], b: [
        ['p', 'Sending a million emails costs almost nothing. If only a few people buy or are cheated, the sender gains. That is why <b>spam</b> exists. It is mostly email, but also SMS, chat messages, false comments and friend requests.'],
        ['table', ['Point', 'Spam', 'Phishing'], [['Aim', 'mostly to advertise', 'to steal passwords or money'], ['Sent to', 'as many people as possible', 'many people, or one chosen person'], ['Danger', 'wastes time and space; may carry malware', 'direct loss of money or accounts']]],
        ['list', ['<b>Harm:</b> wastes time, storage and network capacity; hides important mail; carries malware, false offers and phishing links.', '<b>Signs:</b> unknown sender, wonderful prize, hurry, spelling mistakes, many links.']],
        ['h', 'How to reduce spam'],
        ['steps', ['Do not write your main email address in public places.', 'Use the spam filter and mark unwanted messages as spam.', 'Do not reply and do not click on anything, not even “unsubscribe” in a message from an unknown sender.', 'Use a second address for games and shopping sites.', 'Block unknown numbers and report them.']],
        ['tip', 'Spam is not always malware', 'Spam is a <b>message</b>; malware is a <b>program</b>. Spam becomes dangerous when it carries malware or a false link.'],
        ['check', 19]] },
      { id: 'crime', h: 'Cybercrime', d: 'Old crimes with new tools.', k: [['Cybercrime', 'A crime in which a computer or network is the tool or the target.'], ['Phishing', 'A false message or page that asks for passwords or money in the name of a real company.'], ['Hacking', 'Entering a computer system without permission.'], ['Identity theft', 'Using another person’s details as your own.'], ['Cyberbullying', 'Hurting or threatening a person again and again through messages, posts or pictures.'], ['Social engineering', 'Tricking people into giving secrets or access.'], ['Botnet', 'Many infected computers controlled by one attacker.']], b: [
        ['p', 'In some cybercrimes the computer is the <b>target</b>, as when a site is broken into. In others it is the <b>tool</b>, as when a false shop on Facebook takes money and sends nothing.'],
        ['h', 'Three groups'],
        ['table', ['Against', 'Examples'], [['Persons', 'cyberbullying, stalking, blackmail with private photos, identity theft, defamation'], ['Property', 'online fraud, credit card fraud, theft of data, ransomware, software piracy'], ['Government and society', 'breaking into or changing government sites, cyber-espionage, cyber-terrorism, attacks on power or bank systems']]],
        ['h', 'Common cybercrimes explained'],
        ['table', ['Crime', 'Meaning'], [['Hacking', 'entering a system without permission'], ['Phishing', 'a false message or page that steals passwords'], ['Identity theft', 'opening accounts or loans in your name'], ['Credit card fraud', 'using a stolen card number, CVV or OTP to buy things; the number may come from a false shop, a data breach or a hidden reader on a machine'], ['Cyberbullying', 'repeated insults, threats or shaming online'], ['Cyberstalking', 'following and frightening a person online'], ['Software piracy', 'copying and selling software without a licence'], ['Online fraud', 'false prizes, jobs, loans, shops and investments'], ['Denial of service (DoS)', 'sending so many requests that a server stops']]],
        ['p', '<b>Crimes done for money:</b> phishing, online and credit card fraud, ransomware, identity theft, selling stolen data, piracy and false investments.'],
        ['h', 'Why the internet makes crime easier'],
        ['list', ['One person can reach millions of victims at almost no cost.', 'The criminal can hide the name and place, or sit in another country.', 'Tools for attack are sold or shared online.', 'Many users do not know the dangers and share too much.', 'Laws and police move more slowly than technology.']],
        ['p', 'But the internet also helps to catch criminals: every action leaves traces (logs), and warnings spread quickly.'],
        ['h', 'Social engineering: attacking the person'],
        ['table', ['Form', 'How it works'], [['Phishing', 'false emails or sites'], ['Vishing', 'false phone calls: “I am from your bank”'], ['Smishing', 'false SMS: “your account is blocked, click here”'], ['Pretexting', 'an invented story, such as pretending to be a bank officer or IT staff'], ['Baiting', 'a free USB drive or download with malware'], ['Tailgating', 'following someone through a locked door']]],
        ['worked', 'Read the message', '“You won Rs 5 lakh. Send Rs 2000 for tax and your eSewa code today.” Find the signs of fraud.', [['A gift you did not ask for', 'Nobody wins a lottery that he or she did not enter.'], ['Money first', 'A real prize never needs a payment from you.'], ['A request for a code', 'The code opens your wallet.'], ['Hurry: “today”', 'You are not to have time to think.']]],
        ['key', 'One rule that stops most fraud', 'Never give a <b>password, PIN or OTP</b> to anybody. No bank, no wallet company and no police officer will ask for it.'],
        ['h', 'DoS and DDoS attack'],
        ['fig', D(440, 180, 'An attacker controls a botnet of four computers, which flood a server so that a real user cannot reach it.', [['r', 10, 62, 82, 40, 'mistake', 1], ['t', 51, 87, 'attacker', 'mistake'], ['r', 160, 16, 60, 28, 'ink'], ['t', 190, 35, 'bot'], ['r', 160, 52, 60, 28, 'ink'], ['t', 190, 71, 'bot'], ['r', 160, 88, 60, 28, 'ink'], ['t', 190, 107, 'bot'], ['r', 160, 124, 60, 28, 'ink'], ['t', 190, 143, 'bot'], ['a', 94, 74, 156, 32, 'mistake'], ['a', 94, 79, 156, 66, 'mistake'], ['a', 94, 86, 156, 100, 'mistake'], ['a', 94, 92, 156, 136, 'mistake'], ['r', 332, 58, 92, 50, 'key', 1], ['t', 378, 88, 'server', 'key'], ['a', 222, 32, 328, 68, 'mistake'], ['a', 222, 67, 328, 78, 'mistake'], ['a', 222, 101, 328, 88, 'mistake'], ['a', 222, 136, 328, 98, 'mistake'], ['t', 378, 156, 'real user waits', 'example'], ['a', 378, 140, 378, 114, 'example', 1], ['t', 190, 172, 'botnet', 'mistake']]), 'Many senders at the same time: distributed denial of service.'],
        ['p', 'In a <b>DoS</b> attack one computer sends too many requests. In a <b>distributed</b> (DDoS) attack thousands of infected devices, a <b>botnet</b>, do it together, so real users cannot reach the site. <b>Protection:</b> firewalls and limits on requests from one address, extra bandwidth and servers, services that filter the traffic, and updated devices that cannot be taken into a botnet.'],
        ['h', 'Is every hacker a criminal?'],
        ['table', ['Type', 'Permission?', 'Aim'], [['White hat (ethical hacker)', 'yes, from the owner', 'to find weak points and report them'], ['Black hat (cracker)', 'no', 'to steal, damage or earn'], ['Grey hat', 'no', 'no bad intent, but still against the law'], ['Script kiddie', 'no', 'uses ready tools of others, often for fun'], ['Hacktivist', 'no', 'to spread a political or social message']]],
        ['h', 'If you are a victim'],
        ['steps', ['Stop talking to the criminal. Do not pay.', 'Keep the evidence: messages, numbers, links, screenshots. Delete nothing.', 'If money is concerned, tell your bank or wallet company <b>at once</b>.', 'Change your passwords.', 'Tell a parent, a teacher or another person you trust.', 'Report to the <b>Cyber Bureau of Nepal Police</b> (Bhotahiti, Kathmandu, or its website) or to the nearest police office.']],
        ['check', 3], ['check', 6], ['check', 17], ['check', 18], ['check', 20], ['check', 13]] },
      { id: 'protect', h: 'How to protect yourself and your data', d: 'Ten minutes today, or ten days of trouble.', k: [['Firewall', 'Hardware or software that checks network traffic and stops what is not allowed.'], ['Two-factor authentication', 'A login that needs two proofs, such as a password and a code on your phone.'], ['Backup', 'A second copy of data for use if the first is lost.'], ['Biometrics', 'Proving who you are by the body: fingerprint, face or eye.']], b: [
        ['p', '“Suggest methods of preventing cybercrime” is a 5-mark question in the CDC model paper. Write five methods, and say for each what it stops.'],
        ['table', ['Method', 'What it stops'], [['Long, different passwords', 'guessing, and one theft opening every account'], ['Two-factor authentication', 'a thief who knows the password'], ['Updates of system, browser and apps', 'attacks through known weak points'], ['Antivirus', 'known malware'], ['Firewall', 'unwanted traffic from the network'], ['Care with links and attachments', 'phishing and Trojans'], ['Backup', 'loss by ransomware, theft or disk failure'], ['Encryption and https', 'reading of stolen or travelling data'], ['Screen lock and signing out', 'use by the next person'], ['Awareness and training', 'social engineering']]],
        ['h', 'Passwords'],
        ['formula', 'How many passwords are possible?', '<div class="eq">number = (kinds of characters)^{length}</div><p>26 small letters, length 4: 26^4 = 456,976. One more letter makes it 26 times larger.</p>'],
        ['worked', 'Longer or stranger?', 'Which is stronger: 8 characters from all 94 signs of the keyboard, or 12 small letters?', [['94^8 ≈ 6.1 × 10^{15}', 'Kinds to the power of length.'], ['26^{12} ≈ 9.5 × 10^{16}', 'The same rule.'], ['Twelve small letters are about 16 times stronger', 'Length works harder than strange signs. Best is both. But a common word is weak at any length.']]],
        ['list', ['<b>Good:</b> 12 or more characters, not a name, a birthday or a common word, different for each account.', '<b>Never</b> share it, write it on the screen or save it on a shared computer.', 'A <b>password manager</b> remembers many long passwords for you.', 'Change it at once if you think somebody knows it.']],
        ['tip', 'Easy to remember, hard to guess', 'Join four words that have no connection, and add a number. Example of the pattern: dhungaSurya7pulKalam. Make your own; never use a printed one.'],
        ['h', 'Two-factor authentication'],
        ['table', ['Kind of proof', 'Example'], [['Something you <b>know</b>', 'password, PIN'], ['Something you <b>have</b>', 'phone that gets an OTP, bank card'], ['Something you <b>are</b>', 'fingerprint, face (biometrics)']]],
        ['p', 'Two factors means two <b>different</b> kinds. Two passwords are still one kind.'],
        ['h', 'Firewall'],
        ['fig', D(440, 130, 'A firewall between the internet and the home network lets allowed traffic pass and stops the rest.', [['r', 16, 34, 100, 60, 'ink'], ['t', 66, 69, 'internet'], ['r', 206, 20, 28, 88, 'mistake', 1], ['t', 220, 124, 'firewall', 'mistake'], ['r', 324, 34, 100, 60, 'key'], ['t', 374, 60, 'your', 'key'], ['t', 374, 78, 'network', 'key'], ['a', 120, 50, 320, 50, 'example'], ['a', 120, 82, 200, 82, 'mistake'], ['t', 160, 40, 'allowed', 'example'], ['t', 160, 102, 'stopped', 'mistake']]), 'Every packet is compared with a list of rules.'],
        ['p', 'A firewall may be a <b>device</b> that protects a whole network, or <b>software</b> on one computer, such as the one in Windows. It does not remove a virus that is already inside. That is the work of the antivirus.'],
        ['h', 'Backup'],
        ['p', 'The <b>3-2-1 rule</b>: 3 copies of the data, on 2 kinds of storage, 1 of them in another place. Make copies regularly, and sometimes try to open one: a backup that was never tested may not work.'],
        ['check', 4], ['check', 5], ['check', 11], ['check', 12]] },
      { id: 'more-threats', h: 'Encryption, data breach and security policy', d: 'Secrets in scrambled form, and the rules an organization writes.', k: [['Encryption', 'Changing data into a secret form that only the right key can open.'], ['Decryption', 'Changing the secret form back into the readable form with a key.'], ['Cryptography', 'The science of keeping information secret with codes and keys.'], ['Data breach', 'An event in which private data is seen, copied or taken by people without permission.'], ['Security policy', 'The written rules of an organization for protecting its information.']], b: [
        ['h', 'Encryption and decryption'],
        ['fig', D(440, 130, 'Plain text is encrypted with a key into cipher text, sent, and decrypted with a key back into plain text.', [['r', 10, 50, 84, 40, 'ink'], ['t', 52, 75, 'HELLO'], ['a', 98, 70, 166, 70, 'key'], ['t', 132, 58, 'encrypt', 'key'], ['t', 132, 96, 'key', 'formula'], ['r', 170, 50, 100, 40, 'mistake', 1], ['t', 220, 75, 'KHOOR', 'mistake'], ['a', 274, 70, 342, 70, 'key'], ['t', 308, 58, 'decrypt', 'key'], ['t', 308, 96, 'key', 'formula'], ['r', 346, 50, 84, 40, 'ink'], ['t', 388, 75, 'HELLO'], ['t', 52, 34, 'plain text'], ['t', 220, 34, 'cipher text', 'mistake'], ['t', 388, 34, 'plain text']]), 'A thief on the way sees only the cipher text.'],
        ['worked', 'A very old cipher', 'Each letter is moved forward by 3 places (key = 3). Encrypt HELLO.', [['H → K, E → H, L → O, L → O, O → R', 'Count three letters forward.'], ['Cipher text = <b>KHOOR</b>', 'The receiver moves back by 3.'], ['It is not safe today', 'There are only 25 keys to try. Modern keys have 128 bits or more.']]],
        ['table', ['Point', 'Symmetric encryption', 'Asymmetric (public key) encryption'], [['Keys', 'one secret key for both', 'a pair: public key and private key'], ['To send a secret to Sita', 'lock with the shared key', 'lock with <b>Sita’s public key</b>; only her private key opens it'], ['Problem', 'the key must be shared in secret', 'slower'], ['Used for', 'files, disks, large data', 'exchange of keys, digital signature']]],
        ['p', '<b>What each protects:</b> encryption gives <b>confidentiality</b>. To check <b>integrity</b> a <b>hash</b> is used: a short code worked out from the data. If one letter changes, the hash changes. The site https uses <b>SSL/TLS</b> to encrypt the traffic between browser and server.'],
        ['h', 'Data breach'],
        ['table', ['Loss for people', 'Loss for organizations'], [['money taken from accounts', 'fines and legal action'], ['identity theft', 'customers lose trust'], ['private facts made public', 'work stops; repair is costly'], ['more spam and phishing', 'business secrets reach others']]],
        ['p', '<b>Causes:</b> weak passwords, phishing, lost laptops, no updates, wrong settings and dishonest staff. <b>Prevention:</b> collect only needed data, encrypt it, limit who may see it, update, train staff, and watch the system. <b>After a breach:</b> stop the leak, tell the people concerned, change passwords and correct the cause.'],
        ['h', 'More attack words'],
        ['table', ['Threat', 'Meaning'], [['Spoofing', 'Pretending to be a trusted sender or website'], ['Sniffing (eavesdropping)', 'Reading data while it travels, for example on open Wi-Fi'], ['Brute force', 'Trying every password'], ['Man in the middle', 'Standing secretly between two people who communicate']]],
        ['h', 'Security policy'],
        ['p', 'A policy tells everybody in an organization what to do, so that security does not depend on luck.'],
        ['list', ['<b>It states:</b> who may access what, password rules, acceptable use, backup and recovery, how to report an incident, and training.', '<b>Best practices:</b> give each person only the access needed, update at once, check logs, test the backup, remove accounts of people who have left.', 'A <b>proxy server</b> stands between users and the internet and can filter sites.']],
        ['p', '<b>Physical security</b> is just as important: locked server rooms, CCTV, access cards, fire extinguisher, UPS and off-site backup.'],
        ['check', 8], ['check', 9], ['check', 7], ['check', 21]] }],
    quiz: [
      ['Marks in a system were secretly changed. Which goal of security was broken?', ['Integrity', 'The data is no longer correct.'], ['Availability', 'The data can still be reached.'], ['Confidentiality', 'This is about reading.'], ['Speed', 'It is not one of the three goals.']],
      ['Which watches the user on the internet and sends the information to someone else?', ['Spyware', 'It works quietly in the background.'], ['Adware', 'It shows advertisements.'], ['Virus', 'It copies itself into files.'], ['Firewall', 'It protects.']],
      ['Which spreads through a network without a host file?', ['Worm', 'It moves by itself.'], ['Virus', 'It needs a file.'], ['Trojan horse', 'A person must run it.'], ['Cookie', 'This is a small text file of a website.']],
      ['A message from “your bank” asks for your OTP. This is', ['phishing', 'A real bank never asks for it.'], ['encryption', 'This protects data.'], ['a backup', 'This is a second copy.'], ['piracy', 'This is copying without a licence.']],
      ['Which makes a password of small letters stronger by 26 times?', ['One more letter', 'Each place multiplies by 26.'], ['Changing one letter', 'The number of passwords stays the same.'], ['Writing it on paper', 'This makes it weaker.'], ['Using it on every site', 'One theft opens all doors.']],
      ['The best protection against ransomware is', ['an offline backup', 'You can bring your files back.'], ['paying at once', 'There is no promise.'], ['a brighter screen', 'It has no connection.'], ['a shorter password', 'It is weaker.']],
      ["In a DDoS attack", ["many computers flood a server with requests so real users cannot reach it", "Distributed Denial of Service uses many hijacked computers (a botnet)."], ["one person guesses a password", "That is a brute-force attack."], ["an email tricks a user into giving details", "That is phishing."], ["a program copies itself to other files", "That is a virus."]],
      ["In asymmetric (public-key) encryption, a message encrypted with Ram’s public key can be decrypted by", ["Ram’s private key only", "The public key locks; only the matching private key unlocks."], ["anyone with Ram’s public key", "The public key cannot undo its own encryption."], ["the sender’s public key", "That key belongs to a different pair."], ["no one", "Ram can, using Ram’s own private key."]],
      ['Sending an email that looks as if it came from your bank is', ['spoofing', 'The sender pretends to be someone trusted.'], ['sniffing', 'Sniffing is reading data on the way.'], ['backup', 'A backup is a copy.'], ['encryption', 'Encryption protects data.']],
      ['Which technology encrypts traffic between a browser and an https site?', ['SSL/TLS', 'It protects the data in transit.'], ['FTP', 'Plain FTP does not encrypt.'], ['DNS', 'It finds addresses.'], ['HTML', 'It marks up pages.']],
      ['Harmful code that acts when a certain date arrives is a', ['logic bomb', 'It waits for a condition.'], ['worm', 'A worm spreads by itself at once.'], ['spyware', 'It watches the user.'], ['adware', 'It shows advertisements.']],
      ['A second factor in two-factor authentication can be', ['a code sent to your phone', 'It proves you have the phone.'], ['typing the password twice', 'That is still one factor.'], ['a longer user name', 'A user name is not a secret.'], ['a second browser', 'It proves nothing about you.']],
      ['Which keeps data safe if a disk fails?', ['a backup', 'A copy is kept elsewhere.'], ['a firewall', 'It filters network traffic.'], ['a password', 'It controls entry.'], ['a screen lock', 'It protects an unattended computer.']],
      ['Flooding a server with requests so that real users cannot reach it is', ['a denial of service attack', 'The server cannot answer everyone.'], ['phishing', 'That steals details by a false message.'], ['sniffing', 'That reads data.'], ['spoofing', 'That pretends to be someone else.']],
      ['A weakness that an attacker can use, such as an old program without updates, is a', ['vulnerability', 'The weakness itself; the danger that uses it is the threat.'], ['threat', 'A threat is what may cause the harm, such as a hacker or a fire.'], ['backup', 'A backup is a protection.'], ['cipher', 'A cipher is a way of hiding text.']],
      ['Checking that you really are the person you say you are is', ['authentication', 'For example by a password, OTP or fingerprint.'], ['authorization', 'This decides what you may do after you have logged in.'], ['availability', 'This means the data can be reached when needed.'], ['adware', 'This is unwanted software with advertisements.']],
      ['A program that secretly records every key you press is a', ['keylogger', 'It is one kind of spyware and steals passwords.'], ['firewall', 'It filters network traffic.'], ['worm', 'Its mark is that it spreads by itself.'], ['cookie', 'It is a small piece of data of a website.']],
      ['Thousands of infected computers that one criminal controls together are a', ['botnet', 'They are used for DDoS attacks and spam.'], ['intranet', 'This is the private network of an organization.'], ['proxy server', 'It stands between users and the internet.'], ['backup set', 'This is a group of copies.']],
      ['A security tester who has written permission from the owner is a', ['white hat hacker', 'He or she reports the weak points.'], ['black hat hacker', 'This one breaks in to steal or damage.'], ['grey hat hacker', 'This one has no permission.'], ['spammer', 'This one sends unwanted messages.']],
      ['Which is the safest thing to do with a spam email?', ['Mark it as spam and delete it', 'The filter learns, and nothing is opened.'], ['Reply and ask them to stop', 'This tells the sender that your address is in use.'], ['Open the attachment to see what it is', 'It may hold malware.'], ['Forward it to your friends', 'This spreads the spam.']],
      ['Which crime is mainly a crime against a person?', ['cyberbullying', 'It hurts one person by messages, posts or pictures.'], ['software piracy', 'This is mainly against property.'], ['defacing a government website', 'This is mainly against the government.'], ['cracking a software licence', 'This is mainly against property.']],
      ['With symmetric encryption, the receiver opens the message with', ['the same key that locked it', 'So the key itself must be shared in secret.'], ['a public key that everybody has', 'Public keys belong to the asymmetric method.'], ['no key at all', 'Without a key the text stays scrambled.'], ['the hash of the message', 'A hash cannot be turned back into the message.']]
    ],
    cards: [['Three goals of information security?', 'Confidentiality, integrity, availability'], ['What is phishing?', 'A false message or page that tries to get your secret details'], ['Full form of OTP?', 'One-time password'], ['What does a firewall do?', 'Checks network traffic and stops what is not allowed'], ['What is the 3-2-1 rule?', '3 copies, 2 kinds of storage, 1 in another place'], ['What is spam?', 'Unwanted messages sent to very many people'], ["What is DDoS?", "Distributed Denial of Service: many computers flood a server so real users cannot reach it."], ["What is social engineering?", "Tricking people into giving passwords, OTPs or access, e.g. phishing and vishing."], ["What is a white hat hacker?", "An ethical hacker who attacks systems with permission to find and report weaknesses."],
      ['Spoofing means?', 'Pretending to be a trusted sender or site'],
      ['Threat, vulnerability, risk?', 'What may harm; the weakness; the chance and size of the harm'], ['Identification, authentication, authorization?', 'Who you say you are; proof of it; what you may do'], ['What is a botnet?', 'Many infected computers controlled by one attacker'], ['What does a keylogger do?', 'Secretly records the keys you press'], ['Three groups of cybercrime?', 'Against persons, against property, against government'], ['Where can cybercrime be reported in Nepal?', 'Cyber Bureau of Nepal Police, or the nearest police office']],
    exam: [
      { g: 'B', stem: '', parts: [['What is cybercrime? Suggest methods of preventing it.', [['Crime in which a computer or network is the tool or target', 1], ['Strong passwords and two-factor authentication', 1], ['Updated antivirus, system and firewall', 1], ['Do not open unknown links or give codes', 1], ['Backup, awareness and reporting to the police', 1]]]] },
      { g: 'B', stem: '', parts: [['What is malicious software? Explain virus, worm, Trojan horse and spyware.', [['Software made to do harm', 1], ['Virus: joins files and copies itself', 1], ['Worm: spreads by itself through a network', 1], ['Trojan: looks useful but harms', 1], ['Spyware: secretly collects information', 1]]]] },
      { g: 'B', stem: '', parts: [['What is information security? Explain confidentiality, integrity and availability with an example of each.', [['Protecting information from loss, change and misuse', 1], ['Confidentiality: only permitted people read it', 1], ['Integrity: it stays correct', 1], ['Availability: ready when needed', 1], ['Suitable examples', 1]]]] },
      { g: 'B', stem: '', parts: [['What is a data breach? Write its effects on people and organizations and two ways to prevent it.', [['Private data seen or taken without permission', 1], ['Effect on people: money loss and identity theft', 1], ['Effect on organization: fines and lost trust', 1], ['Prevention: encryption and strong passwords', 1], ['Prevention: updates, firewall and security policy', 1]]]] },
      { g: 'B', stem: '', parts: [['Define cybercrime. Briefly explain social engineering, cyberbullying and credit card fraud.', [['Crime in which a computer or network is the tool or target', 1], ['Social engineering: tricking people into giving secrets', 1], ['An example, such as phishing or a false call', 1], ['Cyberbullying: hurting or threatening a person again and again online', 1], ['Credit card fraud: using stolen card details to buy things', 1]]]] },
      { g: 'B', stem: '', parts: [['Do all hackers want to do harm? Explain the types of hackers.', [['No: it depends on permission and aim', 1], ['White hat: has permission, finds and reports weak points', 1], ['Black hat: breaks in to steal or damage', 1], ['Grey hat: no permission, no bad intent, still illegal', 1], ['Another type, such as script kiddie or hacktivist', 1]]]] },
      { g: 'B', stem: '', parts: [['What are encryption and decryption? How do they protect information?', [['Encryption: data changed into a secret form with a key', 1], ['Decryption: changed back with a key', 1], ['Without the key it cannot be read: confidentiality', 1], ['A hash shows changes: integrity', 1]]], ['Write one difference between symmetric and asymmetric encryption.', [['One shared key; a pair of public and private keys', 1]]]] },
      { g: 'B', stem: '', parts: [['A website becomes very slow and real users cannot open it because of a flood of requests. Name this attack and explain how it works.', [['Denial of service (DoS or DDoS)', 1], ['Many infected computers, a botnet, send requests together', 1]]], ['Suggest three solutions.', [['Firewall and limits on requests from one address', 1], ['Extra servers and bandwidth', 1], ['Services that filter traffic; updated devices', 1]]]] },
      { g: 'B', stem: '', parts: [['What is spam? How is it harmful?', [['Unwanted messages sent to many people', 1], ['Wastes time and space, may carry malware or phishing links', 1]]], ['Write three ways to reduce spam.', [['Use the spam filter and mark messages', 1], ['Do not reply or click', 1], ['Do not write your address in public places', 1]]]] }],
    doubts: [
      ['Is every hacker a criminal?', 'hacker sabai criminal ho ethical hacking', 'Was there permission?', ['Breaking in without permission is a crime.', 'Testers hired by the owner look for weak points.', 'They are called ethical or white-hat hackers.'], 'No. With the written permission of the owner it is a job. Without permission it is a crime, even if nothing is stolen.', ['A student opens a teacher’s account “for fun”. Is it a crime?', 'Yes. It is access without permission.'], 'crime'],
      ['Virus, worm, Trojan: how do I remember them?', 'virus worm trojan farak samjhine', 'How does each one travel?', ['Virus: needs a body (a file), like a flu virus.', 'Worm: crawls by itself.', 'Trojan: a gift with enemies inside, as in the Greek story.'], 'A virus needs a file, a worm needs only a network, and a Trojan needs your trust.', ['Which one does not copy itself?', 'The Trojan horse.'], 'malware'],
      ['Is antivirus alone enough?', 'antivirus matra le pugcha surakshit', 'Can it stop you from giving your password?', ['New malware may not be in its list.', 'It cannot stop fraud by phone.', 'It cannot bring back lost files.'], 'No. You also need updates, backup, strong passwords and care.', ['What brings back files after a disk failure?', 'A backup.'], 'protect'],
      ['Why must passwords be different on each site?', 'password sabai thau eutai kina nahune', 'What if one site loses its list?', ['Attackers try the stolen password on other sites.', 'One weak site then opens your mail and bank.'], 'Because one stolen list would open all your accounts. At least email and bank need their own passwords.', ['Which account is the most important? Why?', 'Email, because other passwords are reset through it.'], 'protect'],
      ['Is encryption the same as a password?', 'encryption ra password eutai ho', 'Which one hides the data itself?', ['A password controls who may enter.', 'Encryption scrambles the data.', 'A stolen disk without encryption can still be read.'], 'No. A password guards the door; encryption hides the contents.', ['What turns cipher text back to plain text?', 'Decryption with the key.'], 'more-threats'],
      ['What is the difference between a threat and a vulnerability?', 'threat vulnerability risk farak kamjori khatara', 'Which one is the thief, and which one is the open window?', ['Threat: what may cause harm (the thief).', 'Vulnerability: the weakness (the open window).', 'Risk: the chance and size of the loss.'], 'A threat is a possible cause of harm. A vulnerability is a weakness that lets the threat succeed.', ['An old program without updates: threat or vulnerability?', 'Vulnerability.'], 'cia'],
      ['Someone is troubling me online. What shall I do?', 'online bullying facebook dhamki photo blackmail kasle help cyber bureau', 'Did you save the proof?', ['It is not your fault. Do not pay and do not send anything more.', 'Take screenshots with names, dates and links.', 'Block the person after saving the proof.', 'Tell a parent, a teacher or another adult you trust.', 'Report to the Cyber Bureau or the nearest police office.'], 'Keep the evidence, tell an adult you trust, and report it. The police deal with such cases every day.', ['Should you delete the messages first?', 'No. They are evidence.'], 'crime']],
    lab: { h: 'How long does a password live?', p: 'Which helps more: one more kind of character or three more places?', v: [['l', 'Length', 4, 16, 1, 6, ''], ['c', 'Characters (small, + capital, + digits, + signs)', 0, 3, 1, 0, '']],
      out: v => { const x = COMP.pass(v); return [['Kinds of characters', x.kinds], ['Possible passwords', x.count], ['Time to try all', x.time]]; }, say: v => COMP.pass(v).say },
    acts: [
      { t: 'sort', h: 'Safe or fraud?', p: 'You get these messages. What do you think?', bins: ['Looks safe', 'Likely fraud'], items: [['“Your parcel is waiting. Pay Rs 50 at this short link.”', 1, 'You expect no parcel, and the link hides its address.'], ['Your teacher tells the date of the exam in the class group', 0, 'Nothing secret is asked.'], ['“Bank: account closed today. Reply with your PIN.”', 1, 'Hurry and a secret: two clear signs.'], ['A code arrives just after you tried to log in', 0, 'You asked for it. Do not give it to anyone.'], ['“You won a phone! Send your citizenship photo.”', 1, 'They want your identity.'], ['A caller asks you to read out the OTP you just got', 1, 'Nobody has a right to your OTP.']] },
      { t: 'match', h: 'Threat and protection', p: 'Match the best protection.', pairs: [['Disk failure', 'Backup'], ['Someone listens on the network', 'Encryption'], ['Stolen password', 'Two-factor authentication'], ['Unwanted network traffic', 'Firewall'], ['Infected file', 'Antivirus']] }]
  });

  U({
    sub, id: 'cyber-law', title: 'Cyber law and ethics', art: '⚖️', code: 'CDC contents 8, society, ethics and law',
    out: 'Explain digital society, computer ethics, intellectual property, digital signature, cyber law and ICT policy in Nepal.',
    why: 'Cyber law in Nepal, digital signature and computer ethics are favourite short questions of this unit.',
    one: ['Ethics asks “is it right?”. Law asks “is it allowed?”, and it can punish.', 'Digital signature: lock with your private key, open with your public key.'],
    frames: [[{ s: 2, m: 0, k: 1 }, 'The sender locks the hash with a private key'], [{ s: 4, m: 0, k: 1 }, 'Both hashes are the same: the sign is true'], [{ s: 4, m: 1, k: 1 }, 'One letter was changed: the sign fails']],
    s: [
      { id: 'society', h: 'Digital society and computer ethics', d: 'How to be a good neighbour online.', k: [['Digital society', 'A society in which much of work, learning, trade and contact is done with digital technology.'], ['Computer ethics', 'Moral rules for the right use of computers.'], ['Digital literacy', 'The ability to find, judge, make and share information with digital devices safely.'], ['Digital footprint', 'The traces that you leave on the internet.']], b: [
        ['p', 'Paying by phone, getting a report in the Nagarik App, reading a class note in a group: each is a small part of a <b>digital society</b>. The law cannot watch every click, so such a society also needs people who behave well when nobody is looking. That is the work of <b>computer ethics</b>.'],
        ['h', 'What computer ethics covers'],
        ['p', 'Computer ethics is a set of moral standards for how we <b>use</b>, <b>make</b> and <b>manage</b> information technology.'],
        ['table', ['Area', 'Question', 'Good practice'], [['Privacy', 'May I look?', 'ask before you read, take or share'], ['Accuracy', 'Is it true?', 'check before you share, correct mistakes'], ['Property', 'Whose is it?', 'buy or use free licences, name the source'], ['Access', 'Who is left out?', 'make sites usable for blind users and slow phones'], ['Effect on people', 'What will my program do?', 'think of jobs, children and safety']]],
        ['h', 'Ten commandments of computer ethics'],
        ['p', 'The Computer Ethics Institute (USA) wrote them in 1992. In simple words:'],
        ['list', ['1. Do not use a computer to harm other people.', '2. Do not disturb other people’s computer work.', '3. Do not look secretly into other people’s files.', '4. Do not use a computer to steal.', '5. Do not use a computer to spread lies.', '6. Do not copy or use software that you have not paid for.', '7. Do not use other people’s computers or accounts without permission.', '8. Do not take the ideas and work of others as your own.', '9. Think about the effect on society of the programs you make.', '10. Use a computer with care and respect for others.']],
        ['tip', 'Remember them in four groups', '<b>People:</b> 1, 5, 10. <b>Files and work:</b> 2, 3, 7. <b>Property:</b> 4, 6, 8. <b>Society:</b> 9.'],
        ['h', 'Ethics and law'],
        ['table', ['Point', 'Ethics', 'Law'], [['Comes from', 'conscience, society, profession', 'the state'], ['If you break it', 'shame, loss of trust', 'fine or prison'], ['Written down?', 'not always', 'yes, in an Act'], ['Example', 'not laughing at a bad photo', 'not publishing a private photo']]],
        ['worked', 'Ethics, law, or both?', '(i) You read your brother’s chat while he sleeps. (ii) You sell copies of a new film. (iii) You write a rude but harmless comment.', [['(i) Against ethics, and it can be a legal matter', 'Privacy is a right, and messages are protected by law.'], ['(ii) Against both', 'It breaks the Copyright Act 2059.'], ['(iii) Mostly ethics', 'But repeated insults or threats become an offence.']]],
        ['h', 'Digital literacy'],
        ['p', 'Roads are useless to a person who cannot walk or drive. In the same way online services are useless to people who cannot use them. That is why digital literacy is called the <b>backbone</b> of a digital society.'],
        ['list', ['Using a device and common apps.', 'Finding information and judging if it is true.', 'Making a document, form or picture, and sharing it politely.', 'Protecting passwords, money and private data.', 'Respecting copyright.']],
        ['h', 'Corporate social responsibility (CSR)'],
        ['p', 'CSR is the idea that a company should also work for <b>society and the environment</b>, not only for profit. An IT company can recycle e-waste, save electricity in its data centre, guard the data of its users, teach computer skills in public schools and make products that people with disabilities can use. The company gains too: people trust it.'],
        ['mistake', '“It is legal, so it is right”', 'Law is the lowest limit. An act can be legal and still be unkind or unfair.'],
        ['check', 0], ['check', 1], ['check', 14], ['check', 15]] },
      { id: 'ict-impact', h: 'ICT in daily life and the digital society', d: 'Who takes part, what changes, and what is hard.', k: [['ICT', 'Information and communication technology.'], ['Stakeholder', 'A person or group that takes part in or is affected by something.'], ['Digital divide', 'The gap between people who can use digital technology and people who cannot.'], ['Netiquette', 'Good manners on the internet.']], b: [
        ['p', 'When the question says “How has ICT changed daily activities?”, take one field at a time, and write one good effect and one bad effect.'],
        ['table', ['Field', 'Good effect', 'Bad effect'], [['Education', 'online classes, e-books, quick results', 'copying, less attention'], ['Business', 'online shops, digital payment, accounts', 'fraud, small shops lose customers'], ['Security', 'CCTV, biometrics, alarms', 'cyber attacks, too much watching'], ['Transport', 'GPS, ride booking, e-tickets', 'dependence on network and phone'], ['Entertain\u00ADment', 'streaming, games, own videos', 'addiction, less sleep'], ['Health', 'reports online, advice from far away', 'false medical advice, leaked records'], ['Farming', 'prices and weather by phone', 'useless without network or skill']]],
        ['h', 'Stakeholders of the digital society'],
        ['table', ['Stakeholder', 'Role'], [['Citizens', 'use the services, behave responsibly'], ['Government', 'makes laws and policies, gives online services'], ['Businesses and banks', 'sell and pay online, protect customer data'], ['Service providers', 'give internet and telephone (ISPs, telecom)'], ['Developers', 'make safe and useful programs'], ['Schools and colleges', 'teach digital skills'], ['Media and civil society', 'inform people and speak for their rights']]],
        ['h', 'Challenges'],
        ['list', ['<b>Digital divide</b> between city and village, rich and poor, young and old.', '<b>Privacy loss:</b> apps collect more than they need.', '<b>Cybercrime</b> and weak security.', '<b>False information</b> that travels faster than the correction.', '<b>Jobs change:</b> some work disappears, new skills are needed.', '<b>Health:</b> addiction, eye strain, less sleep.', '<b>E-waste:</b> old devices contain harmful metals.']],
        ['h', 'What makes it better'],
        ['p', '<b>Netiquette</b> is politeness online: no capital letters all the time, no spam, think before you post. <b>Digital citizenship</b> is responsible use of technology. <b>Green computing</b> saves power, repairs and recycles devices, and prints less.'],
        ['mistake', 'Digital divide is not only about devices', 'A person with a phone but without network, money for data or the skill to use it is also on the wrong side of the gap.'],
        ['check', 8], ['check', 9]] },
      { id: 'ip', h: 'Intellectual property', d: 'A song can be stolen, and the owner still has it.', k: [['Intellectual property', 'Something made by the mind, such as a book, song, program, invention or logo.'], ['Copyright', 'The right of an author to decide who may copy the work.'], ['Patent', 'The right of an inventor to decide who may make and sell the invention for a fixed time.'], ['Trademark', 'A word, sign or picture that marks the goods of one company.'], ['Plagiarism', 'Using another person’s words or ideas as your own.']], b: [
        ['p', 'If somebody takes your bicycle, you see that it is gone. If somebody copies your program, you still have it, but you may lose the money and the credit. So the law gives the creator <b>rights</b>. They are called intellectual property rights (IPR).'],
        ['fig', D(440, 190, 'Intellectual property divides into copyright and industrial property. Industrial property divides into patent, design and trademark.', [['r', 130, 14, 180, 32, 'key', 1], ['t', 220, 35, 'intellectual property', 'key'], ['l', 180, 46, 90, 72, 'ink'], ['l', 260, 46, 320, 72, 'ink'], ['r', 30, 72, 120, 32, 'example', 1], ['t', 90, 93, 'copyright', 'example'], ['r', 235, 72, 170, 32, 'formula', 1], ['t', 320, 93, 'industrial property', 'formula'], ['l', 270, 104, 218, 134, 'ink'], ['l', 320, 104, 306, 134, 'ink'], ['l', 370, 104, 388, 134, 'ink'], ['r', 178, 134, 74, 32, 'formula'], ['t', 215, 155, 'patent'], ['r', 266, 134, 74, 32, 'formula'], ['t', 303, 155, 'design'], ['r', 350, 134, 84, 32, 'formula'], ['t', 392, 155, 'trademark'], ['t', 90, 124, 'art, books, software']]), 'Copyright is for works. Industrial property is for trade and industry.'],
        ['table', ['Right', 'Protects', 'Example', 'Time in Nepal'], [['Copyright', 'books, music, films, software', 'a song on YouTube', 'life of the author and 50 years'], ['Patent', 'inventions', 'a new kind of pump', '7 years, renewed at most 2 times'], ['Trademark', 'names and signs of companies', 'a logo on noodles', '7 years, renewed again and again'], ['Design', 'the shape or look of a product', 'the shape of a bottle', '5 years, renewed at most 2 times']]],
        ['worked', 'How long can a patent last in Nepal?', 'It is registered for 7 years and renewed as often as the law allows.', [['7 + 7 + 7 = 21 years', 'First term and two renewals.'], ['Design: 5 + 5 + 5 = 15 years', 'The same method.'], ['After that everybody may use it', 'The idea becomes free for society.']]],
        ['h', 'Why countries need these laws'],
        ['list', ['The creator can <b>earn</b> from the work, so people continue to create.', 'Companies invest in <b>research</b> because others cannot copy it at once.', 'Buyers are protected from <b>false goods</b> with a copied logo.', 'Foreign companies bring <b>technology and investment</b> where rights are safe.', 'Old culture, music and local knowledge are respected.']],
        ['h', 'The laws of Nepal'],
        ['p', 'Works of art, writing and <b>computer programs</b> are protected by the <b>Copyright Act 2059</b> (2002 AD). You need not register a work to have copyright. Inventions, designs and trademarks are under the <b>Patent, Design and Trademark Act 2022 BS</b> (1965 AD), and these must be registered.'],
        ['p', 'A person who breaks copyright for the first time can be fined Rs 10 thousand to Rs 1 lakh, or put in prison for up to 6 months, or both. The copies are taken away and the owner can ask for compensation. The Act does allow short quotations, small parts for teaching with the source named, and one backup copy of a program you own.'],
        ['h', 'Piracy and plagiarism'],
        ['table', ['Point', 'Software piracy', 'Plagiarism'], [['What is taken', 'the right to copy', 'the credit'], ['Example', 'one licence, twenty computers', 'a friend’s project with your name'], ['How to avoid', 'buy, or use free and open source programs', 'write in your own words and name the source']]],
        ['mistake', '“It was on Google, so it is free”', 'A picture on the internet has an owner. Look for a free licence, or ask.'],
        ['check', 2], ['check', 12], ['check', 16]] },
      { id: 'signature', h: 'Cryptography and digital signature', d: 'Better than ink: it knows if one letter was changed.', k: [['Cryptography', 'The science of protecting information by writing it in a secret form.'], ['Digital signature', 'A code made with the private key of the sender. It proves who sent a document and that it was not changed.'], ['Private key', 'A secret key known only to its owner.'], ['Public key', 'The matching key that everyone may know.'], ['Hash', 'A short code calculated from a whole message. A small change in the message gives a different hash.'], ['Certifying authority', 'An office with a licence to check people and give digital signature certificates.']], b: [
        ['p', 'On paper, your signature says “I agree”. A computer file has no paper. How can a bank know that the file came from you, and that nobody changed Rs 5,000 to Rs 50,000 on the way? <b>Cryptography</b> answers both.'],
        ['h', 'Two kinds of cryptography'],
        ['table', ['Symmetric', 'Asymmetric (public key)'], [['One secret key locks and unlocks', 'A pair of keys: a public key and a private key'], ['The key must be sent secretly to the other person', 'The public key can be given to anyone; the private key is never shared'], ['Fast, good for large data', 'Slower, used for small data, keys and signatures'], ['AES, DES', 'RSA, ECC']]],
        ['table', ['I want to', 'I use', 'The other person uses'], [['send Sita a secret', 'Sita’s public key', 'Sita’s private key'], ['sign my letter', 'my private key', 'my public key']]],
        ['h', 'Hash function'],
        ['p', 'A <b>hash function</b> turns a message of any length into a short code of fixed length, like a fingerprint. The same message always gives the same hash. A small change gives a very different hash. Nobody can work back from the hash to the message.'],
        ['h', 'How a digital signature works'],
        ['fig', D(440, 236, 'The sender makes a hash and locks it with the private key. The receiver opens it with the public key, makes a new hash and compares.', [['t', 60, 22, 'SENDER', 'key'], ['r', 14, 34, 92, 34, 'ink'], ['t', 60, 56, 'document'], ['a', 108, 51, 150, 51, 'ink'], ['r', 154, 34, 78, 34, 'example', 1], ['t', 193, 56, 'hash', 'example'], ['a', 234, 51, 318, 51, 'key'], ['t', 276, 42, 'private key', 'key'], ['r', 322, 34, 104, 34, 'key', 1], ['t', 374, 56, 'signature', 'key'], ['a', 60, 70, 60, 140, 'dim', 1], ['a', 374, 70, 374, 140, 'dim', 1], ['t', 216, 108, 'both are sent', 'dim'], ['t', 60, 224, 'RECEIVER', 'formula'], ['r', 14, 144, 92, 34, 'ink'], ['t', 60, 166, 'document'], ['a', 108, 161, 130, 161, 'ink'], ['r', 134, 144, 64, 34, 'example', 1], ['t', 166, 166, 'hash A', 'example'], ['r', 224, 144, 64, 34, 'example', 1], ['t', 256, 166, 'hash B', 'example'], ['r', 332, 144, 94, 34, 'key', 1], ['t', 379, 166, 'signature', 'key'], ['a', 330, 161, 292, 161, 'formula'], ['t', 336, 196, 'opened with public key', 'formula'], ['t', 211, 166, '=?', 'mistake'], ['t', 211, 214, 'same: the signature is true', 'formula']]), 'The document is not hidden. Only the hash is locked.'],
        ['steps', ['The computer makes a <b>hash</b> of the document.', 'The sender locks (encrypts) the hash with the <b>private key</b>. This is the signature.', 'Document and signature are sent together.', 'The receiver opens the signature with the sender’s <b>public key</b> and gets the hash.', 'The receiver makes a new hash of the document. If both are the same, the signature is true.']],
        ['key', 'What it proves', '<b>Who</b> signed (authentication), that it was <b>not changed</b> (integrity), and that the signer <b>cannot deny</b> it (non-repudiation). It does not hide the text.'],
        ['table', ['Point', 'Signature with ink', 'Digital signature'], [['Looks', 'always the same', 'different for each document'], ['Can be copied', 'yes, by practice', 'no, without the private key'], ['Shows a later change', 'no', 'yes'], ['Checked by', 'the eye', 'a computer']]],
        ['h', 'Electronic signature and digital signature'],
        ['table', ['Point', 'Electronic signature', 'Digital signature'], [['Meaning', 'any electronic mark that says “I agree”', 'one kind, made with keys and a hash'], ['Examples', 'typed name, scan, a tick in a box', 'signature with a certificate from an authority'], ['Shows a change?', 'usually not', 'always']]],
        ['p', 'So all digital signatures are electronic signatures, but not all electronic signatures are digital signatures.'],
        ['mistake', 'Not a photo of a signature', 'A scanned picture of your name is not a digital signature. Anyone can copy it.'],
        ['h', 'Public key infrastructure (PKI)'],
        ['p', 'Anyone could make a pair of keys and say “I am the bank”. Somebody trusted must check. PKI is the system of offices, certificates and rules that makes public keys <b>trustworthy</b>.'],
        ['list', ['<b>Certifying authority:</b> checks who you are and issues a certificate.', '<b>Digital certificate:</b> a file that joins a name to a public key, signed by the authority.', '<b>List of cancelled certificates:</b> for keys that were lost or stolen.', '<b>In Nepal:</b> the <b>Office of the Controller of Certification</b> gives the licence to certifying authorities.']],
        ['h', 'Is it legally valid?'],
        ['table', ['Place', 'Law'], [['Nepal', 'Electronic Transactions Act 2063: a digital signature has legal value'], ['India', 'Information Technology Act, 2000'], ['USA', 'ESIGN Act, 2000'], ['European Union', 'eIDAS Regulation, 2014: a “qualified” electronic signature equals one by hand']]],
        ['p', '<b>Uses:</b> tax returns, company registration, contracts, bank papers, government letters and proving that a program really comes from its maker.'],
        ['check', 3], ['check', 4], ['check', 13], ['check', 17], ['check', 18], ['check', 19]] },
      { id: 'law', h: 'Cyber law in Nepal', d: 'What can happen after one careless click.', k: [['Cyber law', 'The law about computers, the internet and electronic documents.'], ['Electronic Transactions Act 2063', 'The main cyber law of Nepal. It accepts electronic documents and punishes computer crimes.']], b: [
        ['p', 'Before 2063 BS a contract in an email had no clear legal value, and entering another person’s computer was not clearly a crime. An ordinance came first, in 2061, and then the <b>Electronic Transactions Act 2063</b>. It was authenticated on 22 Mangsir 2063 (8 December 2006). Its English title often shows 2008.'],
        ['h', 'How it differs from traditional law'],
        ['table', ['Point', 'Traditional law', 'Cyber law'], [['Deals with', 'physical acts and things', 'data, networks, electronic documents'], ['Evidence', 'paper, objects, witnesses', 'logs, files, messages'], ['Place', 'mostly one known place', 'can cross many borders'], ['Offender', 'usually near the victim', 'can be hidden and far away'], ['Speed', 'slower', 'harm in seconds, evidence can vanish']]],
        ['p', '<b>Key areas of cyber law:</b> electronic contracts and signatures, cybercrime, privacy and data protection, intellectual property online, and online trade.'],
        ['h', 'Main provisions of the Act of 2063'],
        ['list', ['Electronic records and digital signatures have <b>legal value</b>.', 'Rules for sending and receiving electronic records.', 'A <b>Controller of Certification</b> gives licences to certifying authorities.', 'Rights and duties of people who hold a certificate, such as keeping the private key safe.', 'Government offices may accept forms, payments and documents electronically.', 'Computer offences and <b>punishments</b> (table).', 'A special <b>IT tribunal</b> for these cases; until it is formed, the District Court hears them.']],
        ['table', ['Offence (section)', 'Highest punish\u00ADment'], [['Stealing, destroying or changing source code (44)', '3 years in prison, or Rs 2 lakh, or both'], ['Access without permission (45)', '3 years, or Rs 2 lakh, or both'], ['Damage to a computer or information system (46)', '3 years, or Rs 2 lakh, or both'], ['Publishing illegal material online (47)', '5 years, or Rs 1 lakh, or both'], ['Giving out confidential information (48)', '2 years, or Rs 1 lakh, or both'], ['Computer fraud (52)', '2 years, or Rs 1 lakh, or both, and the gain is taken back'], ['Planning, trying or pushing others to do it (53)', '6 months, or Rs 50 thousand, or both'], ['Helping the offender (54)', 'half of the main punishment']]],
        ['tip', 'How to remember', '<b>44, 45, 46</b> are the same: 3 years or 2 lakh. <b>47</b> has the longest prison term: 5 years. These are the highest limits; the court decides the real one. Books differ: some English copies print Rs 2,000 for section 46 and Rs 10,000 for section 48, but the Nepali text of the Act says Rs 2 lakh and Rs 1 lakh.'],
        ['worked', 'Which section?', '(i) Ram guesses the password of a college server and only looks around. (ii) Hari deletes the records of his old office to cause loss. (iii) Gita uses another person’s card details to take money.', [['(i) Section 45', 'Entering without permission is enough, even without damage.'], ['(ii) Section 46', 'He damaged an information system on purpose.'], ['(iii) Section 52', 'Computer fraud. The money must also be returned.']]],
        ['h', 'Hacking and cyber-espionage'],
        ['p', '<b>Cyber-espionage</b> is spying on the computers of a state or company. A hacker may say “I only wanted to show the weak point”. Ethics asks for <b>permission first</b>, no harm, no copying of private data and an honest report to the owner. The law asks only: did you have permission? Without it, section 45 applies.'],
        ['p', 'A new <b>Information Technology and Cyber Security Bill</b> was passed by the House of Representatives in August 2025, but it did not become an Act: it lapsed when the House was dissolved in September 2025. Until a new Act comes into force, the Act of 2063 is the law. Ask your teacher for the latest position.'],
        ['tip', 'Small acts, large trouble', 'Sharing an insulting post or a private photo can also be punished. “I only forwarded it” is not a good defence.'],
        ['check', 5], ['check', 6], ['check', 11], ['check', 20]] },
      { id: 'policy', h: 'ICT and security policies of Nepal', d: 'A plan says where to go. A law says what you must not do.', k: [['ICT policy', 'The plan of the government for the development and use of information and communication technology.']], b: [
        ['p', 'A <b>policy</b> gives aims and direction. It cannot send anybody to prison. An <b>Act</b> is passed by parliament and can. The exam likes both, so learn the names with their years.'],
        ['table', ['Policy', 'Year', 'Main idea'], [['IT Policy', '2057 BS (2000)', 'the first: put Nepal on the world map of IT within five years'], ['ICT Policy', '2072 BS (2015)', 'a society and economy based on information and knowledge'], ['Digital Nepal Framework', '2076 BS (2019)', '1 country, 8 sectors, 80 digital projects'], ['National Cyber Security Policy', '2080 BS (2023)', 'a safe and reliable cyberspace']]],
        ['h', 'IT Policy 2057'],
        ['list', ['Make IT available to the public and increase jobs.', 'Build a knowledge-based society.', 'Set up knowledge-based industries.', 'Teach computers from school level, and take the internet to villages.']],
        ['h', 'ICT Policy 2072'],
        ['p', 'Its <b>vision</b> is to change Nepal into an information and knowledge-based society and economy. It set aims for the year 2020:'],
        ['table', ['Aim', 'Target by 2020'], [['Digital literacy', '75% of people'], ['Broadband access', '90% of people'], ['Government services to citizens online', '80%'], ['Share of ICT in the economy (GDP)', 'at least 7.5%']]],
        ['p', '<b>Areas of the policy:</b> human resources, ICT in education, health, farming and tourism, the ICT industry, e-government, e-commerce, telecom networks, cloud computing, access for villages, women and people with disabilities, e-waste, and trust and security.'],
        ['h', 'Digital Nepal Framework'],
        ['p', 'The 8 sectors are digital foundation, agriculture, health, education, energy, tourism, finance and urban infrastructure.'],
        ['tip', 'Eight sectors', 'Think of a person’s day: wakes up in the <b>city</b>, switches on the <b>light</b>, eats <b>rice</b>, goes to <b>college</b>, pays a <b>bill</b>, visits a <b>doctor</b>, plans a <b>trek</b>, and does it all on the <b>network</b>.'],
        ['h', 'Information security: which rules exist?'],
        ['list', ['<b>National Cyber Security Policy 2080:</b> better laws, protection of important systems, skilled people, public awareness, emergency response teams, cooperation with other countries.', '<b>Electronic Transactions Act 2063</b> and its Rules of 2064.', '<b>Individual Privacy Act 2075:</b> protects personal information.', '<b>Copyright Act 2059:</b> protects software and other works.']],
        ['mistake', 'Policy 2072 is not the cyber law', 'If the question is “cyber law”, write the Electronic Transactions Act. If it is “ICT policy”, write 2072.']] },
      { id: 'borders', h: 'Privacy, crime across borders and help for victims', d: 'Three countries in one crime.', k: [['Jurisdiction', 'The power of a court or country to decide a case.'], ['GDPR', 'General Data Protection Regulation, the data protection law of the European Union.'], ['Extradition', 'Sending a suspected person to another country for trial.']], b: [
        ['h', 'Cybercrime across borders'],
        ['p', 'A person in one country uses a server in a second country to cheat you in Nepal. Whose police should act?'],
        ['table', ['Challenge', 'Why it is hard'], [['Jurisdiction', 'which court may hear the case?'], ['Different laws', 'an act can be a crime here and allowed there'], ['Evidence', 'it is on foreign servers and can be deleted quickly'], ['Hidden offender', 'false names, borrowed addresses'], ['Arrest', 'needs extradition, which is slow']]],
        ['p', '<b>What countries do:</b> make similar laws, share evidence, work through Interpol, and sign treaties. The first international treaty on cybercrime is the <b>Budapest Convention</b> (signed in 2001, in force from 2004). The Nepali Act also covers an offence done from abroad when the computer attacked is in Nepal (section 55).'],
        ['h', 'GDPR and personal data'],
        ['p', 'The <b>GDPR</b> applies since 25 May 2018. It covers any organization in the world that offers goods or services to people in the EU or handles their data for this. So a Nepali trekking company with European customers must also think about it.'],
        ['table', ['Stage', 'What the GDPR asks'], [['Collecting', 'a lawful reason, such as clear consent or a contract; take only what is needed'], ['Processing', 'use it only for the stated purpose; be open and accurate'], ['Storing', 'keep it safe and only as long as needed'], ['Rights of people', 'see, correct, move and erase their data, or object'], ['After a breach', 'report within 72 hours'], ['Penalty', 'up to €20 million or 4% of yearly world turnover, whichever is higher']]],
        ['worked', 'How large can the fine be?', 'A company has a yearly world turnover of €800 million.', [['4% of 800 = €32 million', 'This is more than €20 million.'], ['Highest fine: €32 million', 'The higher of the two amounts counts.']]],
        ['p', 'In Nepal the <b>Individual Privacy Act 2075</b> protects body, home, letters, messages and personal data. Breaking it can bring up to 3 years in prison, or a fine of up to Rs 30 thousand, or both.'],
        ['h', 'Victims of bullying, harassment and defamation'],
        ['p', '<b>Defamation</b> is hurting a person’s good name with false statements. Online it spreads further and stays longer.'],
        ['table', ['Harm', 'Law that can apply'], [['Insult, hate or obscene posts', 'section 47 of the Act of 2063'], ['Private photo or message shared', 'Individual Privacy Act 2075, Penal Code 2074'], ['Threats and false statements', 'Penal Code 2074'], ['Fake account, entering an account', 'section 45 of the Act of 2063'], ['Victim is a child', 'also the Children’s Act 2075']]],
        ['steps', ['Do not answer and do not delete.', 'Save screenshots with links, names and dates.', 'Block the person and report the post to the platform.', 'Tell a parent, a teacher or someone you trust.', 'Complain to the Cyber Bureau of Nepal Police or the nearest police office. Go soon: there are time limits.', 'The court can punish the offender and order compensation.']],
        ['mistake', '“The internet has no law”', 'The same acts that are wrong in the street are wrong online, and online they leave evidence.'],
        ['check', 7], ['check', 10], ['check', 21]] }],
    quiz: [
      ['The gap between people who can and cannot use digital technology is called', ['digital divide', 'For example between city and village.'], ['digital signature', 'This proves who sent a document.'], ['digital footprint', 'These are your traces online.'], ['digital wallet', 'This keeps money on a phone.']],
      ['Which is against computer ethics?', ['Reading a friend’s messages without asking', 'Privacy must be respected.'], ['Giving the source of a picture', 'This is right.'], ['Using open source software', 'This is allowed. Its licence lets anyone use and share it.'], ['Reporting a weak point to the owner', 'This is helpful.']],
      ['The right of a writer over a book is', ['copyright', 'It also protects software.'], ['a patent', 'This is for inventions.'], ['a trademark', 'This is for names and signs.'], ['a licence plate', 'This is for vehicles.']],
      ['A digital signature is made with the', ['private key of the sender', 'Only the sender has it.'], ['public key of the sender', 'This is for checking.'], ['public key of the receiver', 'This is for secret messages.'], ['password of the email', 'It is not part of the method.']],
      ['What does a digital signature NOT do?', ['Hide the text from others', 'Encryption of the message does this.'], ['Show who signed', 'It does this. It proves who signed (authentication).'], ['Show a later change', 'It does this. Any change breaks the signature (integrity).'], ['Stop the sender from denying it', 'It does this. The sender cannot deny signing (non-repudiation).']],
      ['The main cyber law of Nepal is the', ['Electronic Transactions Act 2063', 'It was authenticated in December 2006; its English title often shows 2008.'], ['IT Policy 2057', 'This is a policy, not an act.'], ['Copyright Act 2059', 'This protects creative works.'], ['Digital Nepal Framework', 'This is a plan.']],
      ['Highest prison term for access without permission under section 45 is', ['3 years', 'Or a fine of up to Rs 2 lakh, or both.'], ['5 years', 'This is for publishing illegal material (section 47).'], ['6 months', 'It is longer.'], ['10 years', 'It is less.']],
      ["The GDPR is", ["the European Union law that protects people’s personal data", "General Data Protection Regulation (2018): it applies to anyone handling data of people in the EU."], ["Nepal’s Electronic Transactions Act", "That Act is a law of Nepal, made in 2063 BS."], ["a computer virus", "It is a law."], ["a web programming language", "It is a law about data protection."]],
      ['Good manners on the internet are called', ['netiquette', 'From network and etiquette.'], ['plagiarism', 'That is using another person’s work as your own.'], ['phishing', 'That is a fraud.'], ['copyright', 'That is a legal right.']],
      ['Saving power and recycling old computers is', ['green computing', 'It reduces harm to the environment.'], ['cloud computing', 'That is using services over the internet.'], ['mobile computing', 'That is computing while moving.'], ['grid computing', 'That joins many computers for one job.']],
      ['Spying on the computers of another state or company is', ['cyber-espionage', 'Espionage means spying.'], ['netiquette', 'That is polite behaviour.'], ['copyright', 'That protects works.'], ['e-governance', 'That is government service online.']],
      ['The law of Nepal that accepts digital signatures is the', ['Electronic Transactions Act 2063', 'It is called the cyber law.'], ['Copyright Act 2059', 'It protects works of authors.'], ['Patent, Design and Trademark Act 2022', 'It protects inventions and marks.'], ['Individual Privacy Act 2075', 'It protects personal information.']],
      ['Copying another person’s writing and presenting it as your own is', ['plagiarism', 'It takes credit dishonestly.'], ['patenting', 'That registers an invention.'], ['encryption', 'That hides data.'], ['netiquette', 'That is good manners online.']],
      ['A digital signature is made with the sender’s', ['private key', 'Only the owner has it.'], ['public key', 'It is used to check the signature.'], ['password of the receiver', 'The receiver’s password is not used.'], ['IP address', 'It identifies a device, not a person.']],
      ['A company that recycles old computers and runs free computer classes for villagers shows', ['corporate social responsibility', 'It works for society and nature, not only for profit.'], ['plagiarism', 'That is claiming the work of another person.'], ['non-repudiation', 'That means a signer cannot deny the signature.'], ['software piracy', 'That is copying software without a licence.']],
      ['The first idea in the ten commandments of computer ethics is that a computer must not be used to', ['harm other people', 'All the other rules grow from this one.'], ['play games', 'Games are not against ethics.'], ['earn money', 'Honest business is allowed.'], ['write letters', 'This is a normal use.']],
      ['Copyright in Nepal normally protects a book for the life of the author and', ['50 years after death', 'Section 14 of the Copyright Act 2059.'], ['7 years after death', 'Seven years is the first term of a patent or a trademark.'], ['5 years after death', 'Five years is the first term of a design.'], ['1 year after death', 'The family is protected for much longer.']],
      ['Which statement is true?', ['Every digital signature is an electronic signature', 'It is the special kind made with keys and a hash.'], ['Every electronic signature is a digital signature', 'A typed name is electronic but uses no keys.'], ['A scanned signature is made with a private key', 'It is only a picture.'], ['A digital signature hides the document', 'It only proves the signer and the content.']],
      ['Two people get the same document. One letter differs. Their hashes will', ['be different', 'Even a small change gives another hash.'], ['be the same', 'Then a change could not be found.'], ['show which letter changed', 'A hash only shows that something changed, not what.'], ['open the document', 'A hash cannot be turned back into the text.']],
      ['Who licenses the certifying authorities in Nepal?', ['the Controller of Certification', 'The office was made by the Electronic Transactions Act.'], ['the Cyber Bureau', 'It investigates crimes.'], ['any bank', 'A bank uses certificates; it does not license authorities.'], ['the Registrar of Copyright', 'This office deals with creative works.']],
      ['Under section 52 of the Act of 2063, cheating with a computer (computer fraud) can bring up to', ['2 years in prison, or Rs 1 lakh, or both', 'The gain from the fraud is also taken back.'], ['5 years in prison, or Rs 1 lakh, or both', 'This is section 47, illegal material.'], ['3 years in prison, or Rs 2 lakh, or both', 'This is for sections 44, 45 and 46.'], ['6 months in prison, or Rs 50 thousand, or both', 'This is section 53, helping to plan or trying.']],
      ['The difficult question “which country’s court may hear this case?” is a question of', ['jurisdiction', 'The offender, server and victim may be in three countries.'], ['encryption', 'That is about hiding data.'], ['netiquette', 'That is about good manners.'], ['copyright', 'That is about creative works.']]
    ],
    cards: [['Main cyber law of Nepal?', 'Electronic Transactions Act 2063 BS'], ['Who gives licences to certifying authorities?', 'The Controller of Certification (Office of the Controller of Certification)'], ['Year of the first IT policy of Nepal?', '2057 BS (2000 AD)'], ['What is plagiarism?', 'Using another person’s work as your own'], ['Which key checks a digital signature?', 'The public key of the sender'], ['How many sectors in the Digital Nepal Framework?', '8'], ["What is digital literacy?", "Using devices and the internet to find, judge, create and share information safely and responsibly."], ["What does a certifying authority do in PKI?", "Checks identity and issues digital certificates that bind a name to a public key."], ["Why is cybercrime jurisdiction hard?", "Offender, servers and victim may be in different countries with different laws."], ["Aim of Nepal’s National Cyber Security Policy 2080?", "To make the country’s cyberspace safe and reliable (laws, protecting key systems, skilled people, awareness, cooperation)."], ["CSR in IT companies, one example?", "Recycling e-waste (also protecting users’ data, digital literacy programmes)."],
      ['Netiquette', 'Good manners on the internet'], ['Green computing', 'Saving power and recycling devices'],
      ['Full name of ICT and one use in farming?', 'Information and communication technology; market prices and weather by phone'], ['Term of a patent in Nepal?', '7 years, and it can be renewed two times for 7 years each'], ['Three types of industrial property?', 'Patent, design and trademark'], ['Section 45 of the Electronic Transactions Act?', 'Access without permission: up to 3 years, or Rs 2 lakh, or both'], ['Section 47 of the Electronic Transactions Act?', 'Publishing illegal material online: up to 5 years, or Rs 1 lakh, or both'], ['What is non-repudiation?', 'The signer cannot later deny having signed'], ['When must a GDPR data breach be reported?', 'Within 72 hours']],
    exam: [
      { g: 'B', stem: '', parts: [['What is a digital signature? Explain how it works and why it is useful.', [['Code that proves the sender and that the document is unchanged', 1], ['Hash of the document is made', 1], ['Hash is locked with the private key', 1], ['Receiver checks with the public key and compares hashes', 1], ['Use: safe online contracts, tax, banking; cannot be denied', 1]]]] },
      { g: 'B', stem: '', parts: [['What is cyber law? Write about cyber law in Nepal.', [['Law about computers, internet and electronic documents', 1], ['Electronic Transactions Act 2063 is the main law', 1], ['Gives legal value to electronic documents and digital signatures', 1], ['Punishes hacking, damage, theft of source code, illegal material', 1], ['One punishment, such as up to 3 years or Rs 2 lakh', 1]]]] },
      { g: 'B', stem: '', parts: [['What is computer ethics? Write any three rules.', [['Moral rules for using computers', 1], ['Do not harm others or look into their files', 1], ['Do not copy software or work without permission', 1], ['Do not spread false information', 1]]], ['What is intellectual property?', [['Creations of the mind protected by law, such as books and software', 1]]]] },
      { g: 'B', stem: '', parts: [['List the stakeholders of a digital society and highlight any three challenges.', [['Citizens and government', 1], ['Businesses and service providers', 1], ['Digital divide', 1], ['Privacy and cyber crime', 1], ['Misinformation or weak digital literacy', 1]]]] },
      { g: 'C', stem: '', parts: [['What is intellectual property? Explain its types.', [['Creations of the mind that the law protects', 1], ['Copyright: books, music, films, software', 1], ['Patent: a new invention for a fixed time', 1], ['Trademark: a name or logo; design: the look of a product', 1]]], ['Why does a country need such laws? Name the Acts of Nepal.', [['The creator is paid, so people keep creating', 1], ['Stops piracy and false goods, protects buyers', 1], ['Copyright Act 2059', 1], ['Patent, Design and Trademark Act 2022', 1]]]] },
      { g: 'C', stem: '', parts: [['Define cyber law. How is it different from traditional law?', [['Law about computers, the internet and electronic documents', 1], ['Traditional law deals with physical acts, places and paper evidence', 1], ['Cyber law deals with electronic evidence and crimes across borders', 1]]], ['Explain the main provisions of the Electronic Transactions Act of Nepal.', [['Electronic records and digital signatures are legally valid', 1], ['Controller of Certification licenses certifying authorities', 1], ['Government offices may use electronic documents', 1], ['Punishes unauthorized access, damage and source code theft', 1], ['One correct punishment, for example section 45: 3 years or Rs 2 lakh or both', 1]]]] },
      { g: 'B', stem: '', parts: [['What are the main aims of ICT Policy 2072 of Nepal?', [['Vision: an information and knowledge based society', 1], ['Broadband access for 90% of people by 2020', 1], ['Digital literacy for 75% of people by 2020', 1], ['80% of services to citizens online', 1], ['Security and trust in the use of ICT, or growth of the ICT industry', 1]]]] },
      { g: 'B', stem: '', parts: [['Why are cross-border cybercrimes difficult to deal with? How can countries work together?', [['Offender, server and victim are in different countries', 1], ['Laws differ from country to country', 1], ['Evidence is on foreign servers and can vanish quickly', 1], ['Treaties, such as the Budapest Convention, and common laws', 1], ['Sharing evidence and sending offenders for trial (extradition)', 1]]]] },
      { g: 'B', stem: '', parts: [['“Digital literacy is the backbone of digital society.” Explain.', [['Meaning: ability to find, judge, make and share information safely', 1], ['People can use online services of government and banks', 1], ['They can find work and learn online', 1], ['They can recognise fraud and false news', 1], ['Without it the digital divide grows', 1]]]] },
      { g: 'B', stem: '', parts: [['A classmate is being insulted again and again on social media. What legal provisions and remedies are available in Nepal?', [['Keep evidence: screenshots, links, dates', 1], ['Report to the platform and block the account', 1], ['Complain to the Cyber Bureau or the nearest police office', 1], ['Section 47 of the Electronic Transactions Act can apply', 1], ['Compensation, or the law on defamation and privacy', 1]]]] }],
    doubts: [
      ['What is a digital footprint, and can I erase it?', 'digital footprint internet ma chhodeko chhap metna milcha', 'What stays behind after you post, search or sign in?', ['Every post, comment, search and sign-in leaves a record.', 'You can delete your own post, but others may have copied it.', 'So think before you share, and check the privacy settings of your accounts.'], 'It is the traces that you leave on the internet. You can make it smaller, but you cannot be sure that it is all gone.', ['Is a photo gone for everybody when you delete your post?', 'No. Someone may have saved or shared it.'], 'society'],
      ['What is the difference between a digital signature and an electronic signature?', 'digital signature ra electronic signature farak scan', 'Can it show a change in the document?', ['Electronic signature: any sign in electronic form, such as a typed name or a scan.', 'Digital signature: made with keys and a hash.', 'Only the second can prove that nothing was changed.'], 'Every digital signature is electronic, but not every electronic signature is digital. The digital one uses a pair of keys.', ['Is a scanned signature a digital signature?', 'No. A scan is only an electronic signature; it has no keys or hash, so it cannot show a change.'], 'signature'],
      ['Why does the sender use the private key and not the public one?', 'private key kina public key haina sign garda', 'Who could make the signature?', ['Everyone has the public key.', 'If it were used, anyone could sign in your name.', 'Only you have the private key.'], 'A signature must be something that only you can make, and that everyone can check. So: private to sign, public to check.', ['And to send you a secret message?', 'The sender uses your public key, and only your private key opens it.'], 'signature'],
      ['Is it a crime to download a film from a free site?', 'film download free site crime ho copyright piracy', 'Did the owner agree?', ['The film is protected by copyright.', 'Copying without permission breaks the law.', 'Such sites also spread malware.'], 'If the owner did not allow it, it is piracy and against the Copyright Act 2059. Use official services or works with a free licence.', ['May you copy a program with an open source licence?', 'Yes, under the rules of its licence.'], 'ip'],
      ['Policy and law: are they the same?', 'policy ra law farak ict policy act', 'Can you go to prison for breaking it?', ['A policy is a plan and direction.', 'A law (Act) gives rights, duties and punishment.'], 'A policy says what the government wants to do. An Act is passed by parliament and can punish.', ['Which one is the ICT Policy 2072?', 'A policy.'], 'policy'],
      ['I only forwarded a private photo. Can that be a crime?', 'arko ko private photo forward share garda apradh huncha', 'Did the person in the photo agree?', ['The photo belongs to the private life of that person.', 'Each person who shares it spreads the harm further.', 'The Individual Privacy Act 2075 and the Penal Code 2074 can apply, not only to the first sender.'], 'Yes, it can. Do not forward it. Tell the person concerned and an adult you trust.', ['Which Act of Nepal protects personal information?', 'The Individual Privacy Act 2075.'], 'borders'],
      ['Why do some books say the cyber law of Nepal is of 2006 and others 2008?', 'cyber law nepal 2006 ki 2008 electronic transaction act 2063 miti', 'When was it signed, and when was it put into English?', ['The Act was authenticated on 22 Mangsir 2063, which is 8 December 2006.', 'The year 2063 BS runs from April 2006 to April 2007.', 'The English translation prints “2063 (2008)” in its title, and many books copy that.'], 'The Act belongs to 2063 BS. It was authenticated on 8 December 2006, but its usual English title says 2008. In the exam write “Electronic Transactions Act 2063”.', ['Which year is safe to write in the exam?', '2063 BS.'], 'law'],
      ['Does digital signature encrypt the whole document?', 'digital signature le document lukaucha encrypt garcha ki gardaina', 'Can a third person read a signed letter?', ['Only the hash is locked with the private key.', 'The document itself travels as it is.', 'To hide it, encrypt the document with the public key of the receiver.'], 'No. A signature proves who and what; encryption hides. You can use both together.', ['Which key do you use to hide a message for Sita?', 'The public key of Sita.'], 'signature']],
    lab: { h: 'Sign a message and try to cheat', p: 'What happens if one letter is changed on the way?', v: [['s', 'Step', 1, 4, 1, 1, ''], ['m', 'Message changed on the way? (no, yes)', 0, 1, 1, 0, ''], ['k', 'Right private key? (no, yes)', 0, 1, 1, 1, '']],
      out: v => { const x = COMP.sign(v); return [['Hash made by the sender', x.h1], ['Hash from the signature', v.s >= 4 ? x.h2 : 'not yet'], ['Hash made by the receiver', v.s >= 4 ? x.h3 : 'not yet'], ['Result', v.s >= 4 ? (x.ok ? 'signature is true' : 'signature is false') : 'not yet checked']]; }, say: v => COMP.sign(v).say },
    acts: [
      { t: 'order', h: 'How a digital signature works', p: 'Begin with the document.', items: ['Make a hash of the document', 'Lock the hash with the private key', 'Send the document with the signature', 'Open the signature with the public key', 'Make a new hash and compare'] },
      { t: 'sort', h: 'Ethics, or also law?', p: 'Which of these does the law also punish?', bins: ['Only against good manners', 'Against the law'], items: [['Writing a message in all capital letters', 0, 'It looks like shouting, but it is not a crime.'], ['Entering a college server without permission', 1, 'Section 45 of the Act.'], ['Not answering a friend’s message for days', 0, 'It is only impolite.'], ['Selling copies of a film', 1, 'Copyright Act 2059.'], ['Sending too many stickers in a study group', 0, 'It is only annoying.'], ['Deleting the records of an office to cause loss', 1, 'Section 46 of the Act.']] }]
  });
})();
